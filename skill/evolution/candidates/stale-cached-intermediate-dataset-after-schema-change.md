# Candidate: Stale Cached Intermediate Files Surviving Schema Edits

Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: When an analysis pipeline caches preprocessed tables by filename alone without hashing upstream code and input versions, modifying a transformation script silently reuses obsolete intermediates. Key cache artifacts by content hash of both input data and transform code, or purge caches on version bumps.
Source Context: Automated multi-stage scientific data processing workflow run repeatedly during iterative modeling.
Evidence: Reproducible computational pipeline guidance flags uninvalidated caches as a common cause of inconsistent downstream statistics.
