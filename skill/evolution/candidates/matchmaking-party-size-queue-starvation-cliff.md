# Candidate: Matchmaking Large Premade Party Exceeding Team Slot Parity

Target: playbooks/technology/games-and-interactive/matchmaking-and-lobbies.md
Rule: Queueing a full premade group against disconnected solo players or leaving odd party remainders causes extreme queue timeouts at low concurrency and lopsided match outcomes. Route large stacks into dedicated party buckets after a bounded wait timer and display transparent queue-time estimates before players lock in.
Source Context: Online competitive team game balancing premade squads during off-peak hours
Evidence: Verified against reliability engineering principles for bounded queues and graceful degradation.
