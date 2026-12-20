# Candidate: Plaintext PII in IndexedDB
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Encrypt sensitive Personally Identifiable Information (PII) before persisting it to IndexedDB, as browser storage is accessible to any script running on the origin.
Source Context: Offline patient records PWA
Evidence: Healthcare records were stored in plaintext in IndexedDB, violating compliance rules because physical device access compromised the data.
