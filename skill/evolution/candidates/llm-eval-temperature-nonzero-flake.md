# Candidate: High Temperature in LLM Evals Masks Regressions
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running regression evaluations with nonzero sampling temperature introduces random pass-fail flips that obscure real prompt or model regressions. Pin evaluation temperature to zero or aggregate multi-sample pass rates over fixed seeds before gating changes.
Source Context: continuous integration prompt evaluation suite
Evidence: Re-running the same unchanged prompt suite at temperature 0.8 produced fluctuating assertion scores across runs, whereas temperature 0 yielded reproducible baselines.
