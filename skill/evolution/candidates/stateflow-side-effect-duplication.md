# Candidate: StateFlow Side Effect Duplication
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Collecting StateFlow immediately processes its initial/latest value, which can trigger duplicate side-effects (e.g., navigation) on recomposition. Fix: Use SharedFlow without a replay cache or consume events via a wrapper for one-off side effects.
Source Context: Triggering a success toast message from a ViewModel after an API call completes.
Evidence: The success toast appears multiple times, especially after rotating the screen or navigating back.
