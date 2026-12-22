---
id: knowledge-and-communication/education-and-academia/course-syllabi-and-curricula
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [syllabus, curriculum, instructional-design, learning-outcomes, pacing]
file_types: ["*.ics"]
---
# Domain Playbook: Course Syllabi and Curricula
*Covers: University courses, online cohort curricula, modular training tracks, prerequisite graphs, and student workload plans.*

## Map
- **Backward Design Spine**: Trace every measurable Learning Outcome (`LO-1..N`, Bloom action verbs) directly to weekly modules, instructional activities, and graded assessments; flag orphaned topics or untested outcomes.
- **Prerequisite & Diagnostic Gate**: Identify assumed entry skills (math, coding, statistics, prior coursework), Week 1 diagnostic checks, and bridging resources for borderline students.
- **Credit-Hour & Workload Budget**: Map weekly contact hours, reading pages, video minutes, problem sets, and project hours against institutional credit rules (`~3h total student effort per credit-hour/week`).
- **Assessment Weighting & Feedback Loop**: Verify grades aren't back-loaded (`> 50%` due in final 2 weeks) and early low-stakes checks (`<= Week 3`) surface struggling learners before drop deadlines.
- **Policy & Accessibility Contract**: Check attendance, late-day tokens, collaboration/AI-use boundaries, accommodation channels, and holiday/exam calendar collisions.

## Simulate
1. **Weekly Student Hour Budget**: Compute per-week load:
   - `Total_h = Lecture_h + (Reading_pages / 15_to_25_pph) + (Video_min / 60 * 1.25_note_factor) + Assignment_h`.
   - For a 3-credit semester course (`9h/week` standard), flag any week exceeding `11.5h` (`> 25%` spike) or midterms colliding with major project milestones.
   - Verify total course hours reconcile with calendar weeks minus holidays/reading days (`14` active weeks, not `16`).
2. **Outcome-Assessment Coverage Matrix**: Build an `N x M` matrix of `LOs` vs. `Assignments`. Require `100%` of LOs to be assessed at least twice (formative + summative) and `0` major assignments lacking explicit LO alignment.
3. **2-Week Mid-Semester Slip Simulation**: Simulate instructor illness, snow day, or a topic taking `1.5x` longer. Verify `>= 1` built-in synthesis/buffer session or modular optional topic so core final-exam prerequisites aren't truncated.
4. **Early Signal Timing Check**: Verify first graded feedback returns before the institutional drop/withdraw date (`<= Week 4` on a 14-week term) so students have objective signal (`>= 15%` of grade or explicit diagnostic).
5. **Bloom Verb Escalation Check**: Confirm introductory weeks scaffold lower-level recall/comprehension before Week 6+ synthesis/evaluation capstones; flag Week 2 assignments demanding un-taught synthesis.

## Line-Level & Implementation Checks
- **Grade-Weight Sum Integrity**: Confirm all syllabus grading components (quizzes, problem sets, midterms, final, participation) sum to exactly `100%` with explicit late-day and drop-lowest rules.
- **Learning Outcome (`LO`) Coverage**: Verify every `LO-1..N` in the header appears in at least two graded assessments and zero major assignments lack an explicit `LO` tag.
- **Weekly Workload Cap**: Check each week's `Lecture_h + Reading_h + Video_h + Assignment_h` against the credit-hour target (`~9h/wk` for 3 credits), flagging spikes `> 11.5h` or midterm-week project collisions.
- **Early Drop-Date Signal**: Confirm at least one graded checkpoint (`>= 15%` or explicit diagnostic) returns feedback on or before `Week 4` (prior to institutional withdrawal deadlines).
- **Calendar & Holiday Alignment**: Cross-check every session and due date in the schedule table / `.ics` against institutional holidays, reading days, and religious/campus breaks.
- **Policy Clause Completeness**: Verify explicit lines for prerequisite diagnostic, AI/collaboration boundaries, accessibility accommodations, and group-project individual accountability.

