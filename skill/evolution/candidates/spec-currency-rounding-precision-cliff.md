# Candidate: Technical Spec Currency Rounding Precision Cliff

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: When pricing specs omit decimal precision and tie-breaking rounding mode, binary floating-point drift causes totals to diverge by one cent across services. Require fixed-point decimal representation and explicit half-even rounding rules.
Source Context: Billing specification author defining invoice aggregation contracts across distributed microservice teams
Evidence: Python floating-point arithmetic documentation details binary representation rounding errors at base-10 decimal boundaries
