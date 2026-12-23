# Candidate: LiveOps Event Parsing Fails Across Locales

Target: playbooks/technology/games-and-interactive/ttrpg-campaigns-and-liveops.md
Rule: Parsing ambiguous numeric event dates without an explicit standard format misassigns seasonal start windows across player regions. Always serialize and parse schedule timestamps in explicit ISO 8601 format with UTC offsets.
Source Context: multi-region seasonal tabletop campaign schedule
Evidence: ECMAScript Intl and RFC 3339 timestamp formatting specifications confirm unambiguous day-month ordering requires explicit ISO 8601 strings.
