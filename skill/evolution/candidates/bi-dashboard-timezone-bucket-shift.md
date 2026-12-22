# Candidate: BI Dashboard Timezone Bucket Shift
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Aggregating UTC event timestamps into daily rollups while slicing charts in browser-local time shifts events across midnight and creates phantom spikes or dips; pin rollup date truncation to one canonical business timezone and label it on the chart axis.
Source Context: Self-serve business intelligence reporting layer
Evidence: Revenue dashboards showed recurring Monday morning drops for western viewers because Sunday evening UTC transactions bucketed into the next reporting day.
