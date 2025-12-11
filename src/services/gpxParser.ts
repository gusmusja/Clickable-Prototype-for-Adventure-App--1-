// GPX Parser Service
// Parses GPX XML files and extracts track data with derived metrics

import {
    TrackPoint,
    TrackSegment,
    GPXTrack,
    StoryWaypoint,
    TerrainType
} from '../types/gpx';

/**
 * Parse GPX XML string into structured track data
 */
export function parseGPX(gpxString: string): GPXTrack {
    const parser = new DOMParser();
    const doc = parser.parseFromString(gpxString, 'text/xml');

    // Get track name
    const nameElement = doc.querySelector('trk > name') || doc.querySelector('metadata > name');
    const name = nameElement?.textContent || 'Unknown Track';

    // Parse all trackpoints
    const trkpts = doc.querySelectorAll('trkpt');
    const points: TrackPoint[] = [];

    trkpts.forEach((trkpt) => {
        const lat = parseFloat(trkpt.getAttribute('lat') || '0');
        const lon = parseFloat(trkpt.getAttribute('lon') || '0');
        const eleElement = trkpt.querySelector('ele');
        const timeElement = trkpt.querySelector('time');

        points.push({
            lat,
            lon,
            elevation: eleElement ? parseFloat(eleElement.textContent || '0') : 0,
            timestamp: timeElement ? new Date(timeElement.textContent || '') : new Date(),
        });
    });

    // Calculate derived metrics
    calculateDerivedMetrics(points);

    // Generate segments
    const segments = generateSegments(points);

    // Calculate track totals
    const totalDistance = points.length > 0
        ? points[points.length - 1].distanceFromStart || 0
        : 0;

    let totalElevationGain = 0;
    let totalElevationLoss = 0;
    let minElevation = Infinity;
    let maxElevation = -Infinity;

    for (let i = 1; i < points.length; i++) {
        const elevDiff = points[i].elevation - points[i - 1].elevation;
        if (elevDiff > 0) totalElevationGain += elevDiff;
        else totalElevationLoss += Math.abs(elevDiff);

        minElevation = Math.min(minElevation, points[i].elevation);
        maxElevation = Math.max(maxElevation, points[i].elevation);
    }

    // Estimate duration at ~6 min/km pace
    const estimatedDuration = (totalDistance / 1000) * 6;

    return {
        name,
        points,
        segments,
        totalDistance: totalDistance / 1000, // Convert to km
        totalElevationGain,
        totalElevationLoss,
        minElevation: minElevation === Infinity ? 0 : minElevation,
        maxElevation: maxElevation === -Infinity ? 0 : maxElevation,
        estimatedDuration,
    };
}

/**
 * Calculate speed, distance, and grade for each point
 */
function calculateDerivedMetrics(points: TrackPoint[]): void {
    if (points.length === 0) return;

    points[0].distanceFromStart = 0;
    points[0].speed = 0;
    points[0].grade = 0;

    for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];

        // Calculate distance using Haversine formula
        const distance = haversineDistance(prev.lat, prev.lon, curr.lat, curr.lon);
        curr.distanceFromStart = (prev.distanceFromStart || 0) + distance;

        // Calculate speed (km/h)
        const timeDiff = (curr.timestamp.getTime() - prev.timestamp.getTime()) / 1000; // seconds
        if (timeDiff > 0) {
            curr.speed = (distance / 1000) / (timeDiff / 3600); // km/h
        } else {
            curr.speed = prev.speed || 0;
        }

        // Calculate grade (% incline)
        const elevDiff = curr.elevation - prev.elevation;
        if (distance > 0) {
            curr.grade = (elevDiff / distance) * 100;
        } else {
            curr.grade = 0;
        }
    }
}

/**
 * Haversine formula to calculate distance between two coordinates
 */
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371000; // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) *
        Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
}

/**
 * Generate track segments with terrain classification
 */
function generateSegments(points: TrackPoint[], segmentDistanceMeters: number = 250): TrackSegment[] {
    const segments: TrackSegment[] = [];
    if (points.length < 2) return segments;

    const totalDistance = points[points.length - 1].distanceFromStart || 0;
    let segmentStart = 0;

    for (let i = 1; i < points.length; i++) {
        const currentDistance = points[i].distanceFromStart || 0;
        const startDistance = points[segmentStart].distanceFromStart || 0;

        // Create segment when we've covered enough distance or reached the end
        if (currentDistance - startDistance >= segmentDistanceMeters || i === points.length - 1) {
            const segment = createSegment(points, segmentStart, i);
            segments.push(segment);
            segmentStart = i;
        }
    }

    return segments;
}

/**
 * Create a single segment from point range
 */
