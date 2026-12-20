# Candidate: BottomSheetDialogFragment Memory Leak

Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Creating a strong reference to the parent host context inside a BottomSheetDialogFragment outlives the dialog dismissal.
Source Context: Passing host context as a constructor parameter to a bottom sheet for callback invocation.
Evidence: LeakCanary flags the host context as leaked after the bottom sheet is dismissed and the host activity is finished.
