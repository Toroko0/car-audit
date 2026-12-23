# Candidate: AI Feature PRD Omitting Regional Data Residency Routing Rules

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Specifying a single global inference endpoint without regional residency constraints silently routes regulated prompts across restricted jurisdictions. Define mandatory region pinning, zero-retention flags, and cross-border fallback prohibitions directly in the specification before implementation.
Source Context: Enterprise product specification covering regulated document summarization across multiple regions
Evidence: Privacy engineering frameworks require explicit architectural boundary controls for cross-border processing of personal data.
