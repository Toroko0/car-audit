# Candidate: ML Training Jobs Checkpoint Only Final Epoch Losing Best Validation Run
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Save top-K model checkpoints keyed to validation loss alongside the latest epoch and enable early stopping with patience. Keeping solely the final epoch discards superior intermediate weights once overfitting begins.
Source Context: Deep neural network training run overwriting a single checkpoint file every epoch
Evidence: Validation loss degraded sharply over the last ten epochs leaving only overfit weights on disk; retaining best-validation checkpoints recovered optimal generalization automatically.
