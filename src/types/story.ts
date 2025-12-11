// Story Generation Types

import { TerrainType } from './gpx';

export type IntensityLevel = 1 | 2 | 3 | 4 | 5;

export interface RunnerMetrics {
    heartRate: number;
    heartRateZone: IntensityLevel;
    speed: number; // km/h
    currentDistance: number; // km from start
    totalDistance: number; // total run distance
    elapsedTime: number; // seconds
    currentGrade: number; // % incline
}

export interface StoryContext {
    // Character info
    archetype: string;
    archetypeName: string;

    // Narrative state
    currentNarrative: string;
    narrativeHistory: string[];
    questTitle: string;

    // Location & terrain
    currentTerrain: TerrainType;
    terrainDescription: string;
    nearbyFeatures: string[];

    // Progress tracking
    questProgress: number; // 0-100%
    currentSegmentIndex: number;

    // Story elements
    intensityLevel: IntensityLevel;
    encountersCompleted: string[];
    activeQuest: string;

    // Current phase of story arc
    storyPhase: 'introduction' | 'rising_action' | 'climax' | 'falling_action' | 'resolution';
}

export interface StorySegment {
    narrative: string;
    encounter?: string;
    powerUp?: string;
    warning?: boolean;
    special?: string;
    terrainHint?: string;
}

export interface StoryGenerationRequest {
    context: StoryContext;
    metrics: RunnerMetrics;
    segmentTerrain: TerrainType;
    previousNarratives: string[];
    isFirstSegment: boolean;
    isFinalSegment: boolean;
}

// Fantasy terrain mappings
export const TERRAIN_FANTASY_NAMES: Record<TerrainType, string[]> = {
    forest: ['enchanted woods', 'ancient forest', 'shadowy grove', 'mystical woodland', 'whispering pines'],
    water: ['mystic lake', 'crystal waters', 'sacred pool', 'shimmering stream', 'moonlit shore'],
    grassland: ['golden meadows', 'windswept plains', 'sunlit fields', 'emerald expanse', 'spirit grasslands'],
    rocky: ['jagged peaks', 'ancient stones', 'crystal caverns', 'rugged cliffs', 'mountain pass'],
    urban: ['forgotten ruins', 'ancient citadel', 'crumbling towers', 'lost village', 'sacred temple'],
    path: ['winding trail', 'ancient road', 'pilgrim\'s path', 'hero\'s journey', 'destiny\'s route'],
    unknown: ['mysterious realm', 'uncharted territory', 'veiled lands', 'twilight zone', 'shadow realm'],
};

// Heart rate zone to story intensity mapping
export const ZONE_TO_INTENSITY: Record<number, {
    level: IntensityLevel;
    mood: string;
    narrativeStyle: string;
}> = {
    1: {
        level: 1,
        mood: 'peaceful',
        narrativeStyle: 'Focus on exploration, lore discovery, NPC dialogue, scenic descriptions, and recovery moments.'
    },
    2: {
        level: 2,
        mood: 'steady',
        narrativeStyle: 'Focus on journey progression, environment details, building atmosphere, and quiet determination.'
    },
    3: {
        level: 3,
        mood: 'building',
        narrativeStyle: 'Focus on rising tension, approaching danger, gathering power, and increasing urgency.'
    },
    4: {
        level: 4,
        mood: 'intense',
        narrativeStyle: 'Focus on combat, chase sequences, urgent action, overcoming obstacles, and heroic effort.'
    },
    5: {
        level: 5,
        mood: 'maximum',
        narrativeStyle: 'Focus on boss battles, climactic moments, ultimate challenges, and legendary feats.'
    },
};

// Archetype-specific story elements
export const ARCHETYPE_ELEMENTS: Record<string, {
    powers: string[];
    enemies: string[];
    allies: string[];
    questThemes: string[];
}> = {
    'storm-warden': {
        powers: ['lightning strike', 'thunder call', 'storm shield', 'wind burst', 'tempest fury'],
        enemies: ['shadow elementals', 'void creatures', 'corrupted spirits', 'chaos beasts'],
        allies: ['storm spirits', 'wind guardians', 'thunder eagles', 'cloud walkers'],
        questThemes: ['harness the tempest', 'protect the realm', 'restore balance', 'channel ancient power'],
    },
    'shadow-hunter': {
        powers: ['shadow step', 'phantom strike', 'void cloak', 'dark vision', 'silence aura'],
        enemies: ['nightmare demons', 'corrupt nobles', 'light fanatics', 'betrayers'],
        allies: ['shadow guild', 'phantom wolves', 'night spirits', 'moonlit assassins'],
        questThemes: ['hunt the prey', 'uncover secrets', 'eliminate threats', 'purge corruption'],
    },
    'ember-knight': {
        powers: ['flame blade', 'inferno charge', 'fire shield', 'volcanic might', 'phoenix rebirth'],
        enemies: ['frost giants', 'ice wraiths', 'water demons', 'cold-heart tyrants'],
        allies: ['fire legion', 'lava hounds', 'ember spirits', 'phoenix guardians'],
        questThemes: ['ignite the forge', 'protect the flame', 'lead the charge', 'honor the fallen'],
    },
    'frost-sage': {
        powers: ['ice lance', 'frozen shield', 'time slow', 'crystal vision', 'absolute zero'],
        enemies: ['fire demons', 'chaos flames', 'heat beasts', 'sun cultists'],
        allies: ['ice elementals', 'frost wolves', 'glacier spirits', 'winter council'],
        questThemes: ['seek ancient wisdom', 'freeze the rift', 'preserve knowledge', 'master time'],
    },
};
