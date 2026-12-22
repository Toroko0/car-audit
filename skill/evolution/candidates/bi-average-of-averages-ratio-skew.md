# Candidate: Computing Ratios of Averages Instead of True Weighted Averages Skews BI
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Averaging pre-aggregated daily conversion rates across days with wildly unequal traffic volumes weights quiet low-traffic days equally with peak launch days. Always store raw numerator and denominator sums in BI semantic layers so rollup periods compute true weighted ratios.
Source Context: BI analytics semantic layer modeling
Evidence: Unweighted daily averages skewed weekly conversion summaries whenever weekend traffic dropped sharply.
