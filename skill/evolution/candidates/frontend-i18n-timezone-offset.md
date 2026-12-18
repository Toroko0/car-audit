# Candidate: Hardcoded Timezone Offsets
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never rely on hardcoded timezone math (e.g., subtracting hours). Always use `Intl.DateTimeFormat` with the explicit `timeZone` option to handle DST anomalies.
Source Context: Event scheduling dashboard
Evidence: Events in London showed the wrong time for two weeks because the developer hardcoded the offset without accounting for Daylight Saving Time.
