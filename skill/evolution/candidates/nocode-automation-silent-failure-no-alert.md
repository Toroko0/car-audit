# Candidate: No-Code Automation Failing Silently Without Alert
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Running business-critical zaps without instant failure notifications lets expired OAuth tokens silently drop incoming orders or leads for days. Route error alerts to a monitored team channel immediately.
Source Context: Operational no-code workflow monitoring
Evidence: Sales misses two weeks of inbound form submissions after a CRM API token expired quietly.
