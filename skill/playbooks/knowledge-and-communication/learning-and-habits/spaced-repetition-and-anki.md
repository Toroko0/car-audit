---
id: knowledge-and-communication/learning-and-habits/spaced-repetition-and-anki
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [spaced-repetition, anki, flashcards, memory, retention]
file_types: ["*.apkg", "*.tsv"]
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

## Line-Level & Implementation Checks
- **Card Atomicity & Length**: Verify each card tests `1` atomic retrieval cue (`<= 2` lines prompt, `<= 1` short answer) and contains zero unsplit multi-item lists (`>= 4` bullets on one card).
- **Cloze Syntax & Hint-Leak Audit**: Check `{{c1::...}}` cloze syntax for balanced braces, non-empty targets, and zero grammatical giveaways (`an {{c1::...}}`) or missing domain context.
- **Steady-State Review Math**: Confirm `Daily_New_Cards * 8` (7x–10x rule) fits the learner's daily review minute budget (`~8-12 sec/card`), and cap FSRS target retention within `0.85–0.92`.
- **Sibling Burying & Leech Threshold**: Verify sibling burying is enabled for reverse/multi-cloze notes and leech auto-suspend triggers at `6–8` lapses.
- **Backlog Recovery Rule**: Confirm recovery plans set `new_cards = 0` and cap daily due reviews (`e.g., 150/day`) rather than resetting/deleting the deck.
- **Duplicate & Empty-Field Check**: Scan CSV/TSV deck exports for duplicate Front prompts, trailing HTML artifacts, or empty Back fields.

