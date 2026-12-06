---
id: knowledge-and-communication/education-and-academia/course-syllabi-and-curricula
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [syllabus, curriculum, instructional-design, learning-outcomes, pacing]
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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
