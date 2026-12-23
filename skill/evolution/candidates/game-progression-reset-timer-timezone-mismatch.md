# Candidate: Progression Reset Timers Assuming One Timezone or Fixed Offset

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: When daily or weekly reward resets rely on local server time without UTC normalization or daylight-saving handling, players across regions miss reset windows or receive duplicate claims. Anchor all progression cycle timestamps in UTC and compute rollover intervals using monotonic elapsed duration.
Source Context: live-service progression loop scheduling daily and weekly reset windows
Evidence: MDN UTC date documentation advises UTC timestamps to avoid local timezone and DST rollover drift
