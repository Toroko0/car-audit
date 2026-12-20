# Candidate: ViewModel SavedState Process Death
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: ViewModel fields not backed by SavedStateHandle are lost across process death, causing crashes on resume. Fix: Persist required state variables in SavedStateHandle instead of standard mutable properties.
Source Context: Restoring navigation state after the app is killed by the system while in the background.
Evidence: NullPointerException on variables that were initialized before process death but not saved or restored.
