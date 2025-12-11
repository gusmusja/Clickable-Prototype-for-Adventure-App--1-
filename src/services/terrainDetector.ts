// Terrain Detector Service
// Uses OpenStreetMap Overpass API to identify natural features near coordinates

import { TerrainType, TrackPoint, TrackSegment, GPXTrack } from '../types/gpx';

interface OSMFeature {
    type: TerrainType;
    name?: string;
    distance: number;
}

interface OverpassElement {
    type: string;
    id: number;
    lat?: number;
    lon?: number;
    tags?: Record<string, string>;
    center?: { lat: number; lon: number };
}

// Cache for terrain queries to avoid repeated API calls
const terrainCache = new Map<string, TerrainType[]>();

/**
 * Query OpenStreetMap Overpass API for terrain features near a coordinate
 */
export async function queryTerrainFeatures(
    lat: number,
    lon: number,
    radiusMeters: number = 100
): Promise<OSMFeature[]> {
    const cacheKey = `${lat.toFixed(4)},${lon.toFixed(4)}`;

    // Check cache first
    if (terrainCache.has(cacheKey)) {
        const cachedTypes = terrainCache.get(cacheKey)!;
        return cachedTypes.map(type => ({ type, distance: 0 }));
    }

    try {
        // Overpass query for natural features, water, and landuse
        const query = `
      [out:json][timeout:10];
      (
        way["natural"](around:${radiusMeters},${lat},${lon});
        way["water"](around:${radiusMeters},${lat},${lon});
        way["landuse"](around:${radiusMeters},${lat},${lon});
        way["leisure"="park"](around:${radiusMeters},${lat},${lon});
        relation["natural"](around:${radiusMeters},${lat},${lon});
        relation["water"](around:${radiusMeters},${lat},${lon});
      );
      out center;
    `;

        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `data=${encodeURIComponent(query)}`,
        });

        if (!response.ok) {
            console.warn('Overpass API error:', response.status);
            return [{ type: 'path', distance: 0 }];
        }

        const data = await response.json();
        const features = parseOverpassResponse(data.elements || []);

        // Cache the result
        terrainCache.set(cacheKey, features.map(f => f.type));

        return features;
    } catch (error) {
        console.warn('Failed to query terrain:', error);
        return [{ type: 'path', distance: 0 }];
    }
}

/**
 * Parse Overpass API response into terrain features
 */
function parseOverpassResponse(elements: OverpassElement[]): OSMFeature[] {
    const features: OSMFeature[] = [];

    for (const element of elements) {
        if (!element.tags) continue;

        const terrainType = mapOSMTagsToTerrain(element.tags);
        if (terrainType) {
            features.push({
                type: terrainType,
                name: element.tags.name,
                distance: 0, // Would need proper distance calculation
            });
        }
    }

    return features;
}

/**
 * Map OSM tags to our terrain types
 */
function mapOSMTagsToTerrain(tags: Record<string, string>): TerrainType | null {
    // Water bodies
    if (tags.water || tags.natural === 'water' || tags.waterway) {
        return 'water';
    }

    // Forests and woods
    if (
        tags.natural === 'wood' ||
        tags.landuse === 'forest' ||
        tags.natural === 'tree_row'
    ) {
        return 'forest';
    }

    // Grasslands and meadows
    if (
        tags.natural === 'grassland' ||
        tags.landuse === 'grass' ||
        tags.landuse === 'meadow' ||
        tags.leisure === 'park'
    ) {
        return 'grassland';
    }

    // Rocky terrain
    if (
        tags.natural === 'rock' ||
        tags.natural === 'scree' ||
        tags.natural === 'cliff' ||
        tags.geological
    ) {
        return 'rocky';
    }

    // Urban areas
    if (
        tags.building ||
        tags.landuse === 'residential' ||
        tags.landuse === 'commercial' ||
        tags.landuse === 'industrial'
    ) {
        return 'urban';
    }

    // Paths and trails
    if (tags.highway === 'path' || tags.highway === 'footway' || tags.highway === 'track') {
        return 'path';
    }

    return null;
}

/**
 * Enrich track segments with terrain data from OSM
 * This queries terrain for each segment center point
 */
