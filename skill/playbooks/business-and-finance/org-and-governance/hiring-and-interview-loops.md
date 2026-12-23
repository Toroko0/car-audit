---
id: business-and-finance/org-and-governance/hiring-and-interview-loops
pillar: business-and-finance
subdomain: org-and-governance
tags: [hiring, interviewing, scorecards, calibration, recruiting]
file_types: ["*.xlsx", "*jd*", "*scorecard*", "*rubric*", "*interview*", "*hiring*"]
---
# Domain Playbook: Hiring & Interview Loops

*Covers: Job descriptions, role scorecards, structured interview loops, work-sample tests, and offer approval plans.*

## Map
1. **Outcome Scorecard**: Define what the hire must achieve at `90 days` and `12 months` before writing interview questions — avoid generic wishlist JDs.
2. **Signal-to-Stage Mapping**: Assign each competency (system design, debugging, stakeholder pushback, domain craft) to exactly one dedicated interviewer so 4 stages don't repeat the same trivia.
3. **Structured Rubric & Bar**: Anchor `1-4` rating anchors with concrete observed evidence examples ("strong hire" vs. "no hire" criteria), banning gut-feel "culture fit."
4. **Candidate Experience & SLA**: Map pipeline step timing (`<= 48h` feedback submission, total process `<= 2-3 weeks`), work-sample time caps (`<= 3-4h` or paid), and comp band transparency.

## Simulate
1. **Funnel Throughput & Interviewer Load Math**: Calculate recruiting capacity from historical pass-through rates:
   - Example: `100` applicants -> `15` screens (`15%`) -> `6` technical/work-sample (`40%`) -> `3` onsite loops (`50%`, `4` interviewers each = `12` interviewer hours) -> `1.3` offers -> `1` hire (`75%` accept).
   - Flag if hiring `5` engineers in `8 weeks` requires `150+` engineering interview hours without blocking roadmap capacity (`> 10%` team bandwidth!).
2. **Work-Sample Realism Check**: Walk the take-home or live exercise; does it mirror actual Day-30 job work, or test irrelevant whiteboard puzzles while ignoring code review, debugging, or cross-team tradeoffs?
3. **Interviewer Calibration Test**: Have two interviewers independently score one mock transcript against the rubric; if scores diverge by `>= 2` points, rubric anchors are too vague.
4. **Offer-Drop Risk Check**: Verify approved comp band, start date, relocation/visa lead time, and reference checks happen *before* final verbal excitement fades.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Unicorn" Kitchen-Sink JD | Requires 12 unrelated senior tools at junior pay | Qualified candidates self-select out; req stays open 6 months |
| 5 Identical "Get to Know You" Chats | Every interviewer asks resume walkthroughs | Wastes 5 hours; misses actual execution/debugging red flags |
| Unpaid 15-Hour Take-Home | Massive build-from-scratch project for early stage | Senior employed candidates drop out; selection bias to desperate |
| Pre-Debrief Anchoring | Manager Slack-shares "I loved them!" before scores | Groupthink overrides specific technical concerns in debrief |
| Uncalibrated "Culture Fit" Veto | Rejection based on "vibe" without behavioral evidence | Introduces bias and blocks diverse, high-performing thinkers |
| Comp Band Surprise at Offer | Salary expectations asked only after 4 interview rounds | 30% over budget at finish line; weeks of loop time wasted |

## Edge Cases
- **Internal Referral Fast-Track Skip**: Allowing founder/exec referrals to bypass structured work-sample stages creates costly mis-hires that are politically hard to manage out.
- **First-Hire-in-Function Trap**: Hiring a company's very first Head of Sales or Staff Security Engineer with zero internal domain experts to evaluate them requires bringing in an external calibrated advisor on the loop.
- **Slow Feedback Ghosting**: Taking `8` days after final round to decide loses top candidates who already hold competing offers expiring Friday.
- **Hidden Visa / Remote Tax Constraints**: Offering remote roles across unapproved states/countries triggers late EOR/legal blocks after offer acceptance.

