# Candidate: AB Test Multiple Comparisons False Positive
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Tracking twenty secondary metrics per experiment without family-wise or false-discovery correction guarantees spurious significant hits by pure chance; pre-register one primary decision metric and apply Bonferroni or Benjamini-Hochberg adjustments to secondary reads.
Source Context: Product experimentation analytics readout
Evidence: Secondary metric slices surfaced apparent wins at p < 0.05 that completely vanished on replication runs.
