# Candidate: Threat Modeling Boundary Drift Prevention
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Untracked data flow modifications invalidate trust boundaries; require architectural threat model diffs on every PR affecting trust domains.
Source Context: rapid feature iteration introducing unverified service endpoints
Evidence: New internal microservice bypassed perimeter API gateway authentication checks
