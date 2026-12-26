---
id: creative-and-media/audio-and-video/youtube-and-video-scripts
pillar: creative-and-media
subdomain: audio-and-video
tags: [youtube, video-script, retention, hooks, storytelling]
file_types: ["*.srt", "*.vtt", "*script*"]
---
# Domain Playbook: YouTube and Video Scripts

*Covers: Long-form YouTube essays, tutorials, documentaries, product reviews, and two-column A/V scripts.*

## Map
- **Packaging Triangle**: Title, thumbnail concept, and opening 15-second "click confirmation" locked before drafting body.
- **Retention & Re-Hook Spine**: Open curiosity loops, micro-payoffs, and segment resets across runtime.
- **Two-Column A/V Script**: Spoken narration paired line-by-line with B-roll, screen captures, motion graphics, and SFX.
- **Pacing & Word-Count Math**: Target WPM (`145-165 WPM` conversational; `130-145 WPM` dense technical) matched to runtime.
- **Sponsor & CTA Placement**: Native mid-roll transitions and end-screen bridge (never dead-stop "thanks for watching").

## Simulate
1. **0-30s Click-Confirm & Attention Curve**: Read ONLY the title, thumbnail text, and first 75 words aloud with a stopwatch. Verify the viewer sees visual/verbal proof within 15 seconds that the title's promise is being delivered immediately—zero "welcome back to the channel, today we're gonna..." throat-clearing.
2. **Pattern-Interrupt Cadence Audit**: Mark every visual change, angle cut, graphic callout, or tonal shift across the script timeline. Flag any stretch exceeding `45 seconds` of unbroken talking-head monologue without B-roll or on-screen proof.
3. **Word-Count-to-Runtime Check**: Divide total spoken words by `155 WPM` plus demo/pause beats. A 2,800-word script advertised as an "8-minute quick guide" is actually an 18-minute video; cut or split accordingly.
4. **30% Runtime Cut Test**: Identify the weakest 30% of tangents, setup anecdotes, or repetitive examples. Cut them and verify whether average percentage viewed (APV) rises while preserving the core payoff.
5. **End-Screen Cliff Prevention**: Inspect the final 45 seconds; remove wrap-up phrases ("so yeah, that's pretty much it") that trigger 30% viewer bounce before the next-video CTA.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Bait-and-Switch Intro | 90-second personal update before addressing title | Massive 0:00-0:30 retention cliff; algorithm buries video |
| Unvisualized Podcast Script | 12 minutes of prose with zero B-roll or graphic notes | Editor improvises filler stock footage; viewers click away |
| Premature Payoff Resolution | Answers the core video question at 35% mark | Remaining 65% bleeds viewers rapidly |
| Signaled Ending ("In Summary") | Host says "Before we wrap up..." 2 minutes early | Audience closes tab immediately before CTA/end-screen |
| Cold Sponsor Wall at 0:10 | Unrelated 60s ad read right after greeting | Kills early momentum before viewer invests in topic |
| Title/Thumbnail Duplication | Thumbnail repeats exact 6 words of the title | Wastes half the visual real estate and curiosity gap |

## Edge Cases
- **Deep Technical Tutorials**: Viewers forgive slower pacing if screen captures are zoomed >= 150%, command typos are edited out, and chapter timestamps let advanced users jump straight to steps.
- **Documentary / Video Essays**: Use "therefore / but" narrative tension between research beats rather than chronological Wikipedia summaries.
- **Multi-Part Series**: Episode 2+ must re-state the central stakes in <= 15 seconds without boring returning subscribers.

## Personas
- **Cold Browse-Feed Clicker**: Clicked purely on thumbnail curiosity; bounces in 12 seconds if confused.
- **Video Editor / Motion Designer**: Needs explicit `[B-ROLL]`, `[SFX]`, and `[ON-SCREEN TEXT]` tags per beat.
- **Impatient Searcher**: Wants the exact answer/fix fast without 3 minutes of lore.
- **Sponsor Brand Rep**: Audits exact talking points, pinned link CTA, and smooth non-jarring integration.

