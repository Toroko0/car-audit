# Worked Example Audit

A complete, compact calibration example on a small invented subject. It shows the hidden working notes and the final C.A.R. report delivered to the user. Use it to calibrate **depth, concreteness, non-duplication, and tone**—never copy its phrasing mechanically.

---

## The Subject (Invented)

> **30-Day Certification Study Plan.** Goal: pass the certification exam (pass mark 70%) in 30 days.
> Schedule: Monday to Friday, 2 hours per day.
> Week 1: read chapters 1 to 5 and rewrite full color-coded summary notes for every chapter.
> Week 2: read chapters 6 to 10 and rewrite full color-coded summary notes for every chapter.
> Week 3: do the practice problems for all chapters.
> Week 4: take mock exams.
> Exam: day 30.

---

## Working Notes (Hidden — NOT Shown to User)

### Phase 1: Map & Static Scans
- **Components:** `S1` Schedule (`Mon–Fri, 2 h/day`), `S2` W1 (read ch 1–5 + full color-coded notes), `S3` W2 (read ch 6–10 + full color-coded notes), `S4` W3 (practice problems, all 10 ch), `S5` W4 (mock exams), `S6` Day 30 exam.
- **Goal-to-mechanism:** "Pass at 70%" is tested only in `S4`/`S5`. Zero retrieval or measurement in `S2`/`S3`.
- **Numbers (computed):** 4 weeks × 5 days × 2 h = 40 h total. `S2`+`S3` allocate 20 h across 10 chapters = 2 h per chapter to *both* read and rewrite full color-coded notes. Calendar check: 4 Mon–Fri weeks = 20 study days ending on Day 28 (if Day 1 is Monday). Days 29–30 and all 4 weekends are unplanned.
- **Orphans / gaps:** No exam blueprint or topic weights referenced; mock exam source and duration unstated.
- **Assumptions:** Day 1 is Monday; textbook maps 1:1 to exam blueprint; learner finishes reading + full rewritten notes in 2 h/chapter; zero missed days.

### Phase 2: Walkthrough Trace (Excerpt)
| Location | State before | Action | State after | Observation |
|---|---|---|---|---|
| `S2` Mon | Zero baseline | Read ch 1 + rewrite full color-coded notes | 2 h exhausted mid-rewrite | Time sink; passive transcription, zero retrieval |
| `S3` Wed | Ch 1–5 untouched for 10 days | Read ch 7 + notes | Ch 1–5 decaying | 2-week spacing gap before first recall |
| `S4` Tue | Ch 3 read 14 days ago | Ch 3 practice problems | First feedback on ch 3 | Weaknesses surface on Day 15 of 28 |
| `S5` Mon | Practice done | Mock 1 scores 45% | ? | Dead end: no remediation rule after failing mock |
| Interruption (`S3` Thu–Fri) | 2 days missed | Resume Monday (`S4`) | Ch 9–10 unread | Zero slack; exam covers unread chapters |
| Persona: 40% prior knowledge | Already knows 4 chapters | Follow `S2`–`S3` | 8 h spent re-reading/transcribing known content | Waste; no diagnostic to skip known material |

### Foundational Blocker Check
No strict foundational blocker (the plan is executable if pace and prior knowledge are high), so lead with the highest-impact Change as `C1`.

---

## Final Report (Shown to User)

#### 0. Grounding & Stress-Test Log
- **Scope & Simulated Scenarios:** Mapped all 6 plan elements (`S1`–`S6`). Walked day-by-day as a first-time learner, a rushed learner (1 h/day), and a learner with 40% prior knowledge. Ran 8 scenarios: zero-baseline start, 2-hour reading+note-rewrite load per chapter, 2-day Week-2 interruption, 45% Mock 1 score, 30-day calendar arithmetic, 14-day retention gap on Week-1 chapters, skipped Week-3 session, and Days 29–30 pre-exam state. All hour and day totals were computed (`40 h` over 20 study days).
- **Critical Friction or Failure Points Caught:** (1) First test of understanding occurs on Day 15 (`S4`), leaving no early feedback or spacing (see `C1`); (2) Full color-coded note rewrites consume ~40–50% of each 2-hour block on passive transcription without testing recall (see `R1`); (3) 20 study days leave Days 29–30 and all weekends unplanned with zero catch-up slack (see `C2`); (4) No remediation loop after a failing mock (`S5`, see `A2`); (5) No Day-1 baseline or exam topic-weight alignment (see `A1`). No foundational blocker found.
- **Assumptions & Unverified Items:** Assumed Day 1 starts on a Monday and that textbook chapters match the exam syllabus (unstated). Mock exam duration and source are unspecified, so mock count per week was not evaluated.

#### 1. CHANGE (Refine, Fix & Optimize Existing Elements)
- **[ID: C1] [Impact: High] — Interleave reading, same-day practice, and prior-day recall across Weeks 1–3**
  - **Target:** `S2` ("Week 1: read chapters 1 to 5..."), `S3` ("Week 2: read chapters 6 to 10..."), and `S4` ("Week 3: do the practice problems for all chapters")
  - **Observed Evidence / Repro:** Walkthrough, `S2` Mon through `S4` Tue: all 10 chapters are read passively before any problem is attempted; the first check on Chapter 3 occurs on Day 15, two weeks after reading it.
  - **Current Problem:** Splitting reading and testing into separate multi-week phases hides weak topics for half the month and lets early chapters decay before first retrieval.
  - **Proposed Change:** Replace the Week 1–3 phase split with a daily active-recall block across Days 1–20: `Read 1 chapter (60 min) → solve chapter practice problems closed-book (40 min) → active recall of yesterday's chapter without notes (20 min)`. Reserve Days 16–20 for targeted weak-chapter drills rather than first-pass problems.
  - **Ripple Effects (Blast Radius):** Eliminates the standalone Week 3 problem phase and requires dropping full note rewrites (`R1`) so reading + practice fits inside 2 hours; integrates cleanly with the Day-1 topic map (`A1`).
