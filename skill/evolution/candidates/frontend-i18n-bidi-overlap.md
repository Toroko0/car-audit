# Candidate: Bidirectional Text Overlap
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Wrap dynamically inserted variables in <bdi> (Bi-Directional Isolation) tags to prevent RTL text from corrupting the layout of surrounding LTR text.
Source Context: User comment display
Evidence: An Arabic username inserted into an English sentence caused the punctuation to flip to the wrong side of the screen.