## Verification Commands
```bash
# 1. Validate Anki cloze syntax ({{cN::...}}) and flag unclosed braces or empty clozes in CSV/TSV exports
python3 -c "import re,glob; lines=[l for f in glob.glob('*.tsv')+glob.glob('*.csv') for l in open(f)]; bad=[l for l in lines if ('{{c' in l and not re.search(r'\{\{c\d+::[^}:]+(::[^}]+)?\}\}',l)) or l.count('{{')!=l.count('}}')]; print('Malformed cloze lines:', len(bad))"

# 2. Check TSV/CSV deck for duplicate prompts or empty front/back fields
python3 -c "
import csv
with open('deck.tsv') as fh:
    rows = list(csv.reader(fh, delimiter='\t'))
fronts = [r[0].strip() for r in rows if r]
print('Empty:', sum(1 for r in rows if len(r)<2 or not r[0].strip() or not r[1].strip()), 'Dupes:', len(fronts)-len(set(fronts)))
"

# 3. Verify steady-state daily review load (new_cards * 10 * 10s / 60 <= daily_budget_min)
python3 -c "new_cards=12; budget_min=20; est_min=new_cards*10*10/60; print(f'Est steady-state: {est_min:.1f} min/day'); assert est_min<=budget_min"
```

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Spaced Repetition Cards Trapped in Ease Hell**: When repeated lapses drive a card's ease factor to the minimum floor, review intervals collapse and daily backlog explodes; enable FSRS or set a leech suspend threshold with card reformulation.
- **Spaced Repetition New-Card Burst Causing Review Cliff**: When a learner adds 100 new flashcards in a single weekend without capping daily new cards, scheduled reviews spike 7x over the next two weeks and trigger deck abandonment; cap daily new cards to roughly 10 percent of sustainable daily review capacity.
- **Spaced Repetition Timezone Interval Shift**: Calculate flashcard review intervals using UTC timestamps rather than local device dates to avoid algorithm distortion across travel timezones.
- **Anki Ease Hell From Unsuspended Leech Cards**: Repeatedly failing ambiguous flashcards drives their ease factor to the 130 percent floor, flooding daily review queues with leech cards. Configure automatic leech suspension after 8 lapses and rewrite failed cards into atomic prompts.
- **Spaced Repetition Card Information Density Overload**: Creating flashcards containing multiple facts or long paragraph prompts increases recall failure rates. Enforce the Minimum Information Principle by splitting flashcards into single atomic question-answer pairs.
- **Spaced Repetition Review Backlog Abandonment**: Accumulating hundreds of overdue flashcard reviews leads to overwhelm and deck abandonment. Cap daily review limits or suspend un-reviewed cards into manageable daily review batches.
- Wiping review history on overdue flashcards discards years of memory stability data. Pause new cards and chip away at the backlog with capped daily filtered decks until queues normalize.
- Adding unique clue lengths, parenthetical hints, or distinctive layout cues onto card fronts trains superficial pattern recognition instead of real memory retrieval. Keep prompts clean and uniformly formatted.
- Packing five unrelated dates or definitions onto the back of one flashcard creates partial-recall ambiguity where reviewers struggle to grade pass or fail consistently. Split compound prompts into single atomic question-answer cards targeting one fact each.
- Letting ambiguous or overloaded flashcards recycle indefinitely after repeated lapses wastes daily review time on rote pattern matching instead of comprehension. Configure automatic leech suspension so failing cards are paused and rewritten into atomic prompts.
- Setting high daily new-card caps during an enthusiastic weekend creates an overwhelming review tsunami ten days later when early intervals compound simultaneously. Cap new cards conservatively around ten percent of sustainable daily review capacity so queues stay finishable during busy weeks.
- Stuffing multi-paragraph lists or multiple unrelated facts onto one flashcard forces partial-recall grading errors and slows daily review queues. Split every card into one atomic question testing a single retrievable concept or relationship.
- Returning from vacation to a mountain of overdue flashcards discourages learners into abandoning decks completely; set new cards to zero temporarily and cap daily catch-up reviews to a sustainable twenty-minute block.
- Authoring foreign-language vocabulary cards solely with written text lets learners memorize incorrect internal pronunciations that slow listening comprehension. Attach native audio clips to new cards early.
- Writing overly terse one-word flashcards causes learners to guess which domain or synonym is expected instead of recalling the underlying concept; include a concise subject tag or minimal context sentence on the front prompt.
- Repeatedly failing an ambiguous flashcard reinforces frustration without improving recall; suspend leech cards after four lapses and rewrite them into smaller atomic prompts with a concrete example before re-enabling.
- Keep every spaced repetition prompt atomic, testing a single discrete fact or cue per card rather than multi-part lists. Bloated cards trigger frequent lapses, ballooning daily review queues until learners abandon the deck.
- Putting multi-sentence paragraphs or long lists on one flashcard forces frequent lapses whenever a single sub-item is forgotten. Split compound facts into minimal single-question atomic cards.
- Cap daily new flashcards conservatively around ten to fifteen cards because every new card multiplies future daily review load several-fold. Adding fifty new cards per day creates an unsustainable avalanche inside two weeks.
- Leaving ambiguous or overly dense flashcards active after repeated lapses clogs review queues and drives burnout. Auto-tag leeches for suspension, split into atomic prompts, or add a concrete mnemonic before re-enabling.
- Phrase spaced-repetition prompts positively asking what is true rather than which item is false or an exception. Negative wording confuses memory cues and reinforces incorrect facts during fast daily reviews.
- Include one brief real-world usage sentence or mini-example inside vocabulary and concept flashcards rather than isolated word pairs alone. Context anchors recall nuance and prevents awkward literal translation errors.

- Keep automatic leech suspension enabled (default 8 lapses) and periodically triage `tag:leech is:suspended` cards by rewriting, splitting, or deleting them; repeatedly reviewing unedited leeches wastes disproportionate daily study time without improving recall.
- When learners study community flashcard decks authored under another country's clinical or legal standards without tagging regional differences, memorized thresholds fail local licensing exams. Audit imported decks against official national guidelines and tag or replace non-local units and regulatory values.
- Returning from a multi-day break to hundreds of overdue cards triggers rushed guessing and burnout. Pause new cards and cap daily catch-up reviews with a filtered deck until the overdue queue clears.
- Allowing default leech settings to auto-suspend cards after repeated lapses silently removes essential terminology from exam review queues without alerting the learner. Configure leech action to tag-only and rewrite ambiguous prompts weekly instead of hiding them.
- Setting an overly short maximum interval ceiling forces well-known mature cards to reappear constantly, inflating daily review load without meaningful retention gains. Raise the maximum interval limit to multi-year bounds so mature items fade out naturally.
