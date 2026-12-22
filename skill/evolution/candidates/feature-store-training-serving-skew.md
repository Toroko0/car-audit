# Candidate: Feature Store Training Serving Skew
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Reimplementing feature transformations separately in offline batch pipelines and online serving handlers introduces subtle numerical skew that degrades live predictions; serve features from one shared versioned definition across both paths.
Source Context: Production machine learning feature pipeline
Evidence: Online inference accuracy dropped several points below offline validation because a rolling average window used inclusive bounds only in batch SQL.
