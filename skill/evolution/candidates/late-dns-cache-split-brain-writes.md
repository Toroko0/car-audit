# Candidate: Stale DNS Caches Splitting Cutover Traffic

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Lowering traffic switchover timeouts only on cutover morning leaves remote clients writing to the old system for hours. Lower record lifetimes forty-eight hours early and monitor old-endpoint write volume before freezing.
Source Context: Cutover postmortems analyzing divergent records created during staged domain transitions.
Evidence: Advance lifetime reduction stopped lingering writes before final reconciliation began.
