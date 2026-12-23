# Candidate: LiveOps Seasonal Reset Timezone Boundary Cliff

Target: playbooks/technology/games-and-interactive/ttrpg-campaigns-and-liveops.md
Rule: Scheduling episodic event resets using a single local clock without UTC timestamps cuts off players in distant time zones before advertised deadlines and breaks daylight-saving transitions. Publish all campaign reset windows in ISO-8601 UTC with automatic local display conversion.
Source Context: Distributed tabletop and online game group running timed seasonal campaign events
Evidence: RFC 3339 specifies explicit UTC offset formatting to eliminate ambiguity across regional clocks and daylight-saving transitions.
