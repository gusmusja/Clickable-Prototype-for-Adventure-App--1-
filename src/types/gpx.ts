// GPX Data Types

export interface TrackPoint {
  lat: number;
  lon: number;
  elevation: number;
  timestamp: Date;
  // Derived metrics (calculated after parsing)
  distanceFromStart?: number;
  speed?: number; // km/h
  grade?: number; // % incline (positive = uphill)
}

export interface TrackSegment {
  startIndex: number;
  endIndex: number;
  startDistance: number;
  endDistance: number;
  distance: number;
  elevationGain: number;
  elevationLoss: number;
  avgGrade: number;
  maxGrade: number;
  terrainType: TerrainType;
  elevationProfile: 'uphill' | 'downhill' | 'flat';
}

export type TerrainType = 
  | 'forest' 
  | 'water' 
  | 'grassland' 
  | 'rocky' 
  | 'urban' 
  | 'path'
  | 'unknown';

export interface GPXTrack {
  name: string;
  points: TrackPoint[];
  segments: TrackSegment[];
  totalDistance: number;
  totalElevationGain: number;
  totalElevationLoss: number;
  minElevation: number;
  maxElevation: number;
  estimatedDuration: number; // minutes at average pace
}

export interface StoryWaypoint {
  segmentIndex: number;
  distanceFromStart: number;
  triggerType: 'terrain_change' | 'elevation_peak' | 'distance_milestone' | 'midpoint' | 'finale';
  terrainContext: TerrainType;
  suggestedIntensity: 1 | 2 | 3 | 4 | 5;
  description: string;
}
