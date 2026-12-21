# Candidate: API Reference Omitting Authentication Header Format
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When endpoint docs assume developers already know auth conventions, first-time callers stall on 401 errors; include a complete copyable request showing the exact authentication header on quickstart pages.
Source Context: Developer onboarding telemetry showing repeated unauthorized calls on fresh API keys
Evidence: Adding a full header example to the first curl block cut initial integration failures sharply.