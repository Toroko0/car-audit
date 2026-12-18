# Candidate: Venue Wi-Fi IP Exhaustion
Target: playbooks/operations-and-logistics/events-and-travel/trade-shows-and-conferences.md
Rule: Relying on a venue's default /24 subnet (254 IPs) for a public conference network causes silent connection drops when attendee device counts exceed the pool. Fix: Pre-negotiate a /21 or /20 DHCP scope with the venue IT and enforce short 1-hour lease times.
Source Context: managing IT infrastructure for a 500-person developer conference.
Evidence: Attendees report 'Connected without internet' because their devices cannot lease an IP address from the exhausted pool.
