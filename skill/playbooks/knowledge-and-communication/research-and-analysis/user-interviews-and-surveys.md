---
id: knowledge-and-communication/research-and-analysis/user-interviews-and-surveys
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [user-research, interviews, surveys, sampling-bias, discovery]
file_types: ["*.json", "*.yaml"]
---
# Domain Playbook: User Interviews and Surveys
*Covers: Customer discovery scripts, usability test guides, quantitative survey instruments, screener criteria, and synthesis plans.*

## Map
- **Decision Linkage First**: Map every interview/survey question to a concrete product or strategy decision (`If we learn X, we change Y`); prune "nice-to-know" curiosity questions.
- **Past Behavior Over Hypotheticals**: Verify scripts anchor on recent concrete episodes ("Walk me through the last time you...") instead of future predictions ("Would you pay $20 for...").
- **Screener & Sampling Frame**: Check recruitment channels, non-response bias, power-user vs. churned-user balance, and bot/incentive-farmer filters.
- **Instrument Neutrality & Order**: Audit question wording for leading frames, double-barreled items, asymmetric Likert scales, and priming order effects.
- **Duration & Cognitive Load Budget**: Match script/survey length to realistic respondent attention and promised time.

## Simulate
1. **Survey Drop-Off & Completion Time Math**:
   - Count items (`MCQ ~8-12s`, `Likert matrix row ~6s`, `open text ~45-60s`). Keep cold surveys `<= 5 minutes` (`<= 15-20` closed items + `<= 2` short open texts); flag `15-minute` surveys promising a `$5` raffle as severe selection-bias magnets.
2. **Sample Size & Margin-of-Error Check**:
   - Approximate 95% confidence margin: `MOE ≈ 0.98 / sqrt(n)`. At `n = 30`, `MOE = ±18%` (directional only, cannot slice into 4 segments of `n = 7`); to compare two cohorts reliably within `±7%`, require `n >= 200` per cohort.
3. **Hostile "Mom Test" Script Audit**: Walk every interview prompt as a polite customer trying to please the founder. Flag any prompt containing the product pitch before discovery, "Do you think X is useful?", or "How much would you pay?" without actual budget/workflow history.
4. **Bot & Speeder Hygiene Check**: For incentivized online surveys, verify attention checks, contradictory-pair checks, minimum completion time floor (`< 35%` median duration = auto-flag), and unique open-text screening.
5. **Interview Timing Walkthrough**: Simulate a 30-minute interview (`5 min` rapport/context + `20 min` 3-4 core behavioral probes + `5 min` wrap-up). Flag scripts containing 22 numbered questions (physically impossible without rushing).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Pitch-Disguised Discovery | Interviewer demos mockup in min 2, asks "like it?" | Polite false positives ("looks cool!") yield zero real demand |
| Hypothetical Willingness-to-Pay | "Would you buy this for $29/mo?" | Stated intent overestimates real conversion by 3x-10x |
| Double-Barreled Survey Item | "How satisfied are you with speed and pricing?" | Uninterpretable data; fast+expensive respondents forced to guess |
| Survivor-Only Sampling | Surveys only active loyal newsletter subscribers | Misses exact reasons churned/non-converting users bounced |
| Overstuffed 25-Min Survey | 48 required questions + 8 essays | Abandonment spikes > 60%; late-question straight-lining |
| Leading / Loaded Framing | "How frustrated do you feel by slow manual CSVs?" | Manufactures pain confirmation bias |

## Edge Cases
- **Enterprise B2B Buyer vs. End-User Split**: Surveying daily operators about price or executives about daily workflow friction produces invalid data for both decisions.
- **Cultural Acquiescence Bias**: Certain respondent cohorts over-select top-box agreement (`5/5`); needs behavioral frequency anchors ("how many times in the past 7 days") instead of pure agreement scales.
- **Unbalanced / Overlapping Buckets**: Age or revenue ranges (`$10k-$50k`, `$50k-$100k`) overlap at boundaries or omit `<$10k` / `Prefer not to say`.
- **Small-N Qualitative Over-Quantification**: Presenting `3 of 5 interviewees (60%)` in an exec deck as if it were a statistically representative market survey.

## Personas
- **Polite People-Pleaser**: Says "yeah I'd totally use that!" to end the call nicely while having zero intention to switch.
- **Incentive Speed-Clicker**: Blasts through a paid survey in 45 seconds selecting column 3 on every matrix.
- **Skeptical Data Scientist**: Immediately challenges subgroup cuts (`n = 11`), missing non-response bias, and leading wording.
- **Time-Crunched Moderator**: Has 25 real minutes after 5 minutes of Zoom audio trouble; needs marked must-ask vs. optional questions.

## Line-Level & Implementation Checks
- **Double-Barreled & Leading Question Scan**: Inspect every interview/survey item for conjunctions joining two concepts (`"fast and affordable"`) or loaded framing (`"How frustrated are you by..."`).
- **Mutually Exclusive & Exhaustive Buckets**: Check numeric/demographic ranges in `*.json` / `*.yaml` / `*.md` survey specs (`10–50`, `50–100` overlaps!) and verify every required single-select includes `None / N/A / Prefer not to say`.
- **Decision-Linkage Mapping**: Confirm every question in the guide maps to a `Decision / Action if X vs. Y` tag; flag orphan curiosity questions.
- **Time-Budget & Item-Count Reconciliation**: Count closed items (`~10s`), matrix rows (`~6s`), and open-ended items (`~45s`) to verify total estimated completion time matches the stated survey/interview duration (`<= 5 min` cold survey, `<= 10` core probes in `30 min` interview).
- **Hypothetical WTP & Pitch-Leak Flag**: Scan interview scripts for future-tense hypotheticals (`"Would you use/pay..."`) or product pitch demos placed before behavioral discovery questions.

