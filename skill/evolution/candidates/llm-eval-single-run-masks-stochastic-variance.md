# Candidate: Evaluation Harness Reuses Single Fixed Seed Masking Prompt Variance
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Benchmarking prompt edits with a single greedy run per test case hides stochastic variance on edge prompts and promotes noisy changes that regress in production. Run repeated trials across diverse temperatures or stratified holdout splits and track pass-rate intervals.
Source Context: Automated prompt regression evaluation suite
Evidence: A prompt variant showing a slight single-run gain regresses noticeably in production once evaluated across five repeated runs per case.