- **[ID: C2] [Impact: High] — Map the schedule to all 30 calendar days with built-in catch-up buffers**
  - **Target:** `S1` ("Monday to Friday, 2 hours per day") and the Week 1–4 block boundaries
  - **Observed Evidence / Repro:** Computed: 4 Mon–Fri weeks cover 20 study days ending Day 28, leaving Days 29–30 unplanned; Edge case (2-day interruption in Week 2): Chapters 9–10 remain unread when Week 3 begins because zero slack exists.
  - **Current Problem:** Zero buffer makes any realistic disruption cascade into skipped exam topics, and the final 48 hours before the exam have no structure.
  - **Proposed Change:** Rewrite the calendar as: 20 core weekday sessions + 4 weekend catch-up/review half-sessions (1 hour each Saturday; skipped if on track) + Days 29–30 fixed as light review only (error log + flashcards, zero new topics).
  - **Ripple Effects (Blast Radius):** Total planned capacity shifts from `40 h` to `40–44 h` depending on buffer usage; protects `C1`'s daily sequence against 1–2 missed weekdays.

#### 2. ADD (Missing Safeguards, Capabilities & Polish)
- **[ID: A1] [Priority: Must-Have] — Day-1 diagnostic quiz and exam topic-weight map**
  - **Where It Fits:** Day 1, before starting Chapter 1 (`S2`).
  - **Gap Observed:** Persona run (40% prior knowledge): learner spends 8+ hours re-studying chapters they already know while high-weight weak chapters get the same 2-hour cap as low-weight ones.
  - **Value Added:** Directs study hours to high-weight weak areas from Day 1 and cuts wasted review on already-mastered chapters.
  - **Implementation Sketch:** Spend Day 1 (90 min) taking a diagnostic quiz mapped against the official exam blueprint (blueprint weights unverified here—pull from exam guide). Tag every chapter `Weak / Medium / Strong`; allocate 2 sessions to `Weak` high-weight chapters and practice-only verification to `Strong` chapters. *Cost:* 1 session on Day 1, offset by skipping passive reading on `Strong` chapters and cutting note rewrites (`R1`).
- **[ID: A2] [Priority: High-Value] — Post-mock remediation loop and error log**
  - **Where It Fits:** `S5` (Week 4, immediately after each mock exam).
  - **Gap Observed:** Worst-case scenario (Mock 1 scores 45%): the plan only says "take mock exams" with no rule for reviewing misses or deciding what to do next.
  - **Value Added:** Converts mocks from passive scoreboards into a closed correction loop that raises scores before Day 30.
  - **Implementation Sketch:** After every mock, log each missed question's concept onto a 1-page running error log, spend the next 2-hour block drilling only those concepts, and re-test them with 10 fresh problems before taking the next mock. *Cost:* Cuts total mock count by 1–2, which improves retention per mock taken.

#### 3. REMOVE (Bloat, Redundancy & Friction)
- **[ID: R1] [Risk: Needs Adjustment] — Remove full color-coded chapter note rewrites**
  - **Target:** `S2` and `S3` ("and rewrite full color-coded summary notes for every chapter")
  - **Why It Should Go:** Transcribing entire chapters in color consumes ~40–50% of each 2-hour block on low-retention passive copying, pushing reading over budget and leaving zero room for daily practice (`C1`).
  - **Cleanup Notes:** *Chesterton's fence:* Full summary notes exist to create a quick-reference review aid before the exam. Preserve that benefit at a fraction of the cost by keeping only the 1-page missed-concept error log generated from wrong answers (`A2`) and brief margin cues during reading; delete the rewrite clause from both Week 1 and Week 2 lines.

### Execution Summary Table
| Rank | ID | Action | Category | Impact | Effort (Low/Med/High) | Key Target |
|---|---|---|---|---|---|---|
| 1 | C1 | Interleave reading, same-day practice, and prior-day recall | Change | High | Med | `S2`–`S4` (Weeks 1–3) |
| 2 | R1 | Drop full color-coded chapter note rewrites | Remove | High | Low | `S2`–`S3` note clauses |
| 3 | C2 | Map full 30-day calendar with weekend catch-up buffers | Change | High | Low | `S1` Mon–Fri schedule |
| 4 | A1 | Add Day-1 diagnostic and exam topic-weight map | Add | High | Low | Before `S2` (Day 1) |
| 5 | A2 | Add post-mock remediation loop and 1-page error log | Add | Medium | Low | `S5` (Week 4 mocks) |

Tell me which IDs to apply, e.g., `C1, R1, C2`.

---

## Calibration Notes (Why This Example Works)

- **No double-counting:** Replacing the Week 1–3 phase split lives solely in `C1`; `R1` removes a genuinely separate low-ROI activity (full note rewrites).
- **Chesterton's fence honored:** `R1` identifies why notes existed (quick review) and replaces that function via `A2`'s 1-page error log.
- **Computed arithmetic:** The 20-day vs. 30-day gap and 2 h/chapter load were calculated, not guessed.
- **Adds pay their way:** `A1` and `C1` offset time via `R1` and skipping `Strong` chapters.
- **Clean table mapping:** `A1` (`Must-Have`) maps to `High`; `R1` (`Needs Adjustment`) maps to `High` (benefit of removal, not risk).
- **Stops cleanly at the table.**
