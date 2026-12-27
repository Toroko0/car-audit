---
id: knowledge-and-communication/learning-and-habits/self-taught-skill-roadmaps
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [self-taught, skill-acquisition, roadmaps, deliberate-practice, projects]
file_types: []
---
# Domain Playbook: Self-Taught Skill Roadmaps
*Covers: Independent learning tracks for coding, design, data, trades, or creative skills without formal enrollment.*

## Map
- **Concrete Terminal Output**: Anchor the roadmap to 2-3 verifiable public artifacts (deployed tool, portfolio piece, working build) rather than "finish Course X."
- **Skill Decomposition & Bottleneck Order**: Break the target skill into sub-skills (`fundamentals -> core loop -> integration -> edge cases`) and prune nice-to-have tangents.
- **Just-in-Time Theory vs. Build Cadence**: Pair each short concept block directly with a closed-book micro-exercise or project increment inside 48 hours.
- **External Feedback & Reality Check**: Embed code reviews, critique groups, benchmarks, or real-user tests so self-taught blind spots surface early.
- **Scope & Horizon Realism**: Match weekly hour commitments and milestone dates against real job/life constraints over `8-24 week` horizons.

## Simulate
1. **Tutorial-to-Original Ratio**: Sum hours spent following guided tutorials vs. building unguided from blank slate (`No_Scaffold_h / Total_h`). Require `>= 50%` unguided build/practice by Month 2 (`>= 70%` in capstone phase).
2. **Hour & Horizon Calibration**: Compare planned milestones against realistic novice throughput (`e.g., 10h/week * 12 weeks = 120h total`). Flag roadmaps promising senior-level breadth (`5+` frameworks/tools) in `< 150 hours`.
3. **2-Week Motivation & Friction Drop Test**: Simulate Week 3 when initial novelty fades and the learner hits their first hard bug without a TA. Verify the plan includes a troubleshooting loop (rubber-duck checklist, community office hours, smaller fallback milestone).
4. **Portfolio Signal Verification**: Test each planned capstone against a cold hiring manager or peer: does it prove independent problem-solving (tests, README, tradeoffs, non-trivial edge cases) rather than a cloned tutorial to-do app?
5. **Sequential vs. Parallel Blocker Check**: Flag plans stacking `> 2` unfamiliar tools simultaneously (e.g., new language + new cloud + new frontend framework in Week 1).

## Line-Level & Implementation Checks
- **Tutorial-to-Original Ratio**: Verify `No_Scaffold_h / Total_h >= 0.50` by Month 2 (`>= 0.70` in capstone phase) so guided courses do not crowd out blank-slate builds.
- **Hour & Tool-Stack Realism**: Check total roadmap hours against weekly capacity (`e.g., 8-10h/wk * 12 wks = 96-120h`) and flag plans stacking `> 2` unfamiliar tools in Week 1.
- **Terminal Artifact Definition**: Confirm every phase ends in a verifiable public artifact (repo with tests, README, tradeoffs doc, deployed demo) rather than "finish Course X."
- **48-Hour Theory-to-Build Coupling**: Check that every concept block pairs with a closed-book micro-exercise or project increment within 48 hours.
- **Resource Freshness & Link Validity**: Verify cited tutorials/docs match current runtime/framework versions and have zero dead URLs or deprecated CLI commands.
- **No-AI Diagnostic Checkpoint**: Confirm periodic `30-min` blank-editor / no-copilot checkpoints to verify independent problem-solving.

