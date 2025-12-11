// Story Generator Service
// Uses Groq API to generate dynamic Fantasy narratives

import {
    StoryContext,
    StorySegment,
    RunnerMetrics,
    ZONE_TO_INTENSITY,
} from '../types/story';
import { TerrainType } from '../types/gpx';
import {
    getFantasyTerrainName,
    getArchetypeElements,
    getNarrativeStyle,
    getRandomPower,
    getRandomEnemy,
    buildStorySummary,
    shouldTriggerEncounter,
    getEncounterType,
} from './storyContextManager';

// Groq API configuration
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.1-8b-instant';

// Get API key from environment (Vite exposes VITE_ prefixed vars)
function getApiKey(): string | null {
    // Check for Vite environment variable
    if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GROQ_API_KEY) {
        return import.meta.env.VITE_GROQ_API_KEY;
    }
    // Fallback for development/testing
    return null;
}

/**
 * Generate a story segment using Groq LLM
 */
export async function generateStorySegment(
    context: StoryContext,
    metrics: RunnerMetrics,
    terrain: TerrainType,
    isFirstSegment: boolean = false,
    isFinalSegment: boolean = false
): Promise<StorySegment> {
    const apiKey = getApiKey();

    // If no API key, use fallback generation
    if (!apiKey) {
        console.warn('No Groq API key found, using fallback story generation');
        return generateFallbackStory(context, metrics, terrain, isFirstSegment, isFinalSegment);
    }

    try {
        const prompt = buildPrompt(context, metrics, terrain, isFirstSegment, isFinalSegment);

        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: GROQ_MODEL,
                messages: [
                    {
                        role: 'system',
                        content: getSystemPrompt(context),
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                max_tokens: 150,
                temperature: 0.8,
            }),
        });

        if (!response.ok) {
            console.error('Groq API error:', response.status);
            return generateFallbackStory(context, metrics, terrain, isFirstSegment, isFinalSegment);
        }

        const data = await response.json();
        const narrative = data.choices?.[0]?.message?.content || '';

        // Parse the narrative and extract any special elements
        return parseNarrativeResponse(narrative, context, metrics);

    } catch (error) {
        console.error('Story generation failed:', error);
        return generateFallbackStory(context, metrics, terrain, isFirstSegment, isFinalSegment);
    }
}

/**
 * Build the system prompt for the LLM
 */
function getSystemPrompt(context: StoryContext): string {
    const elements = getArchetypeElements(context.archetype);

    return `You are a fantasy story narrator for an adventure running app. You create immersive, second-person narratives for a runner playing as a ${context.archetypeName}.

Character Powers: ${elements.powers.join(', ')}
Character Allies: ${elements.allies.join(', ')}
Character Enemies: ${elements.enemies.join(', ')}

Rules:
1. Write in second person ("You" perspective)
2. Keep responses to 2-3 sentences maximum
3. Match intensity to the runner's exertion level
4. Reference the terrain and environment naturally
5. Maintain continuity with previous events
6. Include fantasy elements appropriate to the archetype
7. Make the runner feel heroic and engaged
8. Never break immersion with meta-commentary`;
}

/**
 * Build the user prompt for story generation
 */
function buildPrompt(
    context: StoryContext,
    metrics: RunnerMetrics,
    terrain: TerrainType,
    isFirstSegment: boolean,
    isFinalSegment: boolean
): string {
    const fantasyTerrain = getFantasyTerrainName(terrain);
    const narrativeStyle = getNarrativeStyle(context.intensityLevel);
    const zoneInfo = ZONE_TO_INTENSITY[metrics.heartRateZone];
    const storySummary = buildStorySummary(context);

    let prompt = `Quest: "${context.questTitle}"
Current Location: ${fantasyTerrain}
Story Phase: ${context.storyPhase}
Intensity: ${zoneInfo?.mood || 'steady'} (Zone ${metrics.heartRateZone})
Progress: ${Math.round(context.questProgress)}% complete
${storySummary}

Narrative Style: ${narrativeStyle}
`;

    if (isFirstSegment) {
        prompt += '\nThis is the BEGINNING of the quest. Set the scene and establish the mission.';
    } else if (isFinalSegment) {
        prompt += '\nThis is the FINAL segment. Bring the quest to a triumphant conclusion.';
    } else if (shouldTriggerEncounter(context, metrics)) {
        const encounterType = getEncounterType(context);
        const enemy = getRandomEnemy(context.archetype);
        prompt += `\nInclude a ${encounterType} encounter with ${enemy}.`;
    }

    if (metrics.currentGrade > 5) {
        prompt += '\nThe runner is climbing a steep hill - reflect the physical challenge.';
    } else if (metrics.currentGrade < -5) {
        prompt += '\nThe runner is descending - this could be a chase or swift movement scene.';
    }

    prompt += '\n\nGenerate the next story segment (2-3 sentences):';

    return prompt;
}

/**
 * Parse the LLM response and extract story elements
 */
