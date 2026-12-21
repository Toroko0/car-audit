# Candidate: LLM Eval Suite Running Non-Deterministic Temperature
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running regression evals at default creative temperatures introduces random flips between commits and obscures real prompt improvements. Pin temperature to zero or aggregate multiple seeded trials per case.
Source Context: Continuous LLM prompt evaluation pipeline
Evidence: Identical prompt commit alternates between pass and fail across consecutive CI runs.
