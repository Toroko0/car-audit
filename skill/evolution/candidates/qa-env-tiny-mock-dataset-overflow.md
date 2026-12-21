# Candidate: QA Environment Missing Realistic Anonymized Data
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Signing off UI changes on empty staging accounts with short sample strings misses slow queries, truncation, and wrapping on real customer scale. Seed sanitized edge-length records in staging.
Source Context: Pre-release QA staging dataset design
Evidence: Production table breaks horizontal layout on real enterprise names far longer than test stubs.
