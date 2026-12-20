# Candidate: Extended Outage From DNS NXDOMAIN Negative Caching
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Querying a new service hostname before DNS propagation completes causes recursive resolvers to cache the NXDOMAIN response for the zone SOA minimum TTL. Pre-provision DNS records before traffic cutover and keep SOA negative-caching TTL low during migrations.
Source Context: Service cutover and DNS provisioning
Evidence: Clients continue receiving NXDOMAIN after the A or CNAME record is published until the cached negative TTL expires
