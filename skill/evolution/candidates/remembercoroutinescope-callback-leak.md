# Candidate: RememberCoroutineScope Callback Leak
Target: playbooks/technology/software/native-and-cross-platform.md
Rule: Launching a coroutine via ememberCoroutineScope inside a non-composable callback (like a ViewModel event listener) that outlives the UI component will leak the coroutine. Fix: Launch from the ViewModel's iewModelScope or tie to an explicit LaunchedEffect for UI-bound state changes.
Source Context: Launching a network request from a traditional callback interface passed into a Compose screen.
Evidence: Coroutine continues executing and attempting to update UI state after the Composable has left the composition.
