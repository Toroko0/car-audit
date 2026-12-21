# Candidate: Surveys Use Overlapping Age or Revenue Bracket Boundaries
Target: playbooks/knowledge-and-communication/research-and-analysis/user-interviews-and-surveys.md
Rule: Make numerical survey brackets mutually exclusive and collectively exhaustive (such as 1-10, 11-50, 51+) with no overlapping endpoints or gaps. Shared boundary numbers like 10-20 and 20-30 split identical respondents randomly across buckets.
Source Context: Customer segmentation survey offering overlapping 10-25 and 25-50 team-size options
Evidence: Respondents sitting on boundary values answered inconsistently, skewing cohort rollups; fixing bracket edges restored clean mutually exclusive segments.
