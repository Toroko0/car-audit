# Candidate: DNS Cutover Without Pre-Lowered TTL Traps Clients on Old Origin
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Updating DNS A or CNAME records during a production migration while keeping long 24-hour TTL values leaves resolvers pinned to the decommissioned host long after cutover. Lower TTL ahead of migration by at least the prior TTL window and restore normal TTL once traffic stabilizes.
Source Context: Production domain migration between hosting providers
Evidence: A significant share of users continue hitting the retired origin IP for a full day after DNS updates, failing TLS and API calls.
