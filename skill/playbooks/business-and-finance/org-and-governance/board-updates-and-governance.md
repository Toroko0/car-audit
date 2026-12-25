---
id: business-and-finance/org-and-governance/board-updates-and-governance
pillar: business-and-finance
subdomain: org-and-governance
tags: [board-updates, governance, investor-relations, reporting, fiduciary]
file_types: ["*.pptx", "*.xlsx", "*board*", "*investor*", "*consent*"]
---
# Domain Playbook: Board Updates & Governance

*Covers: Quarterly board decks, monthly investor updates, board consent resolutions, and fiduciary governance reviews.*

## Map
1. **Pre-Read & Meeting Split**: Separate data/KPI reporting (sent `>= 48-72h` ahead as pre-read) from live meeting time (reserved for `2-3` strategic debates, risks, and decisions).
2. **Core Financial & Operational Truth**: Display Cash, Net Burn, Runway Months, Net New ARR, GRR/NRR, and Plan-vs-Actual variance on Slide 1-2 — never buried on Slide 34.
3. **Red / Amber / Green Candor**: Flag missed targets, executive churn, security/legal exposures, and competitor threats explicitly alongside root cause and corrective plan.
4. **Formal Consent & Approvals**: Track formal board approvals required by charter/IRA (option grants/409A, executive comp, debt, annual budget, M&A/equity issuance).

## Simulate
1. **120-Second "Bad News First" Audit**: Scan the deck/memo as a busy board member reading on a flight: can you spot cash runway, plan variance, and top 2 existential risks in under 2 minutes without hunting footnotes?
2. **Metric Definition Consistency Check**: Compare KPI definitions (`ARR`, `CAC`, `NRR`, `Active Users`) against Q-1 and Q-2 board decks; flag silent denominator/methodology redefinitions that turn a flat quarter into an artificial "beat."
3. **Runway & Cash Covenant Check**: Check cash-out date under downside plan; if runway drops `< 9 months` (`< 6 months` before fundraise start), board deck MUST include concrete cost-cut or financing decision options now.
4. **Consent Hygiene Audit**: Verify all recent employee equity promises, SAFE issuances, and executive bonus changes have dated board resolutions / written consents matching the cap table.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Happy-Ears" Vanity Deck | 45 slides of wins; burn/churn buried in appendix | Board loses trust; blindsided before sudden bridge crisis |
| Live Deck Slide-Reading | Pre-read sent 2h before; 90 mins spent reading KPIs | Zero time left for strategic debate or unlocking board help |
| Silent Metric Redefinition | Changing ARR or Active definition mid-year | Masks stalling growth; destroys credibility with lead investors |
| Unapproved Option Grants | Promising grants in offers without board consent | Forces painful repricing when 409A rises before formal approval |
| Missing Specific "Asks" | Vague "let us know if you can help" closing | Wastes board network; intros/hiring/diligence help unactivated |
| Governance Deadlock Blindness | Ignoring protective provisions / supermajority votes | Financing or acquisition blocked unexpectedly by minority veto |

## Edge Cases
- **Conflict of Interest & Related-Party Transactions**: Hiring a board member's side consultancy or insider bridge notes without disinterested-director approval creates severe fiduciary/legal exposure.
- **Observer vs. Voting Director Leaks**: Sharing unredacted sensitive HR/M&A disputes broadly with non-fiduciary observers risks confidentiality leakage unless executive-session boundaries are enforced.
- **Monthly Update Silence When Struggling**: Ghosting monthly investor updates for 5 months when metrics dip destroys bridge/extension goodwill precisely when support is needed most.
- **Insolvent Zone Governance Shift**: When runway falls near zero or liabilities exceed assets, fiduciary focus shifts across creditors/WARN compliance — escalate immediately to corporate counsel.

## Personas
- **Fiduciary Lead Investor**: Zeroes straight in on Cash, Net New ARR vs. Plan, Burn Multiple, and missing bad news.
- **Time-Pressed Independent Director**: Refuses to attend 2-hour slide-reading monologues; demands 72h pre-read and 2 concrete decision prompts.
- **Defensive Founder**: Tempted to reframe missed bookings as "expanded pilot pipeline" instead of diagnosing root bottleneck.
- **Corporate Secretary / Counsel**: Audits signed board minutes, 409A option approvals, and protective-provision consents.

## Line-Level & Implementation Checks
- **Headline Cash & Variance Reconciliation**: Verify Cash, Net Burn, Runway Months, and Net New ARR on Slide 1–2 match the latest closed financial model/ledger within rounding tolerance (`<= 1%`) and show Plan vs. Actual variance.
- **KPI Definition & Denominator Lock**: Check every metric footnote (`ARR`, `GRR`, `NRR`, `CAC`, `Burn Multiple`) against prior-quarter definitions; flag any unannounced denominator or cohort-window change.
- **Pre-Read Timestamp & Decision Prompts**: Confirm pre-read distribution timestamp is `>= 48h` before meeting start and each agenda block states a concrete decision prompt or named "ask" (not passive status).
- **Consent & Option Grant Tie-Out**: Verify every pending offer equity grant, 409A strike price, SAFE, or executive comp change has a dated board resolution / written consent matching the cap table.
- **Protective Provision & Quorum Check**: Audit financing, debt, M&A, or budget items against charter/IRA protective-provision thresholds (preferred majority/supermajority) and quorum requirements.
- **Observer Redaction Boundary**: Confirm executive-session items (HR/PIP, M&A term sheets, legal disputes) are separated into a voting-director-only appendix when board observers are present.