## Verification Commands
- `python3 -c "import json, glob; [json.load(open(f)) for f in glob.glob('*.json')]"` — validates survey schema JSON syntax.
- `yq '.' *.yaml > /dev/null` — validates YAML interview/survey configs.
- `rg -n "would you (pay|use|buy)|how frustrated|and (pricing|support|quality)" *.md *.json *.yaml 2>/dev/null || true` — flags hypothetical willingness-to-pay prompts, leading wording, and double-barreled items.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **User Interview Asking Hypothetical Would-You-Pay Questions**: When discovery interviews ask users whether they would buy or use a future feature, politeness bias produces false positives; anchor questions to recent past behavior, workarounds, and money already spent.
- **Survey Instrument Using Leading Question Framing**: When survey questions embed positive assumptions or double-barreled clauses, respondents acquiesce and skew demand estimates; neutralize wording and separate each question to a single construct.
- **Survey Response Bot Detection False Positive**: Combine timing analysis with honeypot verification before filtering survey responses to avoid flagging fast human respondents as bots.
- **Hypothetical Future Questions in User Interviews**: Asking interview participants hypothetical future-intent questions elicits polite false positives rather than reliable demand signal. Anchor questions in past concrete behavior, existing workarounds, and actual budget spent.
- **Qualitative Interview N-of-5 Quantitative Extrapolation**: Extrapolating quantitative product conversion estimates from small qualitative interview sample sizes leads to false projections. Use qualitative interviews solely for problem discovery and validate with quantitative surveys.
- **User Survey Leading Question Bias Flaw**: Framing survey questions with implicit positive or negative bias skews user feedback metrics. Formulate neutral non-leading survey questions with balanced response choices.
- Ask explicit verbal or written permission before starting audio or video recording on every user research interview and state how recordings will be stored and deleted. Unannounced capture breaches trust and privacy norms.
- Recruit interview participants across distinct usage tiers, roles, and churned users rather than interviewing only friendly power users. Homogeneous samples create blind spots around onboarding barriers and underserved segments.
- Reporting bold percentages from tiny survey samples masks massive margins of error and fools teams into treating noise as signal. Always display raw counts alongside percentages when sample size is small.
- Treating a five-percent survey response rate as representative of your whole user base overlooks silent power users or churned cohorts who ignore emails; compare respondent tenure and plan mix against overall population distributions.
- Asking respondents to rate two separate claims inside a single survey question forces ambiguous compromises and destroys analytical validity. Split every compound question into independent single-concept items before launching distribution.
- Frame interview and survey questions around past concrete behavior rather than hypothetical future intent or value-laden phrasing. Asking whether users would buy a feature invites polite positivity bias that fails to predict actual adoption.
- Asking value-loaded prompts such as how much did you love this feature nudges respondents toward affirmative answers and hides friction; phrase questions neutrally around specific past behaviors and keep satisfaction scales balanced.
- Framing interview questions around hypothetical enthusiasm or desired answers triggers acquiescence bias and produces falsely optimistic validation data. Ask neutral open-ended questions anchored strictly in recent past behaviors rather than speculative future intent.
- Make long-form open-text feedback fields optional inside short post-task surveys while keeping core structured questions concise. Forced essays drive mid-survey abandonment and noisy gibberish answers.
- Make numerical survey brackets mutually exclusive and collectively exhaustive (such as 1-10, 11-50, 51+) with no overlapping endpoints or gaps. Shared boundary numbers like 10-20 and 20-30 split identical respondents randomly across buckets.
- Distributing customer satisfaction surveys strictly inside the active app interface completely excludes churned and stalled users, producing artificially glowing net promoter scores. Sample recently churned and inactive cohorts separately via external outreach to uncover true attrition drivers.
- Extrapolating product demand strictly from voluntary email survey replies ignores dissatisfied silent cohorts who never respond. Compare respondent demographics against the full invited base before generalizing.
- Leading customer questionnaires with personal income or heavy negative probes drives immediate close-tab exits. Start with brief easy factual items and save sensitive demographics for the optional end.
- Asking interviewees whether they would buy a future feature rewards politeness and yields unreliable demand signals. Anchor questions in recent past actions, workarounds, and money already spent.
- Asking interviewees whether they would buy or use a proposed feature invites polite false positives instead of real demand signals; ask strictly about recent concrete past actions, time spent, and existing paid workarounds.
- Asking interviewees whether they would buy or use a hypothetical concept produces polite false-positive promises that vanish at launch. Anchor interview questions strictly in recent concrete past behaviors, current workarounds, and existing spend.
- Opening customer discovery calls with feature pitches anchors responses on surface UI critique rather than actual pain severity and existing habits. Explore lived workflows first before revealing concepts.
- Interviewing five colleagues or existing brand fans inside one city misses accessibility, mobile-only, and novice workflow hurdles faced by broader cohorts. Recruit across diverse experience tiers, device classes, and churned users until recurring patterns saturate across segments.
- Asking participants to rate two independent attributes in a single question corrupts response validity because respondents may agree with only one half. Split every compound prompt into separate single-concept items.
- Packing long grids of repetitive matrix ratings into customer surveys triggers early exits and careless identical middle-column clicks. Trim optional items to stay comfortably under five minutes.

- Order survey items from general to specific, remove double-barreled phrasing, and use balanced mutually exclusive response scales validated with a pilot pretest; earlier specific prompts prime later attitudes and skew results even with random sampling.
