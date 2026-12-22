# Candidate: Many-to-Many Join Multiplying Metric Totals
Target: playbooks/technology/data-and-science/statistical-analysis-and-experiments.md
Rule: When joining orders against non-unique dimension tables, matching rows fan out and silently double-count revenue sums; assert primary-key uniqueness on dimension tables and compare row counts before and after every join.
Source Context: Executive dashboard briefly overstating monthly sales after a tag table added duplicate entries
Evidence: Pre-aggregating dimension keys and adding a join row-count assertion restored accurate totals.
