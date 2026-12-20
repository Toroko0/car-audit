---
id: creative-and-media/narrative-and-worldbuilding/screenplays-and-dialogue
pillar: creative-and-media
subdomain: narrative-and-worldbuilding
tags: [screenplay, dialogue, film, television, pacing]
file_types: ["*.fountain", "*.fdx", "*script*"]
---
# Domain Playbook: Screenplays and Dialogue

*Covers: Feature scripts, TV pilots, short films, scene outlines, action lines, and subtext-driven dialogue.*

## Map
- **Visual Action Spine**: Unfilmable internal thoughts converted into observable behavior, props, and blocking.
- **Scene Turn Architecture**: Each scene enters late, exits early, and flips value polarity (+ to - or - to +).
- **Subtext & Tactic Engine**: What each speaker wants in the room vs. what they actually say aloud.
- **Sequence & Act Timing**: Page-per-minute targets (e.g., 90-115 pages feature; 28-35 half-hour; 50-60 hour drama).
- **Production Feasibility Baseline**: Location count, speaking cast size, VFX/night-shoot load vs. budget tier.

## Simulate
1. **1-Page-Per-Minute Timing Audit**: Map page numbers for Inciting Incident (p. 8-15), Act 1 Break (p. 22-30), Midpoint (p. 48-60), All Is Lost (p. 75-85), and Resolution (p. 95-115 for features; scale proportionally for TV/shorts).
2. **Unfilmable Line Sweep**: Scan action blocks for camera directions ("we see", "pan to") or internal monologue ("she remembers her childhood"). Require concrete visual/audio replacements for 100% of occurrences.
3. **Mute / Silent-Watch Test**: Read only sluglines and action blocks with all dialogue deleted. Verify at least 70% of the story's emotional beats and plot turns remain legible visually.
4. **White-Space & Action Block Density Check**: Flag any action paragraph exceeding 4 lines or dialogue speech exceeding 5 lines without interruption/action beat.
5. **30% Budget / Location Cut Simulation**: Collapse non-essential locations and day-players by 30%; verify whether merging two scenes into one location sharpens dramatic pressure.

## Line-Level & Implementation Checks
- **Slugline Completeness**: Verify every scene heading follows `INT./EXT. LOCATION - DAY/NIGHT` (or `CONTINUOUS`/`LATER`) with consistent location naming across the entire script so breakdown sheets group scenes accurately.
- **Action-Block 4-Line Cap**: Flag any action/description paragraph exceeding 4 lines; break dense blocks into visual beats.
- **Unfilmable & Camera-Direction Sweep**: Flag internal-thought verbs ("remembers", "realizes", "thinks") and unsolicited camera directions (`ANGLE ON`, `WE SEE`, `PAN TO`) in spec scripts.
- **Dialogue-Speech Length & Parenthetical Audit**: Flag monologues > 5 lines without an action beat or interruption, and strip redundant parentheticals (`(angrily)`) where subtext already carries the tone.
- **Character Name & Prop Continuity**: Verify consistent character cue spelling (`JONAH` vs `JONAH (CONT'D)`) and track prop handoffs/injuries across consecutive scenes.

## Verification Commands
```bash
# Check slugline formatting and list unique locations in Fountain/Markdown scripts
rg -n '^(INT\. 2>/dev/null |EXT\.|INT\./EXT\.)' script.fountain || true

# Flag common unfilmable phrases and camera directions
rg -ni '\b(we see 2>/dev/null |we hear|angle on|pan to|zoom in|thinks to|realizes that)\b' script.fountain || true

# Render Fountain script to PDF/HTML to verify page count (afterwriting / screenplain)
afterwriting --source script.fountain --pdf /tmp/script-check.pdf
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "As You Know, Bob" Exposition | Characters explain shared history for the audience | Dialogue sounds robotic and unnatural |
| On-the-Nose Emotional Speeches | Character states exact thesis and feelings aloud | Zero subtext; strips actors of performance room |
| Unfilmable Novel Prose | Action lines describe inner thoughts and backstory | Script reads amateur; unusable by director/cast |
| Wall-of-Text Action Blocks | 8-12 line paragraphs with heavy camera jargon | Script readers skim or reject within 5 pages |
| Enter-Early / Exit-Late Scenes | Small talk greetings before conflict and goodbyes after | Adds 15-25 dead pages to runtime |
| Talking-Heads Syndrome | Entire scenes consist of two people seated across a table | Visually static; loses cinematic momentum |

## Edge Cases
- **Short Films (3-15 Pages)**: Must establish world and core dilemma by Page 2 and land one sharp ironical or emotional turn rather than cramming feature-length subplots.
- **TV Pilots**: Must deliver a satisfying episode-1 closure while proving the repeatable "engine" for Episodes 2-20.
- **Voiceover / Narration**: Voiceover must contradict, complicate, or reframe the visuals—never merely read aloud what the camera already shows.

## Personas
- **Coverage Reader (10-Page Gate)**: Rejects slow openings, dense prose walls, and passive leads within 10 pages.
- **Director / Cinematographer**: Translates action lines into blocking, props, lighting, and shot rhythm.
- **Line Producer**: Flags gratuitous night exteriors, crowd scenes, stunts, and single-use locations.
- **Lead Actor**: Hunts for playable verbs, contradictions, and cuts redundant exposition lines.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When two characters argue without shifting power dynamics across 2+ pages, inject a physical task, ticking timer, or third-party interruption that forces an immediate choice.
- **Screenplay Dialogue Delivering Flat On-the-Nose Exposition**: When characters state their exact feelings or backstories aloud solely to inform the audience, scenes feel artificial and lose subtext; convey exposition through conflicting goals, action, or concealed motives.
- **Feature Screenplay Expositional Dialogue Subtext Deficit**: Conveying character backstory and plot motivation exclusively through spoken dialogue produces unnatural expositional speeches. Show character motivations visually through action lines and subtext.
- **On-the-Nose Exposition Dumps in Screenplay Dialogue**: Having characters explicitly recite shared backstory to one another for the audience's benefit breaks immersion and flattens subtext. Deliver necessary exposition through active conflict, visual action, or contrasting character goals.
