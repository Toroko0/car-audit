# Candidate: Inefficient Prefix Index
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Limit the size of string indexes using prefix indexing (e.g., VARCHAR(255)) when the full column length exceeds index engine limits.
Source Context: Textual search column
Evidence: Attempting to index a TEXT column containing 10,000 character blog posts crashed the migration due to key length limits.
