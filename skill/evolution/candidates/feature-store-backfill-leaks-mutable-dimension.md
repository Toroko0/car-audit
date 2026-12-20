# Candidate: Feature Store Backfill Reads Future Mutable Dimension Values
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Joining training labels against current mutable dimension tables instead of point-in-time historical snapshots leaks future user attributes into past feature rows and inflates offline validation scores. Use strictly timestamped point-in-time joins for all offline training sets.
Source Context: Supervised machine learning feature store training dataset generation
Evidence: Offline validation precision climbs artificially high until live production inference drops when future tier attributes are unavailable.