## Line-Level & Implementation Checks
- **0-15s Click-Confirm & Hook Word Budget**: Verify lines before the first `[HOOK-END]` or intro cut stay `<= 45 words` (~18s at 150 WPM) with zero greeting filler (`"hey guys"`, `"welcome back"`).
- **Two-Column A/V Cue Coverage**: Check that every spoken beat has at least one paired `[B-ROLL]`, `[SCREEN]`, `[GFX]`, or `[SFX]` cue, and no unbroken talking-head stretch exceeds `110 words` (~45s) without a visual cut.
- **WPM Pacing & Runtime Math**: Compute `word_count / 155` (conversational) or `word_count / 138` (dense technical) per section and flag scripts whose total spoken minutes diverge from target runtime by `> 15%`.
- **SRT/VTT Cue Overlap & Reading Speed**: Validate caption cues have strictly ascending timestamps (`start < end`, `prev_end <= next_start`), `<= 2 lines` (`<= 42 chars/line`), and reading speed `<= 20 chars/sec`.
- **Sponsor & End-Screen Transition Hygiene**: Verify mid-roll sponsor blocks include an explicit bridge phrase and pinned-link placeholder, and the final 45 seconds avoid premature wrap-up phrases (`"in summary"`, `"that's pretty much it"`).
- **Chapter Timestamp Continuity**: Confirm description timestamps start at `00:00`, ascend strictly in `MM:SS` or `HH:MM:SS` order, and have non-empty chapter titles.

## Verification Commands
```bash
# Estimate spoken runtime at 155 WPM and scan for placeholders/throat-clearing
python3 -c "import glob, re; [print(f, f'{len(re.findall(r\"\\b\\w+\\b\", open(f).read()))} words (~{len(re.findall(r\"\\b\\w+\\b\", open(f).read()))/155:.1f} min)') for f in glob.glob('*script*.md')]"
rg -in "(welcome back 2>/dev/null |hey guys|that's pretty much it|TODO|TBD)" *script*.md *.md || true
# Check SRT files for overlapping timestamps or >20 chars/sec reading speed
python3 -c "import glob, re;
  [print(f, m.group(1), 'slow-cps') for f in glob.glob('*.srt')
  for m in re.finditer(r'(\d+:\d+:\d+,\d+) --> (\d+:\d+:\d+,\d+)\n([\s\S]*?)(?:\n\n|\Z)', open(f).read())
  if len(m.group(3).strip()) > 80]"
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **YouTube Video Script Initial Hook Retention Drop**: Structuring YouTube video intros with long channel logos or extended greetings triggers severe 30-second audience retention drop-offs. Deliver main promise in first 5 seconds and insert visual pattern interrupts.
- Refresh on-screen visuals, diagram zoom, or angle framing roughly every 20 to 30 seconds during dense explanatory segments. Static unchanged frames encourage viewer zoning-out on instructional videos.
- Uploading hour-long tutorials or interviews as one undivided timeline forces viewers searching for a specific subtopic to scrub blindly and bounce off early. Add concise timestamped chapter markers beginning at 0:00 describing each major section clearly.
- Importing variable-frame-rate screen captures directly into non-linear video timelines without transcoding to constant frame rate causes progressive lip-sync drift across longer edits. Conform variable-frame-rate sources to constant frame rate before assembling cuts.
- Place the single promised resource link and brief one-sentence summary inside the top two lines above the fold of video descriptions. Viewers on phones rarely click expand to dig through dense keyword blocks.
- Writing video scripts as uninterrupted prose forces editors to fill long abstract segments with repetitive talking-head cuts. Draft narration in a two-column script pairing every beat with concrete visual intent.
- Open educational video scripts with a clear promise matching the title and thumbnail inside 15 seconds and deliver mini-payoffs every 60 to 90 seconds. Slow rambling preambles trigger steep audience retention cliffs before the core lesson begins.
- Allowing automated ad insertion to interrupt unresolved explanations causes sharp viewer drop-off and frustration. Mark explicit narrative breath points and complete micro-payoffs in the script before each scheduled break.
