---
id: knowledge-and-communication/learning-and-habits/spaced-repetition-and-anki
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [spaced-repetition, anki, flashcards, memory, retention]
---
# Domain Playbook: Spaced Repetition and Anki
*Covers: Flashcard deck architectures, FSRS/SM-2 settings, card-writing rules, daily review budgets, and backlog recovery.*

## Map
- **Understand Before Memorizing**: Verify cards test discrete, already-understood facts or principles rather than uncomprehended textbook paragraphs.
- **Minimum Information Principle**: Check that each card tests `1` atomic retrieval cue (`<= 2` lines prompt, `<= 1` short answer) rather than multi-part lists.
- **Cloze vs. Active Production Balance**: Audit whether cards enforce genuine recall (not trivial cloze pattern recognition from visual card shape).
- **New-Card Intake vs. Review Load Equilibrium**: Map daily `New_Cards` against sustainable daily review minutes and algorithm retention target (`e.g., FSRS 88-92%`).
- **Leech & Backlog Triage Rules**: Define automatic suspend thresholds (`e.g., >= 6-8 lapses`) and zero-shame backlog recovery rules.

## Simulate
1. **Steady-State Review Multiplier Math**:
   - Standard rule of thumb: `Steady_Daily_Reviews ≈ 7x to 10x * Daily_New_Cards` (at `~90%` retention, `~8-12 sec/card`).
   - Example: `30 new cards/day` -> `210-300 reviews/day` -> `35-55 min/day`. If learner budgets `15 min/day` (`~90` reviews max), cap new cards at `<= 10-12/day`. Flag plans adding `50+ new/day` indefinitely.
2. **Retention Sweet-Spot Check**: Verify target retention isn't cranked to `97-99%` (exponential review explosion for minimal gain) or dropped below `80%` (frustrating failure rate). Optimal range for most domains: `85-92%`.
3. **10-Card Atomicity & Hint-Leak Audit**: Sample 10 representative cards. Fail any card where:
   - Answer is a 5-item list without overlapping/individual prompts.
   - Prompt leaks the answer via grammar clue (`an ___`), length, or exact phrasing cue.
   - Context domain is missing ("What is the threshold?" without naming which protocol/exam).
4. **14-Day Missed-Reviews Backlog Simulation**: Simulate `14 * 150 = 2,100` due cards piled up after vacation. Verify plan uses `new = 0`, filtered catch-up deck (ascending difficulty / newest-first), or FSRS reschedule cap—not brute-forcing 2,100 cards in one weekend or deleting the deck.
5. **Leech Cost Audit**: Identify cards failing `>= 6` times; compute wasted minutes (`6 lapses * repeated relearning = 10x normal card cost`) and enforce rewrite/split/delete protocol.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Bloated Paragraph Cards | Front/back has 4 sentences or 6-bullet list | Learner fails partial memory, hits "Again" endlessly, hates deck |
| 50-New/Day Trap | Imports huge shared deck at 50-100 new cards/day | Week 3 review queue hits 600+/day; total burnout |
| Shared-Deck Blindness | Downloads stranger's 10,000-card deck without pruning | Wastes hours memorizing trivia irrelevant to actual goal |
| Pattern-Matching Cloze | Memorizes visual shape of card instead of concept | Fails completely when tested in real exam or conversation |
| Over-Target Retention (`98%`) | Sets desired retention too high | Review load triples for negligible recall upside |
| Unmanaged Leech Loop | Never suspends or rewrites repeatedly missed cards | 5% toxic cards consume 40% of daily review time |

## Edge Cases
- **Post-Exam Maintenance Cliff**: Medical/language/cert deck built for an exam stays at full pace afterward instead of archiving exam-only trivia and lowering retention on keeper cards.
- **Sibling / Reverse Card Clustering**: Concept A->B and B->A appear on the same day without sibling burying, inflating short-term recall artificially.
- **Mobile-Only Tap Rhythm**: Answering cards while distracted on transit leads to mindless "Good" taps ("ease hell" or inflated false-easy intervals).
- **Math / Procedural Derivation Cards**: Putting full 6-step proofs on 1 card fails; requires breaking into step triggers, boundary conditions, and problem-recognition cues.

## Personas
- **Ambitious Med/Law/Cert Crammer**: Imports a massive pre-made deck 60 days before boards; risks 800-card daily avalanche by Week 3.
- **Perfectionist Deck Architect**: Spends 3 hours styling CSS/templates and 10 minutes actually reviewing cards.
- **Vacation-Returnee Facing 1,500 Due Cards**: Needs filtered triage (`new=0`, cap `150/day`) to recover in 10 days without quitting.
- **Context-Blind Card Writer**: Writes cards like "What is `k`?" that make sense today and become gibberish 4 months later.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
