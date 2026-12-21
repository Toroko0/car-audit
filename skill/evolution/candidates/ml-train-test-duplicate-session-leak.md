# Candidate: ML Training Set Containing Duplicate Near-Match Rows
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Performing random row splits across grouped customer or document datasets leaks near-identical samples between train and test folds and overstates generalization. Group splits strictly by entity ID and time window.
Source Context: Supervised ML dataset validation split
Evidence: Offline F1 looks near perfect while live unseen-customer predictions drop sharply.
