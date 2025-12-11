// Story Context Manager
// Manages narrative state and continuity across the run

import { TerrainType } from '../types/gpx';
import {
    StoryContext,
    IntensityLevel,
    RunnerMetrics,
    ZONE_TO_INTENSITY,
    ARCHETYPE_ELEMENTS,
    TERRAIN_FANTASY_NAMES
} from '../types/story';

/**
 * Create initial story context for a new quest
 */
export function createInitialContext(
    archetypeId: string,
    archetypeName: string,
    totalDistance: number
): StoryContext {
    const elements = ARCHETYPE_ELEMENTS[archetypeId] || ARCHETYPE_ELEMENTS['storm-warden'];

    return {
        archetype: archetypeId,
        archetypeName,
        currentNarrative: '',
        narrativeHistory: [],
        questTitle: generateQuestTitle(archetypeId),
        currentTerrain: 'path',
        terrainDescription: '',
        nearbyFeatures: [],
        questProgress: 0,
        currentSegmentIndex: 0,
        intensityLevel: 2,
        encountersCompleted: [],
        activeQuest: elements.questThemes[Math.floor(Math.random() * elements.questThemes.length)],
        storyPhase: 'introduction',
    };
}

/**
 * Generate a quest title based on archetype
 */
function generateQuestTitle(archetypeId: string): string {
    const titles: Record<string, string[]> = {
        'storm-warden': [
            'The Tempest Awakens',
            'Thunder\'s Call',
            'Storm of Destiny',
            'The Lightning Path'
        ],
        'shadow-hunter': [
            'Shadows of the Hunt',
            'The Phantom Contract',
            'Nightfall Pursuit',
            'Veil of Darkness'
        ],
        'ember-knight': [
            'Flames of Honor',
            'The Inferno March',
            'Phoenix Rising',
            'Ember\'s Legacy'
        ],
        'frost-sage': [
            'Frozen Wisdom',
            'The Crystal Path',
            'Winter\'s Secret',
            'Time\'s Glacier'
        ],
    };

    const options = titles[archetypeId] || titles['storm-warden'];
    return options[Math.floor(Math.random() * options.length)];
}

/**
 * Update story context based on runner metrics and terrain
 */
export function updateContext(
    context: StoryContext,
    metrics: RunnerMetrics,
    terrain: TerrainType,
    terrainDescription: string
): StoryContext {
    const progress = (metrics.currentDistance / metrics.totalDistance) * 100;

    // Determine story phase based on progress
    let storyPhase: StoryContext['storyPhase'];
    if (progress < 10) storyPhase = 'introduction';
    else if (progress < 40) storyPhase = 'rising_action';
    else if (progress < 70) storyPhase = 'climax';
    else if (progress < 90) storyPhase = 'falling_action';
    else storyPhase = 'resolution';

    // Get intensity from heart rate zone
    const zoneInfo = ZONE_TO_INTENSITY[metrics.heartRateZone] || ZONE_TO_INTENSITY[2];

    return {
        ...context,
        currentTerrain: terrain,
        terrainDescription,
        questProgress: progress,
        intensityLevel: zoneInfo.level,
        storyPhase,
    };
}

/**
 * Add a narrative to the history
 */
export function addNarrativeToHistory(
    context: StoryContext,
    narrative: string
): StoryContext {
    // Keep only last 5 narratives to avoid context overflow
    const newHistory = [...context.narrativeHistory, narrative].slice(-5);

    return {
        ...context,
        currentNarrative: narrative,
        narrativeHistory: newHistory,
    };
}

/**
 * Record a completed encounter
 */
export function recordEncounter(
    context: StoryContext,
    encounterType: string
): StoryContext {
    return {
        ...context,
        encountersCompleted: [...context.encountersCompleted, encounterType],
    };
}

/**
 * Get a random Fantasy terrain name
 */
export function getFantasyTerrainName(terrain: TerrainType): string {
    const names = TERRAIN_FANTASY_NAMES[terrain] || TERRAIN_FANTASY_NAMES.unknown;
    return names[Math.floor(Math.random() * names.length)];
}

/**
 * Get archetype-specific elements
 */
export function getArchetypeElements(archetypeId: string) {
    return ARCHETYPE_ELEMENTS[archetypeId] || ARCHETYPE_ELEMENTS['storm-warden'];
}

/**
 * Get narrative style based on intensity
 */
export function getNarrativeStyle(intensityLevel: IntensityLevel): string {
    const zoneInfo = ZONE_TO_INTENSITY[intensityLevel] || ZONE_TO_INTENSITY[2];
    return zoneInfo.narrativeStyle;
}

/**
 * Get a random power from the archetype
 */
export function getRandomPower(archetypeId: string): string {
    const elements = getArchetypeElements(archetypeId);
    return elements.powers[Math.floor(Math.random() * elements.powers.length)];
}

/**
 * Get a random enemy from the archetype
 */
export function getRandomEnemy(archetypeId: string): string {
    const elements = getArchetypeElements(archetypeId);
    return elements.enemies[Math.floor(Math.random() * elements.enemies.length)];
}

/**
 * Get a random ally from the archetype
 */
export function getRandomAlly(archetypeId: string): string {
    const elements = getArchetypeElements(archetypeId);
    return elements.allies[Math.floor(Math.random() * elements.allies.length)];
}

/**
 * Build a story summary for context
 */
export function buildStorySummary(context: StoryContext): string {
    if (context.narrativeHistory.length === 0) {
        return 'The quest has just begun.';
    }

    const recentNarratives = context.narrativeHistory.slice(-3);

    return `So far: ${recentNarratives.join(' ')}`;
}

/**
 * Determine if we should trigger a special encounter
 */
export function shouldTriggerEncounter(
    context: StoryContext,
    metrics: RunnerMetrics
): boolean {
    // Trigger encounters at high intensity
    if (metrics.heartRateZone >= 4 && context.encountersCompleted.length < 3) {
        // Random chance based on progress
        return Math.random() < 0.3;
    }

    // Trigger at story climax
    if (context.storyPhase === 'climax' && context.encountersCompleted.length < 4) {
        return Math.random() < 0.4;
    }

    return false;
}

/**
 * Get encounter type based on context
 */
export function getEncounterType(context: StoryContext): string {
    const encounterTypes = [
        'boss_battle',
        'ambush',
        'challenge',
        'rival',
        'obstacle'
    ];

    // Prefer boss battle at climax
    if (context.storyPhase === 'climax') {
        return 'boss_battle';
    }

    return encounterTypes[Math.floor(Math.random() * encounterTypes.length)];
}
