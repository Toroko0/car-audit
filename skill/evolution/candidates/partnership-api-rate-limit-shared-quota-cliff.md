# Candidate: Sharing Global API Rate Limits Across Partner Tenants

Target: playbooks/business-and-finance/strategy-and-product/partnerships-and-ecosystems.md
Rule: Routing all ecosystem integrations through one shared partner API key lets a single high-volume customer exhaust the quota for every other tenant. Provision per-tenant rate-limit buckets and publish burst ceilings before joint launch.
Source Context: Ecosystem integration agreement reviewed for multi-tenant marketplace load
Evidence: When shared integration credentials hit a fixed requests-per-minute ceiling, downstream partner webhooks and sync jobs fail simultaneously across unrelated accounts.
