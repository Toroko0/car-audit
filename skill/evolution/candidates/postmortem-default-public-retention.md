# Candidate: Defaulting postmortem templates to public visibility leaking credentials

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Allowing draft incident postmortems to default to organization-wide or public visibility exposes raw stack traces, customer identifiers, or leaked tokens pasted during triage. Default new postmortem drafts to restricted incident-team access until a redaction check completes before publishing.
Source Context: Engineering organization storing outage postmortems in a shared wiki
Evidence: Restricted draft defaults prevent accidental exposure of sensitive diagnostic artifacts
