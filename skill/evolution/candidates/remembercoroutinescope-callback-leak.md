# Candidate: RememberCoroutineScope Callback Leak
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Launching a coroutine via 
Source Context: Launching a network request from a traditional callback interface passed into a Compose screen.
Evidence: Coroutine continues executing and attempting to update UI state after the Composable has left the composition.
