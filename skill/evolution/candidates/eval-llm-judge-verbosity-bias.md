# Candidate: LLM-as-Judge Favoring Longer Verbose Replies
Target: playbooks/technology/ai-and-prompts/evals-and-benchmarks.md
Rule: When automated model graders score open-ended answers without length controls, padded responses routinely outrank crisp accurate ones; include conciseness penalties and swap candidate order when running pairwise evaluations.
Source Context: Offline prompt eval suite preferring wordy summaries over terse verified answers
Evidence: Adding pairwise position swapping and a brevity check flipped rankings to match human reviewers.
