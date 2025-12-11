# LLM-Powered Interactive Fantasy Story Generation

This plan outlines how to integrate real-time, adaptive Fantasy storytelling into the adventure running app, using GPX track analysis and fitness metrics to drive the narrative.

## Overview

Transform the static quest narrative system into a dynamic LLM-powered storytelling engine that:
- Analyzes the GPX track to identify terrain features (forests, hills, water bodies)
- Generates Fantasy narrative segments based on current location, elevation, and runner metrics
- Adapts story intensity to heart rate zones and running speed
- Maintains narrative continuity across the entire run

```mermaid
flowchart LR
    subgraph Inputs
        GPX[GPX Track]
        HR[Heart Rate Zone]
        Speed[Running Speed]
        Progress[Distance Progress]
    end
    
    subgraph Processing
        Parser[GPX Parser]
        Terrain[Terrain Analyzer]
        Context[Story Context Manager]
        LLM[Groq LLM API]
    end
    
    subgraph Output
        Narrative[Dynamic Narrative]
        UI[ActiveQuest UI]
    end
    
    GPX --> Parser --> Terrain
    Terrain --> Context
    HR --> Context
    Speed --> Context
    Progress --> Context
    Context --> LLM --> Narrative --> UI
```

## User Review Required

> [!IMPORTANT]
> **LLM API Choice**: This plan uses **Groq** (free tier: 14,400 requests/day, Llama 3.1 8B model) as it requires no credit card and has the most generous free limits. Please confirm this works for you, or if you'd prefer a different provider.

> [!WARNING]
> **Terrain Detection Limitation**: Since we're using only GPX coordinates, terrain features will be estimated using:
> 1. **Elevation analysis** (climbs, descents, flat sections)
> 2. **OpenStreetMap Overpass API** (free, detects nearby forests, water, etc.)
>
> For a proper map integration with visual terrain display, we'd need a mapping library like Leaflet/Mapbox (can be added later).

---

## Proposed Changes

### New Files - Core Services

#### [NEW] [gpxParser.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/services/gpxParser.ts)
GPX parsing and segment analysis:
- Parse GPX XML into typed trackpoints with lat/lon/elevation/time
- Calculate derived metrics: speed, incline grade, distance between points
- Identify terrain segments (uphill, downhill, flat)
- Generate "waypoints" for story triggers

#### [NEW] [terrainDetector.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/services/terrainDetector.ts)
Terrain feature detection using OpenStreetMap Overpass API:
- Query nearby terrain features (forest, water, grassland, paths)
- Cache results for offline use during runs
- Map terrain types to Fantasy equivalents (forest → enchanted woods, lake → mystic waters)

#### [NEW] [storyGenerator.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/services/storyGenerator.ts)
LLM-powered story generation:
- Manage story context and continuity across segments
- Build prompts incorporating terrain, metrics, and archetype
- Call Groq API for narrative generation
- Handle streaming responses for real-time text display

