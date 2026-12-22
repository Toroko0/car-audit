# Candidate: Feature Store Stale Backfill Overwrite
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Running historical feature backfills directly into live online tables overwrites fresher streaming feature values with older batch computations; write backfills with explicit event-time conditional guards or into isolated offline partitions.
Source Context: Online-offline feature store backfill job
Evidence: A weekend recomputation job temporarily rolled back real-time user counters inside the live recommendation store.