## Verification Commands
```bash
# Scan board memos, decks, and consent drafts for unfinished placeholders or unverified figures
rg -n "TODO|TBD|FIXME|\[insert|placeholder|XX%" *board* *investor* *consent* *.md 2>/dev/null || true

# Check markdown links in board/governance docs for broken relative references
python3 -c "import glob, re, os; [print(f, m) for f in glob.glob('*.md') for m in re.findall(r'\]\(([^)#]+)\)', open(f).read()) if '://' not in m and not os.path.exists(os.path.join(os.path.dirname(f) or '.', m))]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Board Update Highlighting Only Vanity Wins**: When board packets omit churn spikes, missed hiring targets, or runway compression until crisis point, directors cannot help early and lose trust; include a fixed top-risks and misses section in every board memo.
- **Board Updates Burying Bad News Beneath Vanity Slide Decks**: Sending board packets dominated by cherry-picked growth graphs while omitting cash runway, churn drivers, and key risks erodes director trust and wastes meeting time on basic fact-finding. Open every board update with standardized KPI actuals versus plan, top three challenges, and explicit decisions requested.
- **Board Meetings Without 48-Hour Pre-Read Decks**: Presenting major financial variances or strategic pivots live in a board meeting without a 48-hour pre-read deck forces reactive questioning and delays approvals. Distribute the board packet 48 hours ahead and reserve meeting time for discussion.
- Distributing board packets hours before the meeting turns expensive executive sessions into silent slide-reading reviews rather than high-leverage strategic debates. Send finalized pre-reads at least seventy-two hours ahead and jump straight into key questions and decisions when the call starts.
- Relying on informal email thumbs-ups for material corporate actions leaves audit gaps during acquisition or financing diligence. Execute formal signed written consents and store PDFs in the central corporate binder.
- Sending dense quarterly board decks late the night before the meeting turns board time into passive slide reading instead of high-leverage strategic problem solving. Distribute pre-reads several days in advance and reserve live agenda time strictly for decisions and risks.
- Emailing dense fifty-slide board packets hours before kickoff forces directors to read metrics live during the meeting instead of discussing strategic risks and tradeoffs. Distribute concise pre-read memos at least seventy-two hours ahead and dedicate live time strictly to forward decisions.
- Changing ARR, churn, or pipeline definitions silently between quarterly board packets destroys executive trust and forces meetings to audit spreadsheets instead of strategy; freeze reporting formulas and annotate restatements side by side.
- Footnote non-recurring windfalls, legal settlements, or one-time tax credits explicitly on executive financial slides alongside normalized run-rate trends. Blending one-offs into operating lines misleads directors on underlying business momentum.
- Distribute board pre-read packets and key metrics at least 72 hours before the meeting so attendees arrive prepared for discussion. Delivering slides the morning of the session forces executives to spend limited live time reading KPIs aloud instead of resolving strategic decisions.
- Distributing board packets right at meeting start forces directors to skim metrics instead of preparing strategic feedback. Send pre-read materials 48 hours ahead and reserve live time for decisions.
- Redesigning chart definitions and rolling windows every quarter prevents directors from tracking real trajectory and invites distrust during tough quarters. Keep core board KPI slides format-locked across meetings.
- When leadership holds back bad news until the live board presentation, members spend the session reacting instead of advising; circulate pre-reads 48 hours ahead with misses highlighted upfront.
- Recording board discussions as loose recap prose leaves strategic commitments unowned between quarterly sessions. Close minutes with a table listing each action, single owner, and target review date.
- Placing churn spikes or hiring misses at the back of board packets prevents directors from offering timely introductions and advice. Lead executive summaries with top risks and specific asks.
- Sending overly polished green-only board packets delays candid risk discussion until runway or churn problems become urgent surprises. Include a dedicated red-flag section highlighting misses, root causes, and concrete asks for board introductions or strategic tradeoffs every cycle.
- Surface emerging product misses, churn spikes, and hiring gaps early in board updates paired with concrete mitigation options rather than smoothing reports until crises erupt. Early transparency preserves investor trust and unlocks timely help.
- When board packets show only headcount versus plan without active pipeline stages, missed key hires blindside leadership late in the quarter; include stage counts and expected start dates for critical open roles.
- Presenting only curated highlights in board packets while deferring bad news until final quarterly close removes time for directors to help unblock risks; include a standing red-yellow-green risk section with concrete mitigation owners every update.
- Swapping out struggling metrics for favorable new proxy charts between quarterly board decks erodes director trust immediately and obscures longitudinal performance. Keep a locked core KPI scorecard table visible across every consecutive update alongside commentary.
- Record key open risks and minority objections neutrally inside board and governance decision logs alongside final votes. Erasing documented dissent hides warning signals when assumptions fail later.
- Reporting months of cash runway strictly against zero cash ignores minimum-cash loan covenants that trigger default months earlier. Display both gross cash runway and covenant-adjusted runway side by side in every board financial slide.
- Conflating total authorized board seats with currently seated directors silently shifts majority quorum requirements after resignations or abstentions, risking invalid resolutions. State both the active director count and bylaw quorum formula explicitly inside every written consent and meeting minute header.
- Bundling policy revisions or liability waivers inside routine consent agendas bypasses meaningful director scrutiny. Pull any item with material financial or legal exposure onto the active discussion agenda.
- Sending financial and risk packets less than forty-eight hours before a quarterly meeting leaves directors unable to verify threshold variances and delays formal approvals. Lock a hard packet freeze deadline five business days prior to every scheduled board session.
