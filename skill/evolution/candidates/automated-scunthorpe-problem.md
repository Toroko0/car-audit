# Candidate: Automated Scunthorpe Problem
Target: playbooks/operations-and-logistics/community-and-moderation/_index.md
Rule: Using naive substring matching for profanity filters inadvertently bans legitimate words containing the string (e.g., banning 'bass' or 'classic'). Fix: Implement strict word-boundary tokenization (\b) or use a semantic NLP classifier that understands context.
Source Context: launching an automated chat filter in a global multiplayer game.
Evidence: Hundreds of users are auto-banned for discussing 'assassins', leading to massive customer support backlog and community backlash.
