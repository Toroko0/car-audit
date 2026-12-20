# Candidate: Read Replica Lag Stale Read
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Force read-your-own-writes by routing queries to the primary database immediately following a mutation.
Source Context: User profile update flow
Evidence: Users submitted a form, were redirected, and saw their old data because the read replica was 100ms behind.
