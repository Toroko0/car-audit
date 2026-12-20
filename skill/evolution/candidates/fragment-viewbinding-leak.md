# Candidate: Fragment ViewBinding Leak
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Holding a strong reference to a ViewBinding in a Fragment after onDestroyView leaks the entire view hierarchy. Fix: Nullify the binding reference in onDestroyView or use a lifecycle-aware property delegate.
Source Context: Initializing ViewBinding in onCreateView and retaining it for lazy UI updates.
Evidence: LeakCanary detects leaked views originating from a destroyed fragment still attached to the binding field.
