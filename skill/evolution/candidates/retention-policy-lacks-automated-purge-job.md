# Candidate: Retention Policy Written Without Automated Purge Job Enforcement
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Publishing formal privacy retention schedules while relying on manual database cleanup leaves expired personal logs accumulating indefinitely in violation of stated policy commitments. Automate lifecycle expiry policies and monitor purge-job completion metrics continuously.
Source Context: Privacy policy operational compliance verification
Evidence: Audit sampling finds multi-year-old session logs still retained inside production tables well past the published ninety-day cap.
