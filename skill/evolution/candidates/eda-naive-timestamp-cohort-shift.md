# Candidate: Timezone-Naive Timestamps Breaking Daily Cohorts
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: When analytics tables store bare timestamps without timezone offsets, daylight-saving shifts and regional clients misalign daily buckets; normalize all ingestion timestamps to UTC and convert only at display time.
Source Context: Cohort retention report showing unexplained weekend dips across international users
Evidence: Enforcing UTC normalization aligned regional signups cleanly and removed the artificial dip.
