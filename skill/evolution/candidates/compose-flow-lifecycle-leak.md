# Candidate: Compose Flow Lifecycle Leak
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Collecting a Flow in Compose using collectAsState without lifecycle awareness can cause background resource leaks. Fix: Use collectAsStateWithLifecycle() to safely suspend collection when the UI is not visible.
Source Context: Observing a continuous stream of location updates from a ViewModel in a Compose screen.
Evidence: The Flow continues to emit and process data even when the app is in the background, leading to battery drain.
