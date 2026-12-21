# Candidate: Long Negative DNS Caching After Cutover
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: When verifying a new hostname before propagation completes, resolvers cache the missing NXDOMAIN answer for the zone SOA minimum TTL; create records before cutover checks and keep negative TTL conservative.
Source Context: Service launch where early health probes failed to resolve a newly created endpoint for an hour
Evidence: Flushed resolvers immediately saw the new record while unchanged probes stayed stuck on cached NXDOMAIN.