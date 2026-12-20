# Candidate: Activity Result Launcher Lifecycle
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Registering ActivityResultLauncher inside conditional logic or after initialization causes IllegalStateException. Fix: Always register launchers as member variables or during onCreate/onAttach before STARTED state.
Source Context: Feature flag conditional registration of permission launchers in an Android Activity.
Evidence: java.lang.IllegalStateException: LifecycleOwner is attempting to register while current state is STARTED.
