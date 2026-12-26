# Stress-Test Scenario Catalog *(On-Demand)*

Load **only** when auditing complex multi-actor systems, non-software plans, greenfield designs, or `_first-principles-fallback.md` targets—skip on small single-file code diffs already covered by domain rules + overlays.

Pick **4–6 scenarios (Small)** or **8–12 (Medium/Large)** attacking the riskiest components. Always include: **1 worst-case**, **1 competent-person misread**, **1 interruption/handoff**, and **1 repetition-over-time** probe.

## Scenario Library (11 Dimensions)

- **State:** Empty/zero state · Cold start vs. warm accumulated state · Max capacity · Stale/expired state · Corrupt/conflicting ground truth.
- **Inputs:** Extreme values (0, negative, huge, empty) · Malformed/unexpected (wrong type, RTL/non-ASCII, unit mismatch) · Ambiguous (two categories) · Contradictory · Missing or late.
- **Resources:** Half time / pulled deadline · 30% budget cut or 2x cost spike · Tired/distracted operator · Missing key tool/person · 2x resource abundance (absorption check).
- **Humans:** Honest typo/skip · Plausible misreading (write down the alternate reading) · Out-of-order steps · Lazy shortcut · Gaming (Goodhart's law) · Malicious actor · Cold handoff mid-flight.
- **Sequence & Flow:** Reordered valid steps · Omitted optional/implicit step · Repeated step (idempotent?) · Mid-way interrupt & delayed resume · Reverse/rollback after dependents · Concurrent actors · Unbounded retry/rework loop.
- **Time:** Day 1 vs. Week 4 vs. Month 12 drift · Compounding small errors · Forgotten knowledge/stale docs · Calendar quirks (weekends, holidays, DST, leap year, quarter-end) · Deadline compression.
- **Scale:** 10x / 100x volume · 0.1x volume (overhead dominance) · Complexity growth (+1 region/role/exception) · 100x cost of error.
- **Environment & Context:** Poor connectivity / noise / small screen / low battery · Country/language/regulation/platform shift · Audience shift (novice, expert, a11y, non-native) · External rule/vendor change.
- **Dependencies:** Upstream late/wrong/missing · Single point of failure · Third-party API/pricing/terms change · Hidden tribal-knowledge dependency.
- **Rule Interactions:** Conflicting rules with no precedence · Simultaneous triggers · Exact boundary thresholds (0 left, ties) · Two valid features interacting poorly.
- **Recovery & Exit:** Restore path & MTTR · Detection latency (silent failure duration) · Graceful degradation vs. cascade · Clean stop/export/migration/exit.

## Learned Cross-Domain Scenarios
*(Promoted via `modes/retro-mode.md` only when recurring across >= 2 distinct domains.)*
