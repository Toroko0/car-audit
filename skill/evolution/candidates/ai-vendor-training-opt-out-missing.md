# Candidate: Third-Party AI Vendor Defaults Permit Customer Data Training
Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Before routing customer or confidential inputs to an external AI API, verify contractually in the data processing addendum that prompts and outputs are excluded from model training and zero-retention settings are enabled. Consumer or default tiers often grant broad improvement licenses.
Source Context: Product team integrating a hosted LLM API without reviewing enterprise data-usage terms
Evidence: Legal review flagged that the default billing tier allowed provider logging for model tuning; upgrading to an enterprise zero-training DPA aligned the integration with customer confidentiality commitments.