## Personas
- **Time-Starved Senior Candidate**: Drops out immediately if asked for an unpaid 12-hour weekend project or 7 disorganized rounds.
- **Vague Hiring Manager**: Changes role priorities mid-search ("actually we need ML infra, not backend") after 20 screens.
- **Anchoring Executive**: Posts "must-hire!" in debrief channel before junior interviewers submit written scorecards.
- **Recruiting Ops Partner**: Tracks stage conversion bottlenecks, interviewer SLA breaches, and comp band alignment.

## Line-Level & Implementation Checks
- **90-Day / 12-Month Outcome Anchors**: Verify the role scorecard defines measurable `90-day` and `12-month` outcomes before listing tool/year requirements.
- **Competency-to-Stage 1:1 Mapping**: Check the interview loop matrix to confirm each competency is assigned to a dedicated stage/interviewer with zero uncoordinated duplicate resume-walkthroughs.
- **1–4 Rubric Behavioral Anchors**: Audit every scorecard rubric cell for concrete observed evidence examples at levels `1` through `4`; reject subjective "culture fit" or "vibe" criteria.
- **Work-Sample Time Cap & Realism**: Verify take-home or live work samples state an explicit `<= 3–4h` cap (or paid compensation) and mirror real Day-30 job artifacts.
- **Loop SLA & Debrief Anti-Anchoring**: Confirm written feedback SLA (`<= 48h`), total pipeline target (`<= 2–3 weeks`), and independent scorecard submission prior to debrief discussion.
- **Pre-Loop Comp Band & Geo Eligibility**: Verify approved salary/equity band and permitted states/countries/visa rules are locked in the req before first candidate screen.