export async function enrichSegmentsWithTerrain(
    track: GPXTrack,
    progressCallback?: (progress: number) => void
): Promise<void> {
    const totalSegments = track.segments.length;

    for (let i = 0; i < totalSegments; i++) {
        const segment = track.segments[i];

        // Get center point of segment
        const centerIndex = Math.floor((segment.startIndex + segment.endIndex) / 2);
        const centerPoint = track.points[centerIndex];

        if (centerPoint) {
            const features = await queryTerrainFeatures(centerPoint.lat, centerPoint.lon);

            if (features.length > 0) {
                // Use the first (most relevant) feature
                segment.terrainType = features[0].type;
            } else {
                // Fall back to elevation-based terrain
                segment.terrainType = getTerrainFromElevation(segment);
            }
        }

        // Report progress
        if (progressCallback) {
            progressCallback(((i + 1) / totalSegments) * 100);
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
    }
}

/**
 * Fallback: determine terrain type from elevation profile
 */
function getTerrainFromElevation(segment: TrackSegment): TerrainType {
    if (Math.abs(segment.avgGrade) > 8) {
        return 'rocky'; // Steep terrain
    }
    if (segment.elevationProfile === 'uphill' || segment.elevationProfile === 'downhill') {
        return 'forest'; // Assume wooded hills
    }
    return 'grassland'; // Flat open terrain
}

/**
 * Get a quick terrain estimate without API call (useful for offline/fast mode)
 * Uses only elevation data to guess terrain
 */
export function estimateTerrainFromElevation(segment: TrackSegment): TerrainType {
    const grade = Math.abs(segment.avgGrade);
    const maxGrade = segment.maxGrade;

    // Very steep = rocky mountain
    if (maxGrade > 15 || grade > 10) {
        return 'rocky';
    }

    // Moderate hill = forest
    if (grade > 4 || segment.elevationGain > 20) {
        return 'forest';
    }

    // Gentle or flat = grassland
    if (grade < 2 && segment.elevationGain < 5) {
        return 'grassland';
    }

    // Default to path
    return 'path';
}

/**
 * Apply quick terrain estimation to all segments (no API calls)
 */
export function applyQuickTerrainEstimation(track: GPXTrack): void {
    for (const segment of track.segments) {
        segment.terrainType = estimateTerrainFromElevation(segment);
    }
}

/**
 * Get a description of nearby terrain features for story context
 */
export function getTerrainDescription(terrain: TerrainType): string {
    const descriptions: Record<TerrainType, string[]> = {
        forest: [
            'towering ancient trees surround you',
            'the forest canopy filters the light',
            'moss-covered oaks whisper secrets',
            'the woodland path winds deeper'
        ],
        water: [
            'crystal waters shimmer nearby',
            'a serene lake reflects the sky',
            'the sound of flowing water echoes',
            'mist rises from the sacred waters'
        ],
        grassland: [
            'golden fields stretch before you',
            'wild flowers dot the meadow',
            'the open plains offer no shelter',
            'wind whispers through tall grass'
        ],
        rocky: [
            'jagged stones line the path',
            'ancient ruins emerge from the rock',
            'the mountain challenges your resolve',
            'crystalline formations catch the light'
        ],
        urban: [
            'crumbling walls tell forgotten tales',
            'the remnants of a lost civilization',
            'stone structures rise from the earth',
            'echoes of the past surround you'
        ],
        path: [
            'the trail beckons you forward',
            'your footsteps mark the ancient way',
            'the path of heroes lies ahead',
            'fate guides your journey'
        ],
        unknown: [
            'mysterious terrain unfolds',
            'uncharted lands await discovery',
            'the veil between worlds grows thin',
            'reality shifts around you'
        ]
    };

    const options = descriptions[terrain] || descriptions.unknown;
    return options[Math.floor(Math.random() * options.length)];
}

/**
 * Get combined terrain context for a position
 */
export function getTerrainContext(
    track: GPXTrack,
    distanceKm: number
): { terrain: TerrainType; description: string; features: string[] } {
    // Find current segment
    let currentSegment: TrackSegment | null = null;
    for (const segment of track.segments) {
        if (distanceKm >= segment.startDistance && distanceKm < segment.endDistance) {
            currentSegment = segment;
            break;
        }
    }

    if (!currentSegment) {
        currentSegment = track.segments[track.segments.length - 1];
    }

    const terrain = currentSegment?.terrainType || 'path';
    const description = getTerrainDescription(terrain);

    // Build feature list
    const features: string[] = [];
    if (currentSegment) {
        if (currentSegment.elevationProfile === 'uphill') {
            features.push('ascending terrain');
        } else if (currentSegment.elevationProfile === 'downhill') {
            features.push('descending path');
        }

        if (currentSegment.avgGrade > 5) {
            features.push('challenging climb');
        }
    }

    return { terrain, description, features };
}
