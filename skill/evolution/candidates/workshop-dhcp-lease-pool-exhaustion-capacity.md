# Candidate: Offsite Workshop Wi-Fi Exhausting Router DHCP Address Pool

Target: playbooks/operations-and-logistics/events-and-travel/workshops-and-offsite-retreats.md
Rule: Connecting laptops, phones, and tablets for 60 attendees to a standard office subnet silently exhausts a default 254-address DHCP pool and blocks new logins. Confirm venue DHCP lease capacity for at least three devices per attendee and request shorter lease durations before arrival.
Source Context: Distributed engineering team offsite venue check
Evidence: Standard Class C subnets provide only 254 usable host addresses across all connected attendee devices.