## Verification Commands
```bash
# 1. Verify roadmap CSV hours and unguided build ratio (>= 50%)
python3 -c "import csv; rows=list(csv.DictReader(open('roadmap.csv'))); tot=sum(float(r['hours']) for r in rows); build=sum(float(r['hours']) for r in rows if r['type']=='unguided-build'); print(f'Total={tot}h, Unguided={build/tot:.1%}'); assert build/tot>=0.50"

# 2. Scan roadmap Markdown for TBD milestones or placeholder links
rg -n -i "TBD 2>/dev/null |TODO|FIXME|example\.com" roadmap.md *.md || true

# 3. Check external resource URLs in roadmap.md for link rot (HTTP >= 400)
python3 -c "import re,urllib.request; urls=re.findall(r'https?://[^\s\)\>]+',open('roadmap.md').read()); [print(u, urllib.request.urlopen(urllib.request.Request(u,method='HEAD'),timeout=5).status) for u in urls]"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Tutorial Hell Loop | Completes 6 courses back-to-back, can't start blank file | High perceived familiarity, zero independent execution ability |
| Kitchen-Sink Curriculum | Roadmap lists 18 technologies to learn before applying | Learner quits at item 5 from overwhelm and zero wins |
| Zero External Feedback | Learns silently in isolation for 6 months | Fossilizes bad habits and anti-patterns early |
| Cloned Capstone Trap | Final portfolio is verbatim instructor project | Reviewers/employers immediately discount originality |
| Missing Micro-Milestones | Single vague goal: "Build full SaaS by Month 3" | No weekly dopamine or diagnostic feedback; stalls in Week 2 |
| Premature Optimization | Spends 3 weeks configuring IDE/dotfiles before basics | Confuses setup rituals with deliberate skill practice |

## Edge Cases
- **Career-Switcher Time Squeeze**: Learner has only `6-8h/week` around a full-time job; needs `16-24 week` realistic pacing rather than a full-time `40h/week` bootcamp schedule compressed unchanged.
- **AI Copilots Masking Skill Gaps**: Learner accepts generated code/solutions verbatim without debugging or explaining them; collapses in live interviews or blank-editor tests.
- **Resource Link Rot / Deprecated Stack**: Roadmap cites outdated 2020 tutorials whose commands fail on current runtimes, eating 50% of study time in version debugging.
- **Lack of Prerequisite Math/Foundations**: Roadmap jumps into advanced specialization before testing basic mental models (`loops/state`, `fractions/ratios`, `perspective/value`).

## Personas
- **Tutorial Collector**: Owns 12 unfinished courses; needs hard cap (`max 1 core resource`) and immediate build-from-scratch gates.
- **Ambitious Career Switcher**: Works 45h/week; needs brutal prioritization of the 20% core skills that unlock 80% of entry capability.
- **Isolated Solo Learner**: Has zero peers; needs structured critique channels and objective rubric self-checks.
- **AI-Overreliant Novice**: Mistakenly treats prompt-copying as mastery; needs regular "no-AI 30-min blank-canvas" diagnostic checkpoints.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Self-Taught Technical Skill Passive Tutorial Hell**: Following guided video tutorials sequentially without building unguided projects stalls practical skill development. Enforce a 1:1 ratio between video tutorial consumption and unguided project building.
- Repeating solo drills without external critique freezes learners at intermediate plateaus with reinforced bad habits; pair deliberate practice with periodic code reviews, recorded self-audits, or mentor feedback checks.
- Planning overly long daily study blocks drives sharp retention drop-off and rapid burnout once cognitive fatigue sets in after roughly ninety minutes. Cap deep-practice blocks to sustainable intervals separated by active recall breaks.
- Following a generic self-taught syllabus drafted for another country leaves learners fluent in core mechanics yet blind to local accessibility, privacy, or licensing requirements. Audit applicable regional standards early and add one local compliance checkpoint to each capstone milestone.
- Starting an intermediate self-taught track without a brief prerequisite self-test defaults learners into slow, demoralizing backtracking mid-module. Run a timed baseline exercise before committing to the main syllabus and patch missing fundamentals first.
- Practicing entirely in private sandboxes hides documentation, edge-case handling, and polish gaps that real audiences catch instantly. Ship one small public demo or write-up at each learning stage.
- Share finished mini-projects publicly or with one experienced peer reviewer at the end of each learning block. Studying entirely in isolation lets subtle anti-patterns calcify unchallenged for months.