function parseNarrativeResponse(
    narrative: string,
    context: StoryContext,
    metrics: RunnerMetrics
): StorySegment {
    const segment: StorySegment = {
        narrative: narrative.trim(),
    };

    // Add power-up at high intensity
    if (metrics.heartRateZone >= 4) {
        const power = getRandomPower(context.archetype);
        segment.powerUp = `${power.charAt(0).toUpperCase() + power.slice(1)} Activated`;
    }

    // Add warning during steep climbs
    if (metrics.currentGrade > 8) {
        segment.warning = true;
    }

    // Add special indicator for terrain
    if (context.currentTerrain && context.currentTerrain !== 'path') {
        segment.terrainHint = context.terrainDescription;
    }

    return segment;
}

/**
 * Fallback story generation when LLM is unavailable
 */
function generateFallbackStory(
    context: StoryContext,
    metrics: RunnerMetrics,
    terrain: TerrainType,
    isFirstSegment: boolean,
    isFinalSegment: boolean
): StorySegment {
    const fantasyTerrain = getFantasyTerrainName(terrain);
    const elements = getArchetypeElements(context.archetype);

    let narrative: string;

    if (isFirstSegment) {
        narrative = `The ${context.questTitle} begins. As a ${context.archetypeName}, you set forth into the ${fantasyTerrain}. Your mission: ${context.activeQuest}.`;
    } else if (isFinalSegment) {
        narrative = `Victory is within reach! With your ${elements.powers[0]} at full power, you surge toward the quest's end. The ${context.archetypeName}'s legend grows.`;
    } else {
        narrative = generateContextualFallback(context, metrics, terrain, fantasyTerrain, elements);
    }

    const segment: StorySegment = { narrative };

    // Add power-up at high intensity
    if (metrics.heartRateZone >= 4) {
        segment.powerUp = `${elements.powers[Math.floor(Math.random() * elements.powers.length)]} Ready`;
    }

    // Add warning for steep terrain
    if (metrics.currentGrade > 8) {
        segment.warning = true;
    }

    return segment;
}

/**
 * Generate contextual fallback based on story phase and intensity
 */
function generateContextualFallback(
    context: StoryContext,
    metrics: RunnerMetrics,
    terrain: TerrainType,
    fantasyTerrain: string,
    elements: ReturnType<typeof getArchetypeElements>
): string {
    const phase = context.storyPhase;
    const intensity = metrics.heartRateZone;

    // Phase-based narratives
    const phaseNarratives: Record<string, string[]> = {
        introduction: [
            `The ${fantasyTerrain} welcome you as you begin your journey. ${elements.allies[0]} spirits guide your path.`,
            `Ancient power stirs as you enter the ${fantasyTerrain}. The ${context.archetypeName} within awakens.`,
        ],
        rising_action: [
            `Deeper into the ${fantasyTerrain} you venture. Signs of ${elements.enemies[0]} grow stronger.`,
            `Your ${elements.powers[1]} grows stronger. The ${fantasyTerrain} respond to your presence.`,
            `Something watches from the shadows of the ${fantasyTerrain}. You ready your ${elements.powers[0]}.`,
        ],
        climax: [
            `The ${elements.enemies[0]} strike! You channel your ${elements.powers[0]} with fierce determination!`,
            `Battle erupts in the ${fantasyTerrain}! Your ${context.archetypeName} powers flare brilliantly!`,
            `This is the moment! Everything has led to this confrontation in the ${fantasyTerrain}!`,
        ],
        falling_action: [
            `The threat retreats. You press onward through the ${fantasyTerrain}, victory within sight.`,
            `Your ${elements.powers[2]} sustained you through the trial. The ${fantasyTerrain} grow peaceful.`,
        ],
        resolution: [
            `The ${fantasyTerrain} shimmer with thanks. Your quest nears its glorious end.`,
            `Power flows through you. The ${context.archetypeName}'s mission is almost complete.`,
        ],
    };

    // Intensity modifiers
    if (intensity >= 5) {
        return `MAXIMUM POWER! Your ${elements.powers[0]} erupts as you push through the ${fantasyTerrain}! Nothing can stop you now!`;
    }

    if (intensity >= 4) {
        return `Your heart pounds with power. The ${elements.allies[1]} channels energy as you race through the ${fantasyTerrain}!`;
    }

    // Get phase-appropriate narrative
    const options = phaseNarratives[phase] || phaseNarratives.rising_action;
    return options[Math.floor(Math.random() * options.length)];
}

/**
 * Check if story generation is available (API key exists)
 */
export function isLLMAvailable(): boolean {
    return getApiKey() !== null;
}

/**
 * Test the LLM connection
 */
export async function testLLMConnection(): Promise<boolean> {
    const apiKey = getApiKey();
    if (!apiKey) return false;

    try {
        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: GROQ_MODEL,
                messages: [{ role: 'user', content: 'Say "ready" in one word.' }],
                max_tokens: 10,
            }),
        });

        return response.ok;
    } catch {
        return false;
    }
}
