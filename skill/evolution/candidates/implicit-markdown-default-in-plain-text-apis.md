# Candidate: Implicit markdown default in plain-text APIs

Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Omitting explicit formatting constraints lets assistant models default to markdown bullets, headings, and bold text that break downstream plain-text SMS or voice renderers. Specify plain unformatted prose in the system prompt and strip stray markup before delivery.
Source Context: Multi-channel customer messaging and voice assistant pipelines
Evidence: Accessibility and content structure guidance stresses matching output formatting strictly to the consuming channel so assistive and plain-text tools parse text cleanly.
