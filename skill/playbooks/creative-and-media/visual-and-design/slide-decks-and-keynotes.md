---
id: creative-and-media/visual-and-design/slide-decks-and-keynotes
pillar: creative-and-media
subdomain: visual-and-design
tags: [presentations, keynote, pitch-deck, storytelling, slides]
file_types: ["*.pptx", "*.key", "*.slides.*"]
---
# Domain Playbook: Slide Decks and Keynotes

*Covers: Executive pitch decks, conference keynotes, product launches, board updates, and leave-behind slides.*

## Map
- **Audience Decision Goal**: Single action, approval, or belief shift required by the final slide.
- **Assertion-Evidence Slide Spine**: Action titles stating the takeaway ("Churn dropped 40% after X"), not topic labels ("Churn").
- **Live vs. Leave-Behind Split**: Distinct pacing and text budgets for spoken stage decks vs. async email-read decks.
- **Visual Anchor per Slide**: One dominant chart, diagram, product frame, or single statistic per canvas.
- **Appendix & Objection Shield**: Pre-built backup slides for top 5 skeptical audience questions.

## Simulate
1. **2-Minute Slide-Title Skim Test**: Read ONLY the slide headlines from Slide 1 to Final Slide. Confirm the complete argument/story reads coherently in < 120 seconds without seeing body text or speaker notes.
2. **Word-Count & Font-Size Ceiling**: Audit every live presentation slide against `<= 35 words` per slide and `>= 24pt` body text (no 10pt footnotes on stage). For async/leave-behind decks, cap at `<= 90 words` and `>= 14pt`.
3. **1-Minute-Per-Slide Pacing Math**: Multiply slide count by target speaking minutes (`1.0-1.5 min/slide` for keynotes; `1.5-2.0 min/slide` for interactive pitches). Flag a 40-slide deck slated for a 20-minute slot as a pacing failure.
4. **30% Time-Cut Contingency**: Simulate the organizer cutting a 30-minute slot to 20 minutes backstage. Mark which 30% of slides are skippable without breaking the core ask.
5. **Back-Row & Colorblind Readability Check**: Downscale slides to 25% viewport size on screen; verify every chart label and key number remains legible from the back row and under grayscale conversion.

## Line-Level & Implementation Checks
- **Per-Slide Word-Count & Font-Size Audit**: Verify every live stage slide stays `<= 35` words with body font `>= 24pt` (async leave-behind `<= 90` words, `>= 14pt`).
- **Action-Title Assertion Check**: Inspect every slide title; replace topic labels ("Q3 Metrics") with complete takeaway assertions ("Churn fell 40% after onboarding redesign").
- **Bottom-15% Safe-Zone Margin**: Check footer/key-takeaway bounding boxes to ensure nothing critical sits in the bottom 15% where Zoom/Meet captions and toolbars overlay.
- **Embedded Font & Local Asset Check**: Confirm custom fonts are embedded (or a flattened PDF fallback exists) and zero external/unlinked video or image paths remain.
- **Slide-Count vs. Slot-Time Math**: Verify `slide_count * 1.5 <= speaking_minutes` (or mark 30% skippable slides explicitly in speaker notes).

## Verification Commands
```bash
# Audit per-slide word counts and speaker-note presence in a .pptx deck
python3 -c "from pptx import Presentation; prs=Presentation('deck.pptx'); [print(f'Slide {i+1}: {sum(len(s.text.split()) for s in sl.shapes if s.has_text_frame)} words') for i,sl in enumerate(prs.slides)]"

# Check flattened PDF fallback page count and embedded fonts
pdfinfo deck-backup.pdf
pdffonts deck-backup.pdf
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Doc-on-a-Slide" Wall of Text | 150-word bullet paragraphs in 12pt font | Audience reads slides instead of listening to speaker |
| Label Titles Instead of Takeaways | Titles read "Q3 Metrics" or "Architecture" | Skimmers miss the point; deck cannot stand alone |
| Too Many Ideas per Slide | 3 charts + 6 bullets crammed onto one 16:9 canvas | Cognitive overload; viewer retains nothing |
| Late Ask / Buried Thesis | Core recommendation hidden on Slide 24 of 28 | Executives interrupt or lose patience before the punchline |
| Fragile Live Animations / Video | Multi-step click builds and unembedded MP4s | Clicker lag or codec failure derails live delivery |
| Orphaned Appendix Data | Critical pricing/unit-economics skipped with zero backup | Presenter stalls when Q&A hits financials |

## Edge Cases
- **Hybrid Stage + Async Deck**: Keep the main deck clean/visual (`<= 40 words/slide`) and place dense context in Speaker Notes or a dedicated `Read-Ahead Appendix` section rather than bloating main slides.
- **Remote Screen-Share (Zoom/Meet)**: Bottom 15% of slides is often covered by captions or toolbar overlays; keep critical takeaways and footers in the upper 80% safe zone.
- **Multi-Presenter Handoffs**: Explicitly tag presenter owner per slide and keep transitions crisp to avoid awkward "next slide please" dead air.

## Personas
- **Distracted Executive (Email Skim)**: Reads only titles and bold numbers for 90 seconds before a meeting.
- **Back-Row Conference Attendee**: Cannot read < 20pt labels or low-contrast dark-theme screenshots.
- **Skeptical Investor / Buyer**: Jumps straight to competition, unit economics, and downside risk in Q&A.
- **AV Stage Technician**: Needs embedded fonts, 16:9 aspect ratio, local video assets, and PDF fallback.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always export a flattened PDF backup alongside Keynote/PowerPoint files in case venue machines lack custom fonts or trigger version-skew layout shifts.
- For study or reference slide decks with a zero-omission requirement (all definitions, numbers, and units must be preserved), enforce the `<= 90 words/slide` ceiling by splitting dense topics across multiple slides and routing secondary nuance to Speaker Notes rather than cramming text or dropping facts.
- **Keynote Slide Deck Packing Dense Body Copy**: When presentation slides cram full paragraphs in small fonts, the audience reads ahead instead of listening to the speaker; cap slides to one core claim and move supporting prose into speaker notes or handouts.
- **Dense Slide Decks With Illegible Body Text**: Cramming presentation slides with multi-line 14pt paragraphs forces audiences to read instead of listen and becomes unreadable from the back of the room. Limit each slide to one core claim with 24pt+ typography.
- **Presentation Slide Low Contrast Background Text Failure**: Placing light body text over low-contrast background imagery in slide decks degrades presentation readability under ambient lighting. Use solid background overlays or high-contrast text colors meeting 4.5:1 ratio.
