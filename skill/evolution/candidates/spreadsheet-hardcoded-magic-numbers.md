# Candidate: Spreadsheet Financial Models Hardcode Magic Numbers Inside Formulas
Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Isolate every assumption such as tax rates, discount factors, and growth percentages into one clearly colored input tab referenced by cell address. Hardcoding constants inside nested formulas hides assumptions and causes silent update errors.
Source Context: Multi-sheet budget model embedding differing tax percentages inside formula cells
Evidence: One rate change updated only half the tabs until pulling all constants into a dedicated inputs block.
