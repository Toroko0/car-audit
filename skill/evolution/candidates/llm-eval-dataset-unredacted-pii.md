# Candidate: Unredacted Sensitive Data in LLM Eval Datasets Leaks PII Into Logs
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Copying raw production customer conversations directly into shared evaluation fixtures exposes emails, tokens, and account numbers to every reviewer and third-party judge API. Run automated PII scrubbing and synthetic tokenization before committing evaluation snapshots to version control.
Source Context: LLM regression evaluation dataset curation
Evidence: Scanning evaluation corpora caught unmasked customer identifiers prior to sending test batches to external grader endpoints.
