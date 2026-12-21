# Candidate: Privacy Logs Retaining Raw IP Addresses Forever
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Retaining raw access logs containing client IPs and emails indefinitely turns routine debugging buckets into high-liability privacy targets. Apply automated TTL expiry and mask personal fields at ingestion.
Source Context: Application logging privacy retention audit
Evidence: Legacy log bucket holds three years of unmasked customer request headers past stated policy.
