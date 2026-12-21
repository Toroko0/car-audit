# Candidate: Feature Stores Serving Training-Only Aggregations Create Skew
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Compute online and offline feature values through a single shared transformation definition and verify zero point-in-time drift on sampled records. Maintaining separate SQL batch and real-time service implementations silently degrades live model accuracy.
Source Context: Ranking model showing high offline validation scores yet weak live click-through rates
Evidence: Auditing feature parity uncovered a window-boundary mismatch between batch SQL and real-time code; unifying definitions restored expected live performance.
