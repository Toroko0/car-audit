# Candidate: Unreliable Date Parsing
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Avoid using `new Date("YYYY-MM-DD")` as browser parsing of ISO strings without timezones can inconsistently default to UTC or Local time. Parse explicitly.
Source Context: Parsing API date strings
Evidence: Users in the US saw the invoice date as "October 31" while European users saw "November 1" due to implicit local timezone casting.
