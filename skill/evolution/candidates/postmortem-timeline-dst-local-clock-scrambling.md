# Candidate: Postmortem Timelines Using Local Time Scramble DST Events

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Recording incident timeline entries in local wall-clock time without UTC offsets reverses causal event order across daylight-saving fallbacks and multi-region handoffs. Require ISO 8601 UTC timestamps for every log excerpt, alert trigger, and mitigation step inside runbooks and postmortems.
Source Context: Multi-region incident postmortem combining alerts from regional responders during a clock shift
Evidence: Repeated local hour values during daylight-saving transitions make non-UTC timelines ambiguous without explicit offsets.
