# Candidate: Newsletter Launch Without Domain Authentication or Warm-Up
Target: playbooks/creative-and-media/publishing/newsletters-and-editorial-calendars.md
Rule: When a newsletter sends bulk campaigns from a new domain without SPF, DKIM, DMARC alignment, and gradual volume warm-up, inbox providers route issues straight to spam; configure DNS auth and ramp send volume over two weeks.
Source Context: Newsletter deliverability audit
Evidence: First-issue open rates collapsed below 5 percent when bulk sends bypassed domain warm-up.
