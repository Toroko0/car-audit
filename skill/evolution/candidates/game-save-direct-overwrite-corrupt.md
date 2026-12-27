# Candidate: Save File Written Directly Without Atomic Swap
Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: When writing player progress straight over the live save file, any crash mid-flush destroys hours of gameplay; write to a temporary file, flush completely, and swap atomically while keeping one rolling backup copy.
Source Context: Crash report testing simulating sudden power loss during an automatic checkpoint write
Evidence: Atomic temp-file swapping with one backup slot eliminated corrupted-save bug reports.
