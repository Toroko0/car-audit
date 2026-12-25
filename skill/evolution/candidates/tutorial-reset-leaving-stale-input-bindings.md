# Candidate: Restarting Onboarding Level Without Resetting Prompt Flags

Target: playbooks/technology/games-and-interactive/level-design-and-onboarding.md
Rule: When a player restarts an introductory stage mid-way through, un-cleared hint flags prevent control prompts from reappearing and leave the player stuck on blocked actions. Reset every onboarding state flag and trigger collider atomically whenever the tutorial scene reloads.
Source Context: Interactive game onboarding stage supporting player restarts during first-session play.
Evidence: Quality assurance practices for interactive software require complete state resets on scene reload to prevent deadlocks.
