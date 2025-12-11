# Design Decisions: LLM-Powered Story Generation

This document captures the key design decisions made during the implementation of the interactive Fantasy story generation feature.

---

## 1. LLM Provider Selection

### Decision: **Groq with Llama 3.1 8B Instant**

| Option Considered | Pros | Cons | Verdict |
|-------------------|------|------|---------|
| **Groq (Llama 3.1 8B)** | Free tier (14,400 req/day), no credit card, fastest inference | Less sophisticated than GPT-4 | ✅ **Selected** |
| Google Gemini | Good quality | Reduced limits (20 req/day as of Dec 2024) | ❌ Too limited |
| OpenAI GPT-4 | Best quality | No free tier, requires payment | ❌ Cost |
| Local LLM | No API limits | Requires backend server, complex setup | ❌ Too complex for prototype |

**Rationale:** For a prototype phase, Groq offers the best balance of free access, generous limits, and ease of integration. The Llama 3.1 8B model provides good quality Fantasy narrative generation while being fast enough for real-time use during runs.

---

## 2. Story Generation Architecture

### Decision: **Segment-based generation with context continuity**

```
GPX Track → Segments (250m each) → Story Waypoints → LLM Prompts → Narratives
```

**Alternatives Considered:**
- **Full story pre-generation**: Generate entire story before run starts
  - ❌ Rejected: Loses adaptability to real-time performance changes
- **Continuous streaming**: Generate text word-by-word constantly
  - ❌ Rejected: Too many API calls, disruptive during exercise
- **Distance-triggered updates**: Generate at fixed distance intervals
  - ✅ Selected variant: Combined with time-based (every 15 seconds)

**Rationale:** 15-second update intervals balance immersion with API rate limits. Runners can absorb ~2-3 sentences before the next update, creating a rhythm that matches exercise pacing.

---

## 3. Terrain Detection Approach

### Decision: **Hybrid approach with offline fallback**

| Method | When Used |
|--------|-----------|
| **OpenStreetMap Overpass API** | Online, queries for forests/water/parks near coordinates |
| **Elevation-based estimation** | Offline fallback, maps incline to terrain types |

**Mapping Logic (Fallback):**
- Grade > 10% → Rocky terrain
- Grade 4-10% with elevation gain → Forest
- Grade < 2% → Grassland
- Default → Path

**Rationale:** OpenStreetMap provides accurate real-world terrain, but the app must work offline during runs. Elevation-based estimation provides reasonable terrain variety from GPX data alone.

---

## 4. Story Phase Structure

### Decision: **5-phase narrative arc tied to distance progress**

| Progress | Phase | Narrative Focus |
|----------|-------|-----------------|
| 0-10% | Introduction | Scene setting, mission establishment |
| 10-40% | Rising Action | Tension building, approaching danger |
| 40-70% | Climax | Combat, boss encounters, peak intensity |
| 70-90% | Falling Action | Victory aftermath, pursuing resolution |
| 90-100% | Resolution | Triumphant conclusion, quest completion |

**Rationale:** Classic story structure maps naturally to the exercise journey. The climax coincides with the hardest effort (typically mid-to-late run), reinforcing the heroic feeling when pushing through difficulty.

---

## 5. Heart Rate Zone to Story Intensity Mapping

### Decision: **Direct zone-to-narrative-style mapping**

| HR Zone | Intensity | Narrative Style |
|---------|-----------|-----------------|
| Zone 1 | Peaceful | Exploration, lore, NPC dialogue, recovery |
| Zone 2 | Steady | Journey progression, environment details |
| Zone 3 | Building | Rising tension, gathering power |
| Zone 4 | Intense | Combat, chase sequences, urgent action |
| Zone 5 | Maximum | Boss battles, climactic moments, legendary feats |

**Rationale:** Matching narrative intensity to physical exertion creates a feedback loop where the story validates the runner's effort. Pushing into Zone 5 triggers "boss battle" narratives, making hard effort feel heroic rather than punishing.

---

## 6. Fallback Story Generation

### Decision: **Archetype-specific pre-written narratives**

When LLM is unavailable, the app generates narratives using:
- Pre-defined phrase templates per archetype
- Random selection from pools of powers, enemies, allies
- Context-aware selection based on story phase and terrain

**Rationale:** The app must provide a complete experience without internet/API access. Pre-written content maintains thematic consistency while still varying based on context.

---

## 7. Synthetic Metrics Simulation

### Decision: **GPX-derived simulation for prototype**

| Metric | Simulation Method |
|--------|-------------------|
| Distance | Linear progression over 3-minute demo cycle |
| Heart Rate | Base HR per zone (105-180) + sinusoidal variation + grade adjustment |
| Speed | 8 km/h base ± sinusoidal variation - grade penalty |
| Grade | Directly from GPX elevation differences |

**Rationale:** For prototype testing without smartwatch hardware, synthetic data allows full feature verification. The simulation uses actual GPX elevation data to create realistic grade variations.

---

## 8. Prompt Engineering Strategy

### Decision: **Structured prompts with explicit constraints**

Prompt structure:
1. **System prompt**: Character definition, narrative rules, archetype powers
2. **User prompt**: Current context (terrain, phase, intensity, history)
3. **Constraints**: 2-3 sentences, second-person, no meta-commentary

**Key Constraints:**
- Maximum 150 tokens per response
- Temperature 0.8 (creative but coherent)
- Include terrain and intensity cues in prompt
- Provide 3-5 previous narratives for continuity

**Rationale:** Explicit constraints prevent narrative drift and ensure responses are appropriate length for quick reading during exercise.

---

## 9. UI/UX Decisions

### Decision: **Minimal changes to existing design patterns**

| Element | Design Choice |
|---------|---------------|
| AI indicator | Small purple badge, non-intrusive |
| Narrative box | Kept existing "The Voice Speaks" framing |
| Power-ups | Same amber styling, triggered at Zone 4+ |
| Progress | Added quest progress bar and story phase label |

**Rationale:** Maintain visual consistency with existing prototype. The LLM feature enhances content without requiring users to learn new interaction patterns.

---

## 10. Data Privacy Considerations

### Decision: **No personal data sent to LLM**

Data sent to Groq API:
- ✅ Archetype name
- ✅ Terrain type
- ✅ Story phase
- ✅ Intensity level
- ❌ NOT: GPS coordinates
- ❌ NOT: User name
- ❌ NOT: Health data

**Rationale:** Heart rate values and location data stay on-device. Only abstract context (terrain type, intensity level) is sent for story generation, preserving user privacy.

---

## Future Considerations

Decisions deferred to future iterations:

| Feature | Current State | Future Consideration |
|---------|---------------|---------------------|
| TTS/Audio | Not implemented | Web Speech API or ElevenLabs |
| Multiple tracks | Single GPX file | Track selection UI |
| Persistent progress | Per-session only | LocalStorage or backend |
| Smartwatch integration | Synthetic data | Bluetooth/Health API |
| Offline LLM | Fallback templates | WebLLM or ONNX runtime |
