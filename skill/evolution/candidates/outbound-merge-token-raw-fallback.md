# Candidate: Cold Email Merge Tokens Fail Open With Blank Fallback Text
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Always define readable fallback values for personalization merge tags and run a dry-run preview over edge-case records before sending outbound sequences. Broken raw variable brackets expose automation immediately and tank reply rates.
Source Context: Automated outreach campaign sending blank company-name placeholders to partial CRM rows
Evidence: Prospects received messages reading literal bracket tokens; enforcing preview checks and fallback greetings eliminated embarrassing send defects.
