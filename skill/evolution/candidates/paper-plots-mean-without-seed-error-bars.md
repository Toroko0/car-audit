# Candidate: Research Paper Reports Averages Without Error Bars or Variance
Target: playbooks/knowledge-and-communication/education-and-academia/academic-papers-and-rebuttals.md
Rule: Plotting single mean accuracy bars across random seeds without standard deviation or confidence intervals hides unstable training runs and makes noisy deltas appear decisive. Report variance across repeated runs in every comparison table and figure.
Source Context: Empirical machine-learning paper submission review checklist
Evidence: Reviewers reject claimed benchmark gains once missing seed variance reveals overlapping confidence intervals with the baseline.
