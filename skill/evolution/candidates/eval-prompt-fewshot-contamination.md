# Candidate: Evaluation Set Leaked Into Few-Shot Prompts
Target: playbooks/technology/ai-and-prompts/evals-and-benchmarks.md
Rule: When benchmark items appear inside few-shot examples or tuning templates, offline scores overestimate real-world quality; maintain a strictly separated holdout set untouched by prompt authoring.
Source Context: Prompt optimization iteration reporting near-perfect benchmark accuracy before failing production cases
Evidence: Removing overlapping few-shot examples exposed a 14-point accuracy gap on unseen customer queries.
