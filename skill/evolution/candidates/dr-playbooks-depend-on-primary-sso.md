# Candidate: Incident DR Playbooks Assume Working Cloud Console Access During Outage
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Keep read-only break-glass recovery credentials and offline infrastructure runbooks independent of primary SSO and corporate chat providers. Outages taking down identity systems simultaneously lock responders out of recovery consoles.
Source Context: Disaster recovery drill failing when responders could not authenticate through an offline IdP
Evidence: Testing out-of-band break-glass credentials quarterly ensured engineers could reach cloud failover controls even during identity outages.
