---
id: knowledge-and-communication/education-and-academia/assessments-and-grading-rubrics
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [assessments, rubrics, grading, psychometrics, academic-integrity]
---
# Domain Playbook: Assessments and Grading Rubrics
*Covers: Exams, problem sets, open-ended project rubrics, calibration guides, and grading fairness/reliability audits.*

## Map
- **Construct Validity & Alignment**: Map every exam question or rubric criterion back to a target Learning Outcome; remove "gotcha" trivia unrelated to course mastery.
- **Criterion-Referenced Observable Levels**: Verify rubric levels (`Exemplary / Proficient / Developing / Inadequate`) use concrete observable indicators instead of subjective adjectives ("good", "clear", "thorough").
- **Point Allocation & Math Integrity**: Check sub-scores sum cleanly to `100%`, partial-credit rules are deterministic, and high-weight criteria match learning priority.
- **Time-to-Complete & Grader Throughput**: Estimate student solve time under exam pressure and TA/instructor grading hours per submission.
- **Integrity & Accommodation Resilience**: Verify extra-time accommodations (`1.5x / 2x`), assistive tech compatibility, and resistance to trivial copy-paste/LLM bypass where closed assessment is intended.

## Simulate
1. **Exam Timing Ratio (3x Rule)**: Time an expert (instructor/TA) solving the entire exam cold without notes. Enforce `Student_Exam_Window >= 3.0 * Expert_Solve_Time` (e.g., 20-min expert solve for a 60-min exam). Flag exams where `Ratio < 2.5`.
2. **Grader Throughput Math**: Compute `Total_Grading_Hours = Num_Students * Minutes_Per_Submission / 60`. For `120 students` at `12 min` each = `24 hours`; if grading window is 48 hours with 1 TA, flag overload and require structured rubric shortcuts or auto-graded subcomponents.
3. **Inter-Rater Drift Stress Test**: Take 3 sample submissions (weak, borderline, strong) and score them strictly using only the written rubric text without author intent. Flag criteria where two raters can reasonably diverge by `> 15%` of criterion weight.
4. **Minimum Passing Threshold Check**: Simulate a student who passes all formatting/effort criteria ("included 5 references", "neat layout") while failing core conceptual accuracy. Verify the rubric prevents passing (`>= 60%` or `C`) on mechanics alone (`Concept_Weight >= 65%` or minimum-gate rule).
5. **Question Discrimination & Ambiguity Scan**: Check multiple-choice stems for negative double-negatives ("Which is NOT unassociated..."), longest-option giveaway bias, and clues leaked by later questions.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Adjective-Only Rubric | Levels read "Great / Good / Fair / Poor" | Grading becomes arbitrary; endless regrade disputes |
| Mechanics-Over-Mastery Weight | 40% points for formatting, citations, length | Empty fluff earns a B while flawed reasoning goes unflagged |
| Expert-Speed Exam | Instructor solved in 35 min for 50-min period | Half the class runs out of time; measures speed not mastery |
| Double-Jeopardy Error | Part (b) depends numerically on Part (a) without carry-forward | One arithmetic slip zeros out 30% of the exam |
| Unweighted Sum Mismatch | Rubric rows sum to 95 or 105 points | Spreadsheet hacks and inconsistent final grades |
| Trivial Recall / AI-Vulnerable Prompt | Unproctored essay asks for generic summary | Rewards fluent regurgitation over genuine synthesis |

## Edge Cases
- **2x Extended-Time Collision**: Back-to-back scheduled class blocks prevent extended-time students from completing a 90-minute exam unless alternate seating/window is pre-planned.
- **Alternative Correct Method**: Student solves problem with valid non-standard technique (e.g., matrix form vs. loop) and gets zero because key specifies only one path.
- **Color/Visual-Only Exam Diagrams**: Red-green line charts or uncaptioned images break screen-reader and colorblind accessibility.
- **Boundary Grade Cliff**: `89.4%` vs `89.5%` triggers dozens of grade-grubbing emails when rounding rules aren't explicitly stated upfront.
- **Zero-Submission vs. Honest Effort Collapse**: Rubric assigns `50%` minimum floor or `0` inconsistently across partial attempts.

## Personas
- **Literal High-Anxiety Student**: Reads every word of the prompt as a hard contract and loses 15 minutes over an ambiguous phrasing.
- **Speed-Graders (Overloaded TA Team)**: Grades 80 papers Sunday night; relies exclusively on concise checkable anchors, not prose notes.
- **Accommodations / Accessibility Specialist**: Checks contrast, alt-text, timing multipliers, and clear non-idiomatic phrasing.
- **Grade-Appeal Litigator**: Compares their graded sheet word-for-word against a friend's to exploit vague partial-credit gaps.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
