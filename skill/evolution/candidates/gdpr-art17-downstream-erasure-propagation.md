# Candidate: Propagate Erasure Requests to Downstream Recipients and Public Copies
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: When fulfilling a right-to-erasure request, delete data from primary stores and also trigger notifications to downstream recipients and processors (Article 19) and, for publicly disclosed data, other controllers holding links or copies (Article 17(2)).
Source Context: Automated data-subject deletion workflow across analytics and sub-processors
Evidence: Removing a user record only from the primary database leaves copies active in downstream systems and external indexes, failing erasure obligations.
