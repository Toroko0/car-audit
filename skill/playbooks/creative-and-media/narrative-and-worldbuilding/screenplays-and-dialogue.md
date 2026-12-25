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
- Writing characters who announce shared history or job titles directly to each other breaks realism because real speakers imply shared context. Leak background details naturally through disagreement or subtext.
- Having characters recite lore facts both participants already know solely to inform the audience stalls dramatic pacing and makes every voice sound identical. Embed necessary world context through conflict, subtext, and physical action where characters want something from each other.
- Dropping broad comedy gags into tense thriller climax scenes without prior tonal setup shatters audience immersion instantly. Establish allowable humor and genre boundaries inside act one.
- Writing internal backstory and silent thoughts inside screenplay action blocks cannot be photographed on set and slows page reads. Translate feelings into crisp observable gestures, props, and visible behavior.
- Keep screenplay action paragraphs crisp at three to four visual lines maximum with active verbs and clear white space. Dense prose walls slow page reads and obscure visual shot rhythm.
- Having characters narrate obvious actions or emotions that actors and framing already convey turns cinematic scenes into flat exposition dumps. Cut redundant dialogue lines during table reads so subtext and visual beats carry the scene.
- Giving every character polished, uniform sentence rhythms makes dialogue indistinguishable when character labels are hidden. Differentiate speech through rhythm, evasion habits, and concrete word choice.
- Opening scenes with routine greetings, elevator rides, and ordering coffee before the conflict starts drains momentum and adds empty runtime pages. Enter every scene as late as possible at the point of active tension and exit immediately once the scene's value shift lands.
- Opening scenes on greetings and routine travel while lingering past the decisive beat bloats script runtime and flattens dramatic momentum. Start directly at the turning tension and cut out immediately once the scene value shifts.
- Let characters pursue hidden objectives through indirect actions and contrasting beats rather than stating their exact feelings or backstory aloud. Literal exposition dumps flatten performance nuance and make distinct characters sound identical.
- Enter scenes as late as possible right when dramatic tension begins and exit early once the beat turns, cutting routine doorway hellos and coffee small talk. Literal transitions drag runtime pacing without moving story value.
- Reserve dialogue parentheticals strictly for clarifying non-obvious irony or brief physical business rather than prescribing emotion adverbs on every line. Over-directed scripts clutter page flow and alienate directors and actors.
- Having characters state their exact emotions and backstory verbatim flattens dramatic tension and removes subtext for actors; replace direct self-explanations with conflicting goals, evasions, or visible physical actions.
- Beginning scenes with routine arrivals and small talk stalls pacing before the active turn appears. Enter scenes as late as possible right before friction escalates and exit promptly after the beat lands.
- Jumping between consecutive scenes with mismatched DAY and NIGHT sluglines breaks scheduling breakdowns and confuses lighting departments; verify every scene header against the timeline before locking shooting scripts.

- Prefix non-standard Fountain scene headings (without `INT`/`EXT`) with `.`, mixed-case character names with `@`, and non-`TO:` transitions with `>` surrounded by required blank lines so plain-text screenplays render cleanly during export.
- Omitting explicit day or night indicators from scene headings forces assistant directors and lighting crews to guess continuity during breakdown. Specify standardized location, interior-exterior, and lighting-time cues on every scene header.
- Combining two major character revelations inside one tightly timed dialogue exchange splits audience focus so neither beat lands cleanly. Separate competing plot reversals across distinct scenes or let one character reaction absorb the shift before introducing the next conflict.
- Sharing production screenplays across regions with mismatched paper sizes or fallback monospace fonts breaks page-per-minute timing and desynchronizes shooting scene numbers. Lock the target paper template and embedded Courier metrics before issuing locked script pages.
- Stretching or padding scenes to hit an arbitrary ninety-page target dilutes dramatic stakes and slows story momentum to satisfy formatting habits. Cut any scene that does not turn character status or advance conflict, regardless of total page count.
- Drafting a feature screenplay well beyond 120 formatted pages breaks the one-page-per-minute pacing estimate and inflates production shoot days. Trim redundant scenes and tighten dialogue beats so total length stays within standard format bounds before submission.
- Moving a dialogue scene earlier during a structural pass leaves characters referencing injuries, props, or revelations that now occur pages later, fracturing audience trust in the timeline. Run a dedicated prop, injury, and character-knowledge continuity pass after every scene reorder before locking the shooting draft.
- Writing uninterrupted dialogue speeches longer than half a script page stalls pacing and forces directors to break visual rhythm arbitrarily. Trim single-speaker blocks to concise beats under five lines and intercut physical action or opponent reactions to sustain scene tension.
- Changing which character carries a key object in a rewritten dialogue scene without checking adjacent scenes forces costly reshoots and jarring jump cuts. Log prop ownership and state transitions per scene header before publishing revised shooting pages.
- When writers leave continuous or vague labels in scene headers instead of explicit day or night indicators, scheduling departments miscalculate lighting setups and outdoor crew calls. Assign an explicit time-of-day indicator to every scene heading and reserve continuous labels only for unbroken real-time transitions.
- Packing unformatted multi-line paragraphs or rapid technical jargon into screenplay pages breaks the standard one-page-per-minute timing rule and bloats shooting schedules past daily daylight limits. Conduct timed table reads and trim action descriptions to concise three-line beats.
