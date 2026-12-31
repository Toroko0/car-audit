---
id: knowledge-and-communication/research-and-analysis/data-storytelling-and-executive-readouts
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: ["data-storytelling", "executive-readouts", "chart-integrity", "metrics-narrative", "decision-briefing"]
file_types: ["*.md", "*.pdf", "*.pptx", "*.csv", "*.ipynb", "*readout*", "*deck*", "*report*"]
---
# Domain Playbook: Data Storytelling & Executive Readouts

*Covers: Executive data readouts, KPI narratives, chart and axis integrity, baseline and denominator framing, correlation-vs-causation labeling, uncertainty visualization, and decision-oriented slide sequencing.*

## Map
- Inventory every headline chart, KPI card, metric definition, and summary takeaway in the readout or deck.
- Identify the target audience's decision (fund, ship, cut, investigate) and what threshold would change that choice.
- Check axis scales, time windows, cohort boundaries, missing-data footnotes, and sample sizes behind each visual.
- Separate descriptive observations, causal claims, model forecasts, and strategic recommendations.

## Simulate
1. **Busy Executive 60-Second Skim**:
   - Read only slide titles and the opening KPI strip without body notes. If titles state topics ("Q3 Retention") rather than findings ("Annual cohort retention rose 4 pp after onboarding change"), readers miss the story or misinterpret the chart.
2. **Adversarial Metric Interrogation**:
   - Ask "Compared to what?", "Out of how many?", and "Did anything else change in that window?" Any percentage-lift chart without a baseline denominator, seasonality check, or concurrent launch note collapses under Q&A.
3. **Truncated-Axis / Dual-Axis Visual Audit**:
   - Inspect bar charts for non-zero y-axis origins, dual-axis lines implying spurious correlation, and cherry-picked start dates right after an outage trough. Re-plot at true zero baseline to confirm the claimed magnitude survives.
4. **Tail-Skew & Uncertainty Check**:
   - Replace headline averages with median + p90/IQR bands and show confidence intervals where sample size is small. If error bars overlap the target line, the readout must frame the result as inconclusive rather than a win.

## Line-Level & Implementation Checks
- **Action-Title Slide Hygiene**: Confirm each slide/section heading states the single supported takeaway (not just a dataset label) and matches the visual directly underneath.
- **Explicit Denominator & Window Labels**: Verify every percentage, rate, or delta states its exact numerator, denominator (`n = ...`), date range, and timezone/fiscal calendar.
- **Axis Integrity & Direct Labeling**: Confirm bar charts start at zero, dual axes are avoided (use stacked panels or indexed change instead), and key points use direct labels rather than rainbow legends.
- **Causal & Uncertainty Disclaimers**: Check that observational correlations are never phrased as "drove" or "caused," and forecasts display base/upside/downside ranges instead of false single-point precision.

## Verification Commands
```bash
# Flag vague causal verbs, missing sample sizes, or placeholder takeaways in markdown readouts
rg -ni "(caused|drove|proved|significantly|TBD|TODO|source: internal|insert chart)" *readout* *report* *deck* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Truncated bar-chart axis** | Bar chart y-axis starts above zero (e.g., 88% to 94%) | Visual bar height exaggerates a minor fluctuation into a dramatic crisis or win |
| **Dual-axis false correlation** | Two unrelated metrics share a chart with hand-tuned y-scales | Readers infer a causal link that exists purely due to scale manipulation |
| **Topic-only slide titles** | Heading reads "Monthly Active Users" instead of the takeaway | Skimming leaders draw inconsistent conclusions from raw plots |
| **Naked percentage delta** | Headline says "+45% signups" with no `n` or baseline period | Tiny pilot counts or seasonal troughs masquerade as breakout growth |
| **Observational causal phrasing** | Readout claims "feature X reduced churn" from correlated cohorts | Teams mandate low-impact features because self-selection was ignored |
| **Single-point forecast illusion** | Projections omit confidence bands or sensitivity assumptions | Leadership treats directional estimates as committed targets |

## Edge Cases
- **Simpson's Paradox in Blended Totals**: Overall conversion or margin can appear to rise while every individual segment declines (or vice versa) when segment mix shifts; always display disaggregated segment trends next to blended rollups.
- **Metric Definition Drift Mid-Series**: Redefining "active user" or "qualified lead" midway through a trend chart creates an artificial step jump; annotate definition changes with a vertical dashed break and backfill consistently when possible.
- **Colorblind-Hostile RAG Dashboards**: Encoding status purely as red/green dots without text badges, icons, or lightness contrast makes dashboards unreadable for ~8% of male executives and breaks grayscale PDF exports.
- **Trailing-vs-YTD Seasonality Trap**: Comparing a peak-season quarter sequentially against a slow quarter without year-over-year parity tricks teams into celebrating calendar noise as execution gains.

## Personas
- **Executive Decision-Maker**: Needs the bottom-line recommendation, baseline context, uncertainty bounds, and clear decision ask within the first two minutes.
- **Data Analyst / Author**: Ensures visual encodings are honest, sample sizes and filters are reproducible, and caveats sit on the slide—not buried in appendix speaker notes.
- **Skeptical Peer Reviewer**: Probes for alternative explanations, mix-shift artifacts, cherry-picked windows, and unstated metric definition changes.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When bar charts truncate the y-axis above zero to make a narrow movement fill the frame, readers visually overestimate effect size by an order of magnitude; anchor bar charts at zero or switch to a clearly annotated dot/line chart.
- When blended KPI rollups hide shifting segment mix, Simpson's paradox can invert the true direction of performance; pair every headline aggregate with its primary segment breakdown before recommending budget changes.
- When trendlines silently cross a metric definition change without a vertical break or backfill, stakeholders mistake accounting artifacts for product wins; annotate every definition shift directly on the plot axis.
- When executive readouts phrase observational cohort correlations as causal impact, teams roll out expensive mandates based on self-selection bias; label observational findings as correlational and gate causal claims on controlled tests or holdouts.
- When slide headlines report relative percentage jumps without raw sample size or baseline period, tiny pilot swings masquerade as strategic wins; pair every percentage delta with absolute `n`, prior baseline, and timeframe directly on the chart.
- When executive status dashboards encode health purely with red/green indicator dots, colorblind readers and grayscale exports lose all severity distinctions; pair status colors with explicit text badges, shapes, or contrast-safe labels.
- When slides cite a single-point forecast without sensitivity bands or key assumptions, stakeholders treat directional estimates as hard commitments; display low/base/high ranges alongside the two assumptions driving the widest variance.
- When executive readouts export live dashboards without freezing the extraction timestamp and filter criteria, subsequent data backfills cause deck figures to contradict live tools during Q&A; stamp every chart footer with its exact UTC snapshot timestamp, active filters, and frozen source link.