## Verification Commands
```bash
# 1. Verify grade weights in syllabus CSV sum to 100%
python3 -c "import csv; total=sum(float(r['weight_pct']) for r in csv.DictReader(open('grading_weights.csv'))); assert abs(total-100.0)<1e-6, f'Sum={total}'"

# 2. Check for TBD/TODO dates or unmapped Learning Outcomes
rg -n -i "TBD 2>/dev/null |TODO|FIXME|\[date\]" syllabus.md schedule.csv || true

# 3. Audit weekly workload hours from schedule.csv (flag > 11.5h for 3-credit course)
python3 -c "import csv; [print(r['week'], r['total_hours']) for r in csv.DictReader(open('schedule.csv')) if float(r['total_hours'])>11.5]"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Topic-Dump Syllabus | 40 textbook chapters listed, zero skill verbs | Course becomes passive memorization sprint; students fail transfer tasks |
| Ghost Prerequisite | Requires linear algebra or Git without diagnostic | Top 30% coast while bottom 40% drown by Week 3 |
| End-Loaded Grade Cliff | 70% of grade in final exam + final paper in Week 15 | Students discover misconceptions too late to recover |
| Hidden Workload Spike | Assigns 120 dense pages + coding lab in midterm week | Surge in late submissions, burnout, and plagiarism |
| Ambiguous AI / Collaboration Policy | "Do your own work" with no tool or peer boundary | Inconsistent enforcement and student anxiety/appeals |
| Zero Holiday Alignment | Major deadlines scheduled on breaks or campus events | Forced extensions cascade into end-of-term grading jam |

## Edge Cases
- **Cross-Listed Undergrad / Grad Sections**: Syllabus combines 400-level and 600-level cohorts without differentiating rubric rigor or deliverable scope.
- **Asynchronous Global Cohort**: Live participation points (`15%`) penalize students across 8+ time zones without an async equivalent.
- **External Tool / Dataset Paywall**: Required software license or dataset fails institutional SSO or costs `$150+` without an open-source fallback or Day-1 notice.
- **Late Add / Waitlist Onboarding**: Students joining in Week 2 miss Week 1 group formation or quiz points with no catch-up policy.
- **Team Project Free-Rider Collapse**: 35% group project grade lacks peer-evaluation checkpoints, individual commit/contribution logs, or split-grading escape hatch.

## Personas
- **Underprepared Transfer Student**: Passed nominal prerequisites 2 years ago; needs Week 1 diagnostic and bridging links immediately.
- **Overcommitted Working Student**: Plans semester strictly by syllabus dates and weekly hour budget; derailed by surprise mid-semester workload spikes.
- **Department Curriculum Reviewer**: Audits credit-hour compliance, measurable outcomes, and alignment with downstream degree sequence.
- **First-Time Teaching Assistant**: Uses syllabus + schedule to run recitations and field policy questions without contradicting the instructor.
- **Rule-Lawyering Grade Appealer**: Exploits vague late policies, rounded weights (`sum = 98%`), or unwritten collaboration boundaries.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Course Syllabus Omitting Accessibility Accommodation Workflow**: Launching a course without an explicit disability-accommodation statement and lead-time requirement for exam extensions causes last-minute proctoring scrambles. Include the accommodation office contact and request window in the syllabus.
- **Course Syllabus Overlooking Prerequisite Skill Checks**: Listing formal course prerequisites without verifying practical baseline fluency leaves cohorts split between unprepared students and bored veterans within the first two weeks. Publish a short diagnostic self-check with remediation resources before week one so learners can calibrate readiness early.
- **Course Syllabus Missing Late-Submission Grace Window and Cap**: Publishing assignment deadlines without an explicit late-submission penalty formula, timezone, and maximum cutoff date creates ad-hoc exception requests and perceived unfairness. Specify the exact timezone, daily deduction, and hard cutoff in the syllabus.
- **Syllabus Reading List Without Required vs Optional Tiers**: Listing 6-10 weekly readings without separating required core texts from optional deep-dives overwhelms students and leads to skipped preparation. Clearly label `Required` vs `Optional` readings with estimated page counts.
- **Course Curriculum Assumes Unverified Prerequisite Mastery**: Designing a syllabus that jumps straight into advanced modules without a diagnostic self-check or week-one bridge module leaves students with heterogeneous backgrounds stranded. Include a ungraded week-one readiness check and remediation links.
- **Curriculum Sequences Placing Capstone Before Core Practice Labs**: Scheduling open-ended integrative capstone projects before learners complete guided hands-on lab modules produces uneven scaffolding and overwhelming instructor office-hour bottlenecks. Sequence scaffolded skill labs prior to capstone milestones with formative checkpoints along the way.
- **Curriculum Prerequisite Acyclic Dependency Graph Cycle**: When modeling multi-course degree requirement trees, omitting cycle detection on course prerequisite chains creates circular dependency deadlocks preventing student graduation registration; enforce directed acyclic graph validation on all curriculum prerequisite maps.
- **Ambiguous Syllabus Late Policies Driving Grade Appeals**: Publishing a course syllabus with vague late-submission penalties or undefined AI-assistance boundaries triggers end-of-term grade disputes. Specify exact daily late deductions, extension cutoffs, and permitted tool rules on day one.
- **Higher Education Syllabus Missing Prerequisite Disclosure**: Publishing university course syllabi without explicit prerequisite skill benchmarks causes high student withdrawal rates. Detail required foundational math or programming prerequisites explicitly in syllabus entry requirements.
- **Course Syllabus Omitting Explicit AI-Tool Usage Policy**: When a syllabus leaves generative AI tool permissions unstated, students face inconsistent expectations across assignments and instructors struggle to enforce integrity fairly; specify permitted, disclosed, and prohibited uses per assignment type.
- **Course Syllabus Missing Week-One Prerequisite Diagnostic**: When a course syllabus lists prerequisites on paper without a week-one ungraded diagnostic, underprepared students discover gaps after the add-drop deadline; run a low-stakes readiness check in the first week.
- Assigning dense weekly reading lists and projects without estimating total out-of-class hours overloads learners carrying concurrent courses and drives selective skimming. Calculate realistic weekly workload budgets and tag readings clearly as core required versus optional enrichment.
- Concentrating major graded deliverables into the final two weeks leaves no buffer for formative feedback or meaningful revision. Stagger scaffolded milestones evenly across the term.
- When courses collect student feedback only after final exams, pacing issues affect an entire term unaddressed; run an anonymous two-question pulse survey at week five to catch confusing topics early.
- Stating vague late-work penalties without exact timestamps, grace buffers, and cap limits breeds uneven TA enforcement and end-of-term disputes. Publish crisp example calculations in the syllabus policy table.
- Keeping uniform weekly office hours during major assignment weeks overwhelms TAs right when struggling students need guidance most. Flex extra drop-in slots ahead of high-weight submission dates.
- Assigning scanned image-only PDFs or uncaptioned lecture videos blocks learners using screen readers or studying in quiet spaces; provide searchable text documents and accurate captions for every required reading and recording.
- Skipping a low-stakes week-one readiness check leaves instructors unaware of uneven prerequisite gaps until midterm scores drop. Add a brief diagnostic quiz paired with targeted refresher links.
- When assignment deadlines state only a date or bare midnight without a timezone, distributed students submit late by accident; specify both exact hour, timezone code, and the automated late-penalty formula.
- Introduce core concepts progressively in scaffolded layers rather than dumping full jargon and complex tooling simultaneously during week one. Front-loaded cognitive overload drives disproportionate early dropouts before learners build confidence.
- Sequence major course assignments so graded feedback from earlier milestones returns at least one week before the next dependent deliverable is due. Overlapping deadlines force students to repeat identical conceptual errors on higher-stakes submissions.
- Publishing assignment deadlines without an explicit timezone creates disputes in remote or hybrid cohorts when learners submit near midnight; state one canonical timezone on the syllabus and configure the LMS cutoff identically.
- Publish clear, consistent rules covering grace windows, late-day banks, and extension request timelines right inside the opening course syllabus. Unstated policies invite inequitable ad-hoc exceptions and endless deadline emails.
- Publish realistic weekly time-on-task estimates covering reading, lectures, and assignments directly beside each syllabus module. Unstated workload spikes trigger mid-term burnout and uneven submission quality.
- When a course syllabus omits implicit tool or math skills demanded in week one, prepared beginners fall behind immediately; audit the first assignment against listed prerequisites and add a brief readiness quiz.
- Listing formal course codes as prerequisites while omitting expected scripting, version-control, or hardware setup requirements causes widespread onboarding delays during the first lab week. Publish a concrete readiness checklist with a pre-course diagnostic check before enrollment closes.
- When required readings are uploaded as flat scanned images without OCR text or diagram descriptions, screen readers and mobile search fail completely; provide selectable text PDFs and concise alt text on figures.
- When rolling over course syllabi each term without verifying external URLs, dead links and sudden paywalls stall student prep right before lectures; test every reading link before term launch and host licensed library permalinks.
- Cramming every emerging subfield topic into a single semester forces rapid lecture pacing that leaves students without time for deliberate practice on core primitives. Prune survey breadth in favor of fewer high-leverage foundational concepts revisited with spaced problem sets.
- Assigning an open-ended term project due strictly on the final day without intermediate proposal, prototype, or peer-check milestones induces last-week panic and shallow submissions. Break capstones into dated graded checkpoints across the second half of the semester.
- Leaving assignment extension rules vague forces instructors to adjudicate dozens of ad-hoc deadline emails unevenly across cohorts. Publish transparent automatic grace-day tokens, late penalty curves, and emergency escalation paths directly inside the opening syllabus.

