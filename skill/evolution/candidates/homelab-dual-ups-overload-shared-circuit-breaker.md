# Candidate: Dual UPS Redundant Feeds on Shared Circuit Breaker Still Single-Point Fail
Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Plugging both redundant server PSU inputs into two separate UPS units on the same wall branch circuit still drops both feeds on a single breaker trip. Route A and B power feeds to independent branch circuits or phases and verify failover load stays below breaker rating.
Source Context: Rack-mounted homelab server cluster with dual-PSU power redundancy
Evidence: A single overloaded branch breaker trip shuts down both UPS AC inputs simultaneously and drains batteries until total rack outage.
