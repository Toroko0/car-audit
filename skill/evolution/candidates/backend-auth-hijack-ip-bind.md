# Candidate: Static IP Binding Risk
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Avoid strictly binding session cookies to a single IP address, as mobile users frequently jump between cellular and WiFi networks, destroying UX.
Source Context: High-security session configuration
Evidence: Mobile app users were forced to log in 15 times a day because walking out of their house switched them from WiFi to 5G, changing their IP.
