---
id: knowledge-and-communication/writing-and-comms/exec-memos-and-one-pagers
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [exec-memo, one-pager, bluf, decision-making, leadership]
file_types: ["*.txt"]
---
# Domain Playbook: Exec Memos and One-Pagers
*Covers: Executive decision memos, narrative six-pagers/one-pagers, board updates, quarterly business reviews, and strategic asks.*

## Map
- **BLUF (Bottom Line Up Front)**: State the recommendation, exact ask (budget, headcount, approval, date), and impact within the first 5 lines.
- **Decision Frame & Stakes**: Define what changes if approved vs. rejected, who owns execution, and the deadline before the window closes.
- **Evidence & Unit Math**: Anchor claims in verified metrics (ARR, margin, CAC/LTV, churn, hours, cycle time) with baseline and timeframe.
- **Risks & Mitigations**: Surface the top 2-3 downside risks honestly with pre-committed trigger thresholds and kill/pivot criteria.
- **Appendix Separation**: Push raw tables, methodology, and deep history to an appendix so the core narrative reads cleanly end-to-end.

## Simulate
1. **30-Second Executive Skim Test**: Read only the title, top BLUF box, section headers, and bold numbers. Verify an exec can state the ask, cost, upside, and risk without reading body paragraphs.
2. **Zero-Context Forward Test**: Simulate the memo being forwarded to a CFO or board member who missed all prior Slack/meetings. Flag undefined acronyms, vague pronouns ("this initiative"), and missing baselines.
3. **"Says Who? Compared to What?" Ledger**: Audit every superlative or projection ("rapid growth", "major savings", "industry-leading"); require numerator, denominator, time window, and source.
4. **Length & Density Budget**: One-pagers must fit `<= 550` words (`~1 page` at readable layout); exec memos `<= 1,500` words before appendix. Flag bloated throat-clearing (`> 15%` of doc spent on backstory).
5. **Decision Ambiguity Check**: Test whether a reader can reply "Approved / Rejected / Option B" in one line; fail memos ending with "for discussion" when a decision is actually needed.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Mystery-Novel Structure | Recommendation appears on page 3 after history | Busy exec stops reading at paragraph 2 or interrupts meeting |
| Hidden Ask | Memo describes a problem with no requested action | Reader nods, nothing gets funded, team leaves confused |
| Vanity Numerator | "Saved 400 hours" with no baseline or cost | Finance rejects claim as unverified fluff |
| Risk-Free Pitch | Lists zero downsides or "mitigation: execute well" | Leadership assumes author is naive or hiding flaws |
| Wall of Text | 400-word paragraphs with zero subheads or bullets | Key tradeoff disappears; skimmers misread the ask |
| Moving Baseline | Compares Q3 actuals against cherry-picked Q1 peak | Erodes credibility under 20 seconds of Q&A |

## Edge Cases
- **Bad-News / Miss Memo**: Revenue or launch missed target; memo buries the miss in euphemisms instead of owning variance, root cause, and revised forecast.
- **Split-Decision Tie**: Stakeholders disagree; memo presents a "consensus" blur instead of clearly framing Option A vs. Option B tradeoffs for the tie-breaker.
- **Cross-Functional Resource Grab**: Memo assumes 2 engineers from Platform without verifying Platform's Q4 capacity or listing the dependency explicitly.
- **Confidentiality / Leak Radius**: Memo mixes board-sensitive M&A/comp numbers into a broadly shared doc instead of isolating sensitive numbers.

## Personas
- **Time-Starved CEO/VP (90 Seconds Between Meetings)**: Scans top 5 lines + bold numbers + risk table; decides whether to read further or delegate.
- **Skeptical CFO**: Immediately tests payback period, headcount fully-loaded cost, cannibalization, and sensitivity to a 30% miss.
- **Peer VP Protecting Roadmap**: Checks hidden dependencies on their team and whether their scope is being redefined silently.
- **Cold Board Observer**: Needs clear acronyms, industry benchmark context, and variance explanations vs. prior plan.

## Line-Level & Implementation Checks
- **BLUF Ask & Deadline in Top 5 Lines**: Verify lines `1–5` of the body explicitly state the requested decision (`Approve / Fund / Choose`), exact dollar/headcount ask, and decision deadline.
- **Word-Count & Backstory Budget**: Measure word count before `## Appendix` (`<= 550` words for one-pagers, `<= 1,500` words for exec memos) and flag backstory exceeding `15%` of total length.
- **Acronym & Pronoun Self-Containment**: Scan for undefined internal acronyms (first-use expansion required) and vague pronouns (`"this initiative"`, `"they"`) that fail a cold forward to a board member.
- **Metric Baseline & Window Pairing**: Check every quantified claim (`"saved 400 hours"`, `"+18% conversion"`) for an explicit baseline, denominator, time window, and source.
- **Risk & Kill-Trigger Specificity**: Confirm the Risks table pairs each top risk with a concrete numeric pivot/kill threshold rather than generic `"execute well"` platitudes.

## Verification Commands
- `python3 -c "import sys; txt=open('memo.md').read().split('## Appendix')[0]; print('Core words:', len(txt.split()))"` — verifies one-pager (`<= 550`) or exec-memo (`<= 1500`) length budget before appendix.
- `markdownlint *.md` — checks heading structure and table formatting.
- `rg -n "\b(TBD|TODO|for discussion|execute well|significantly)\b" *.md *.txt 2>/dev/null || true` — flags vague qualifiers, missing decisions, and unresolved placeholders.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Placing background narrative before the recommendation forces busy readers to scan pages before learning what approval is requested; open with a three-line executive ask stating the decision, cost, and deadline up front.
- Blending routine progress lists with critical unblock requests forces busy leaders to hunt for where their input is required. Isolate decisions needed at the top above optional status context.
- Presenting isolated percentages or dollar figures inside executive summaries without prior-period baselines, targets, or peer context leaves reviewers unable to judge whether results are strong or concerning. Pair every headline KPI with its target, historical delta, and brief directional interpretation.
- Writing lengthy chronological background before stating the decision request forces busy readers to hunt for the action item and leaves proposals stalled in committee. Lead with the recommendation, owner, deadline, and decision required in the opening paragraph before supporting analysis.
- Packing cross-department memos with undefined internal codenames and acronyms breaks comprehension outside the authoring team. Spell out terms on first use and replace jargon with plain impact phrasing.
- Describing an initiative's scope without listing explicit non-goals lets neighboring teams fear unwanted overlap or runaway budgets. Add a brief three-bullet out-of-scope block inside every proposal memo.
- When leadership memos pitch a single path with no compared alternatives, reviewers feel pressured and stall to invent options live; list two realistic alternatives with concise pros, cons, and why one is recommended.
- Pitching a favored option while listing only its benefits and omitting engineering or operational costs makes executive leaders question thoroughness; show side-by-side upside, cost, and risk for each option including doing nothing.
- Summarize the top two realistic failure risks alongside concrete mitigations directly on page one of executive memos. Hiding known downsides in appendices triggers distrust when directors discover them late.
- Circulating a sharp problem analysis with zero named owner, approval option, or target date generates thoughtful comments yet zero actual execution. Close every one-pager with a concise decision box listing owner, chosen option, and next checkpoint date.
