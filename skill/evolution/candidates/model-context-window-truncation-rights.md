# Candidate: Context Window Truncation Drops Attribution Clauses Silently

Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Feeding lengthy vendor agreements or licensed source corpora past a model's maximum token window silently truncates trailing copyright notices and opt-out exclusions from the prompt. Enforce strict chunk-size checks with explicit token budgets before automated processing.
Source Context: Automated contract review and AI-assisted document governance pipeline
Evidence: Prompts exceeding model token ceilings discard trailing or middle sections without flagging omitted license restrictions to reviewers.
