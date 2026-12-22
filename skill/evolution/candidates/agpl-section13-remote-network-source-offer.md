# Candidate: Modified AGPL-3.0 Software Triggers Remote Network Source Offer
Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: Flag any modified AGPL-3.0 component exposed to remote users over a network; unlike standard GPL, Section 13 requires prominently offering the Corresponding Source free of charge to remote network users even without binary distribution.
Source Context: Dependency license audit for a hosted multi-tenant SaaS service
Evidence: Teams assuming "no binary distribution means no copyleft" overlook AGPL-3.0 Section 13, exposing proprietary modifications in hosted services to disclosure obligations.