## Verification Commands
```bash
# Check JDs, scorecards, and rubrics for subjective "culture fit" or unfinished placeholders
rg -ni "TBD|TODO|culture fit|ninja|rockstar|placeholder" *jd* *scorecard* *rubric* *interview* *hiring* *.md 2>/dev/null || true

# Validate interview rubric CSVs for missing rating_1..rating_4 anchors or stage_owner
python3 -c "import glob, csv; [print(f, i) for f in glob.glob('*scorecard*.csv') + glob.glob('*rubric*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not all(r.get(k) for k in ('competency', 'stage', 'rating_1', 'rating_4'))]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Hiring Loop Lacking Structured Debrief Calibration**: When interviewers submit free-form impressions after seeing peers' verdicts, anchoring bias and halo effects distort hiring bars; require independent written scorecards before debrief discussion.
- **Hiring Loops Allowing Interviewers to Read Peer Feedback Early**: Letting interviewers view prior panelists' scores and comments before submitting their own written evaluation induces strong anchoring bias and turns debriefs into groupthink. Enforce blind score submission inside the applicant tracking system before unlocking panel visibility.
- **Uncalibrated Interview Rubric Drives Panel Scoring Drift**: Running structured interview loops without periodic shadow calibration and anchored rubric examples lets interviewers diverge on hiring bars and base decisions on gut feel. Enforce written evidence tied to rubric levels before debriefs and run quarterly cross-panel calibration reviews.
- **Interview Whiteboard Anxiety Bias**: Forcing candidates to write synthetic algorithms on a whiteboard in 45 minutes inherently tests for stress tolerance and memorization, discarding highly capable, methodical engineers. Fix: Replace high-pressure whiteboard hazing with compensated take-home assignments or collaborative pair-programming on real codebase issues.
- **Group Interview Debriefs Without Independent Scorecards**: Holding hiring debriefs before interviewers submit independent written scorecards allows senior voices to anchor the room and mask signal. Require blind written feedback against a standardized rubric before group discussion.
- **Unbounded Take-Home Assignments Filtering Senior Talent**: Assigning multi-day unpaid take-home projects in interview loops disproportionately eliminates experienced candidates with caregiving or full-time work obligations. Cap take-home tasks at 2 to 3 hours or offer a live pairing alternative.
- **Salary Compression Retention Loss**: Hiring new employees at elevated market rates without proportionally adjusting the salaries of tenured, high-performing employees causes severe salary compression and mass attrition. Fix: Conduct mandatory bi-annual market rate adjustments to ensure internal compensation equity across all tenure levels.
- **Title Inflation Promotion Trap**: Handing out arbitrary executive titles ('VP' or 'Director') to junior staff in lieu of cash bonuses makes them unemployable externally and breaks the internal reporting structure. Fix: Strictly peg title bands to standardized industry responsibility matrices (e.g., Radford) and use pure cash/equity for spot bonuses.
- Adding extra ad-hoc executive chats after completing the formal interview panel stalls offers for weeks and loses top candidates to faster competitors. Cap the interview stages upfront and enforce a forty-eight-hour post-loop debrief decision SLA.
- Letting interviewers see peer feedback before submitting their own scorecard causes early senior opinions to anchor the loop; lock scorecard visibility until every interviewer submits an independent rating and written evidence.
- Allowing unstructured debrief chats to override independent written rubric ratings lets persuasive opinions overshadow concrete evidence. Open debriefs by reviewing submitted scores and focusing strictly on recorded gaps.
- Adding newly hired engineers directly to live interview panels without shadowing and reverse-shadowing calibrated peers causes wide scoring variance that rejects strong candidates or approves poor fits. Require shadow sign-off against standard rubrics before solo interviewing.
- Relying strictly on abstract trivia or conversational interviews fails to predict how candidates actually decompose ambiguous day-to-day problems inside realistic constraints. Include one short, paid or time-boxed practical work-sample exercise reflecting real role artifacts.
- Issuing high-pressure one-day offer expirations breeds distrust and drives top candidates with competing schedules to decline immediately. Provide reasonable multi-day decision windows with open Q&A access.
- Allowing interviewers to read peer notes before locking their own rubric rating creates anchoring bias and suppresses dissenting signals. Require independent written scorecard submission prior to debrief discussion.
- Allowing interviewers to view peer feedback before submitting their own scorecard anchors subsequent evaluations toward the first reviewer's opinion and conceals dissenting signal. Enforce blind scorecard submission in the applicant tracking system before unlocking panel debrief visibility.
- Treating final-stage reference calls as perfunctory formality checkboxes misses valuable signal about how candidates handle disagreement, feedback, and ambiguous ownership under real pressure. Ask concrete behavioral questions tied to specific projects and validate onboarding support strategies directly with past managers.
- Share exact interview stage counts, expected turnaround dates, and prompt status updates with candidates after every loop step. Long radio silence drives top finalists to accept competing offers from faster teams.
- When extra interview rounds lack unique evaluation criteria, candidates repeat the same stories and withdraw to accept faster offers; assign one non-overlapping competency rubric per stage and cap total loop length.
- Evaluate each core competency such as system design, communication, and collaboration on separate rubric rows rather than collapsing everything into one vague hire-or-no-hire number. Single aggregate scores hide specific red flags during debriefs.
- Sending open-ended take-home projects that take weekends to finish skews applicant pipelines toward people with spare time rather than strong judgment. Time-box exercises tightly or offer paid work trials.
- Align technical and practical interview prompts closely to representative daily tasks such as debugging, code review, or scoping rather than obscure memorization puzzles. Uncorrelated trivia screens filter out strong practitioners while favoring test-prep candidates.
- When take-home assessments require entire weekends to finish well, experienced candidates decline and drop out early; timebox assignments strictly under three hours or offer a paid live pairing alternative.
- Letting interviewers improvise questions without a predefined rubric biases scores toward personal similarity and first-impression rapport over role competence. Standardize behavioral questions and require written independent rubric scores before debrief discussions begin.
- Dispatching interviewers onto a new role loop without agreeing on concrete leveling signals causes inconsistent pass-fail bars and slow debriefs; run one brief kickoff calibration defining must-have signals and out-of-scope trivia per question.
- Running multi-stage interviews without assigning distinct rubric competencies to each panelist wastes candidate time on repetitive background recaps. Map one unique signal focus to every interviewer slot.
- Require structured interview scorecards with defined rubric anchors and submit written feedback independently before debrief discussions. Unstructured panels anchor on the loudest interviewer and drift toward vague culture-fit judgments rather than role-relevant competencies.

- Require identical vetted questions, independent written behavioral evidence notes, and calibrated competency rubrics across all candidates for a role; unstructured interviews amplify confirmation bias and yield inconsistent hiring decisions.
