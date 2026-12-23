# Candidate: Single-Slot Autosave Overwriting Safe Checkpoint

Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Writing every autosave event to one default slot allows a soft-locked or corrupted state to overwrite the player's last recoverable checkpoint on the next trigger. Rotate at least two rolling autosave slots alongside one manual restore point before irreversible progression gates.
Source Context: Interactive game progression loop using automatic checkpoint persistence
Evidence: NIST reliability and recovery guidance recommends maintaining multiple backup generations to recover from corrupted state.
