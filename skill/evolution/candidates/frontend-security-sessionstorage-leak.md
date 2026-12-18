# Candidate: SessionStorage Multi-Tab Leak
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Be aware that `sessionStorage` is strictly scoped to a single tab. Do not use it for state that must securely sync or authenticate across multiple open tabs.
Source Context: Multi-tab checkout flow
Evidence: The user logged in on Tab A, but Tab B remained unauthenticated and threw errors because `sessionStorage` did not share the token.
