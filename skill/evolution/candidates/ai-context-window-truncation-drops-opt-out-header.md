# Candidate: AI Prompt Assembly Truncating System Policy Instructions at Token Limit

Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Appending large user uploads before policy or data-handling instructions causes silent truncation when requests hit the model context-window ceiling, dropping guardrails or redaction notices on long documents. Place mandatory policy directives first in the prompt and reject or chunk inputs that exceed the safe token budget.
Source Context: Document review pipeline sending variable-length client files to an AI API
Evidence: Verified against risk management controls for boundary validation in deployed AI systems.