function createSegment(points: TrackPoint[], startIdx: number, endIdx: number): TrackSegment {
    let elevationGain = 0;
    let elevationLoss = 0;
    let maxGrade = 0;
    let totalGrade = 0;

    for (let i = startIdx + 1; i <= endIdx; i++) {
        const elevDiff = points[i].elevation - points[i - 1].elevation;
        if (elevDiff > 0) elevationGain += elevDiff;
        else elevationLoss += Math.abs(elevDiff);

        const grade = points[i].grade || 0;
        maxGrade = Math.max(maxGrade, Math.abs(grade));
        totalGrade += grade;
    }

    const pointCount = endIdx - startIdx;
    const avgGrade = pointCount > 0 ? totalGrade / pointCount : 0;

    // Determine elevation profile
    let elevationProfile: 'uphill' | 'downhill' | 'flat';
    if (avgGrade > 2) elevationProfile = 'uphill';
    else if (avgGrade < -2) elevationProfile = 'downhill';
    else elevationProfile = 'flat';

    // Default terrain (will be enriched by terrain detector)
    const terrainType: TerrainType = 'path';

    return {
        startIndex: startIdx,
        endIndex: endIdx,
        startDistance: (points[startIdx].distanceFromStart || 0) / 1000,
        endDistance: (points[endIdx].distanceFromStart || 0) / 1000,
        distance: ((points[endIdx].distanceFromStart || 0) - (points[startIdx].distanceFromStart || 0)) / 1000,
        elevationGain,
        elevationLoss,
        avgGrade,
        maxGrade,
        terrainType,
        elevationProfile,
    };
}

/**
 * Generate story waypoints from track analysis
 */
export function generateStoryWaypoints(track: GPXTrack): StoryWaypoint[] {
    const waypoints: StoryWaypoint[] = [];

    if (track.segments.length === 0) return waypoints;

    // Introduction waypoint (start)
    waypoints.push({
        segmentIndex: 0,
        distanceFromStart: 0,
        triggerType: 'distance_milestone',
        terrainContext: track.segments[0].terrainType,
        suggestedIntensity: 2,
        description: 'Quest begins - the adventure awaits',
    });

    // Track terrain changes and elevation peaks
    let lastTerrain: TerrainType = track.segments[0].terrainType;
    let highestSegment = 0;
    let highestElevation = 0;

    for (let i = 0; i < track.segments.length; i++) {
        const segment = track.segments[i];

        // Terrain change waypoint
        if (segment.terrainType !== lastTerrain) {
            waypoints.push({
                segmentIndex: i,
                distanceFromStart: segment.startDistance,
                triggerType: 'terrain_change',
                terrainContext: segment.terrainType,
                suggestedIntensity: 3,
                description: `Entering ${segment.terrainType} terrain`,
            });
            lastTerrain = segment.terrainType;
        }

        // Track highest elevation point
        if (segment.elevationGain > 0) {
            const peakElev = track.points[segment.endIndex]?.elevation || 0;
            if (peakElev > highestElevation) {
                highestElevation = peakElev;
                highestSegment = i;
            }
        }
    }

    // Add elevation peak waypoint
    if (highestSegment > 0 && highestSegment < track.segments.length - 1) {
        waypoints.push({
            segmentIndex: highestSegment,
            distanceFromStart: track.segments[highestSegment].endDistance,
            triggerType: 'elevation_peak',
            terrainContext: track.segments[highestSegment].terrainType,
            suggestedIntensity: 5,
            description: 'Summit reached - the highest point of the journey',
        });
    }

    // Midpoint waypoint
    const midSegment = Math.floor(track.segments.length / 2);
    waypoints.push({
        segmentIndex: midSegment,
        distanceFromStart: track.segments[midSegment].startDistance,
        triggerType: 'midpoint',
        terrainContext: track.segments[midSegment].terrainType,
        suggestedIntensity: 4,
        description: 'Halfway through the quest',
    });

    // Finale waypoint (last segment)
    const lastSegment = track.segments[track.segments.length - 1];
    waypoints.push({
        segmentIndex: track.segments.length - 1,
        distanceFromStart: lastSegment.endDistance,
        triggerType: 'finale',
        terrainContext: lastSegment.terrainType,
        suggestedIntensity: 5,
        description: 'The final challenge awaits',
    });

    // Sort by distance
    waypoints.sort((a, b) => a.distanceFromStart - b.distanceFromStart);

    return waypoints;
}

/**
 * Get the current segment based on distance traveled
 */
export function getCurrentSegment(track: GPXTrack, distanceKm: number): TrackSegment | null {
    for (const segment of track.segments) {
        if (distanceKm >= segment.startDistance && distanceKm < segment.endDistance) {
            return segment;
        }
    }
    // Return last segment if past the end
    return track.segments[track.segments.length - 1] || null;
}

/**
 * Get upcoming waypoints within a distance threshold
 */
export function getUpcomingWaypoints(
    waypoints: StoryWaypoint[],
    currentDistanceKm: number,
    lookAheadKm: number = 0.5
): StoryWaypoint[] {
    return waypoints.filter(wp =>
        wp.distanceFromStart > currentDistanceKm &&
        wp.distanceFromStart <= currentDistanceKm + lookAheadKm
    );
}

/**
 * Get point at a specific distance from start
 */
export function getPointAtDistance(track: GPXTrack, distanceKm: number): TrackPoint | null {
    const distanceM = distanceKm * 1000;

    for (const point of track.points) {
        if ((point.distanceFromStart || 0) >= distanceM) {
            return point;
        }
    }

    return track.points[track.points.length - 1] || null;
}
