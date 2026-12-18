# Candidate: Cross Border Data Sovereignty Breach
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Storing European Union (EU) user personal data on US-based cloud storage buckets without data residency routing violates GDPR data transfer laws. Fix: Implement region-aware storage routing that directs EU user uploads strictly to isolated EU cloud region buckets (eu-central-1).
Source Context: designing a cloud document storage service for international customers.
Evidence: European regulators issue a compliance violation warning after discovering German user passport scans stored in a US-East S3 bucket.
