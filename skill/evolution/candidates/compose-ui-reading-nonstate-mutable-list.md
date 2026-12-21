# Candidate: Compose UI Capturing Mutable Non-State Values
Target: playbooks/technology/software/mobile/compose-ui-and-state.md
Rule: Mutating plain ArrayList instances stored inside remember blocks fails to notify the Compose snapshot system so UI rows remain frozen. Replace with immutable list copies inside State or SnapshotStateList.
Source Context: Jetpack Compose reactive UI state management
Evidence: Newly appended chat items do not appear until an unrelated tap forces recomposition.
