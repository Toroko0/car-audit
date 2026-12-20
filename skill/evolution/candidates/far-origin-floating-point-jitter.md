# Candidate: Far Origin Floating Point Jitter
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Placing game objects millions of units away from the world origin (0,0,0) causes severe vertex jitter and animation tearing due to 32-bit floating-point precision loss. Fix: Implement a 'floating origin' system that recenters the world coordinate space around the player when they travel too far.
Source Context: building an open-world space exploration game where players travel between distant planets.
Evidence: The player's spaceship models start shaking violently and geometry tears when arriving at the edge of the solar system.
