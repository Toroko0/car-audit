# Candidate: DNS CNAME at zone apex breaks MX and TXT records

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Placing a `CNAME` record at the DNS zone apex (`example.com`) violates RFC 1034 because `CNAME` cannot coexist with `SOA`, `NS`, `MX`, or `TXT` records, breaking email and domain verification. Use `ALIAS`/`ANAME` flattening or apex `A`/`AAAA` records instead.
Source Context: Domain DNS configuration pointing root domain to a cloud load balancer
Evidence: DNS resolvers reject or misroute `MX` and `TXT` lookups when a `CNAME` is present at the zone apex.
