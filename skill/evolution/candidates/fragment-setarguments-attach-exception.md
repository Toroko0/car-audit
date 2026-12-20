# Candidate: Fragment SetArguments Attach Exception
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Calling Fragment.setArguments() after the fragment is attached to the FragmentManager throws an IllegalStateException. Fix: Pass arguments during instantiation via the 
ewInstance pattern or use FragmentFactory.
Source Context: Updating fragment state dynamically by re-setting its arguments Bundle after a network response.
Evidence: java.lang.IllegalStateException: Fragment already active and state has been saved.
