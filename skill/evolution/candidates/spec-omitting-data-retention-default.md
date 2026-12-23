# Candidate: Technical Spec Omitting Default Data Retention Limits

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Leaving log, prompt, and payload retention periods unspecified in a technical PRD causes implementations to retain sensitive user records indefinitely by default. Define explicit time-to-live bounds, deletion jobs, and archival exemptions inside every data-handling requirement.
Source Context: Product engineer drafting a technical specification for a new document-processing workflow.
Evidence: Security engineering standards recommend explicit lifecycle governance and bounded retention schedules for operational records.