#### [NEW] [storyContextManager.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/services/storyContextManager.ts)
Story state management:
- Track narrative history (what's happened so far)
- Manage story "variables" (quest objectives, characters encountered)
- Map HR zones to story intensity (Zone 5 = combat, Zone 1 = rest/exploration)
- Calculate pacing based on remaining distance

---

### New Files - Data Types

#### [NEW] [types/gpx.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/types/gpx.ts)
Type definitions for GPX data:
```typescript
interface TrackPoint {
  lat: number;
  lon: number;
  elevation: number;
  timestamp: Date;
}

interface TrackSegment {
  startIndex: number;
  endIndex: number;
  distance: number;
  elevationGain: number;
  elevationLoss: number;
  avgGrade: number;
  terrain: TerrainType;
  storyWaypoint?: StoryWaypoint;
}

type TerrainType = 'forest' | 'water' | 'grassland' | 'rocky' | 'urban' | 'unknown';
```

#### [NEW] [types/story.ts](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/types/story.ts)
Story generation types:
```typescript
interface StoryContext {
  archetype: string;
  currentNarrative: string;
  narrativeHistory: string[];
  currentTerrain: TerrainType;
  questProgress: number; // 0-100%
  intensityLevel: 1 | 2 | 3 | 4 | 5;
  encountersCompleted: string[];
}

interface StorySegment {
  narrative: string;
  encounter?: string;
  powerUp?: string;
  warning?: boolean;
}
```

---

### Modified Files

#### [MODIFY] [ActiveQuest.tsx](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/components/ActiveQuest.tsx)
Update to use dynamic LLM narratives:
- Replace static `questNarratives` phases with real-time LLM generation
- Add terrain indicator display
- Show narrative loading states (streaming text)
- Add fallback to pre-generated content if LLM fails

#### [MODIFY] [QuestMapPreview.tsx](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/components/QuestMapPreview.tsx)
Add GPX track analysis preview:
- Show elevation profile
- Display detected terrain segments
- Preview story waypoints (where major events will occur)

#### [MODIFY] [App.tsx](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/src/App.tsx)
Add GPX data loading and story context:
- Load and parse GPX track on quest start
- Pre-analyze terrain features
- Pass story context to ActiveQuest component

---

### Configuration

#### [NEW] [.env.example](file:///Users/jacobmuskantor/Downloads/Clickable%20Prototype%20for%20Adventure%20App%20(1)/.env.example)
Environment configuration:
```
VITE_GROQ_API_KEY=your_groq_api_key_here
```

---

## Architecture

### Story Generation Flow

```mermaid
sequenceDiagram
    participant Runner
    participant App
    participant GPXParser
    participant TerrainDetector
    participant StoryGenerator
    participant GroqAPI
    
    Runner->>App: Starts Quest
    App->>GPXParser: Parse GPX Track
    GPXParser-->>App: TrackSegments[]
    App->>TerrainDetector: Query terrain for segments
    TerrainDetector-->>App: TerrainTypes[]
    
    loop Every Position Update
        Runner->>App: Position + HR + Speed
        App->>StoryGenerator: Generate segment
        StoryGenerator->>GroqAPI: Prompt with context
        GroqAPI-->>StoryGenerator: Narrative text
        StoryGenerator-->>App: StorySegment
        App->>Runner: Display narrative
    end
```

### Intensity Mapping

| HR Zone | Story Intensity | Fantasy Narrative Style |
|---------|-----------------|------------------------|
| 1 | Rest | Peaceful exploration, NPC dialogue, lore discovery |
| 2 | Steady | Journey narration, environment description |
| 3 | Building | Tension building, approaching danger |
| 4 | Intense | Combat, chase sequences, urgent action |
| 5 | Maximum | Boss battles, climactic moments, heroic feats |

---

## Verification Plan

### Automated Testing
No automated tests exist currently. We'll add manual verification.

### Manual Verification

#### Test 1: GPX Parser Functionality
1. Run `npm run dev`
2. Open browser console
3. Navigate to Quest Map Preview screen
4. Verify console shows parsed GPX data with:
   - Total distance (~5km for `skatas-gul-5km.gpx`)
   - Elevation range (should show ~30m variance based on track)
   - Number of trackpoints (should be ~800+)

#### Test 2: Terrain Detection
1. Navigate to Quest Map Preview
2. Verify terrain indicators appear for track segments
3. Check that elevation-based terrain (uphill/downhill) is detected
4. If OpenStreetMap queries work, verify natural features appear

#### Test 3: LLM Story Generation
1. Start an Active Quest
2. Verify narrative text appears (not the old static text)
3. Observe that narrative changes as simulated HR/distance changes
4. Confirm text is Fantasy-themed and mentions terrain context

#### Test 4: Story Continuity
1. Start Active Quest and note the opening narrative
2. Progress through multiple segments
3. Verify later narratives reference earlier events/context
4. Check that story arc has introduction → buildup → climax → resolution

#### Test 5: Fallback Behavior
1. Temporarily disconnect internet or use invalid API key
2. Start Active Quest
3. Verify app falls back to static narratives gracefully
4. No error messages should appear to user

---

## Implementation Order

1. **Types & GPX Parser** - Foundation for track analysis
2. **Terrain Detection** - Map track to Fantasy world elements
3. **Story Generator & Context Manager** - Core LLM integration
4. **ActiveQuest Updates** - Connect UI to dynamic narratives
5. **QuestMapPreview Updates** - Add track visualization
6. **Testing & Polish** - Verify all flows work end-to-end

---

## Dependencies to Add

```json
{
  "dependencies": {
    "groq-sdk": "^0.5.0"
  }
}
```

The Groq SDK is lightweight (~50KB) and provides TypeScript types out of the box.

---

## Alternative Approaches Considered

| Approach | Pros | Cons | Decision |
|----------|------|------|----------|
| **Groq (Llama 3.1)** | Free, fast, generous limits | Less sophisticated than GPT-4 | ✅ Chosen |
| **Google Gemini** | Good free tier | Recent limit reductions (20 req/day) | ❌ Too limited |
| **OpenAI** | Best quality | No free tier | ❌ Costs money |
| **Local LLM** | No API limits | Requires backend server | ❌ Too complex |
