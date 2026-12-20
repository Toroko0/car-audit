# Candidate: Notification Permission Rationale
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Requesting POST_NOTIFICATIONS permission on API 33+ without checking rationale can result in permanent silent denials. Fix: Check shouldShowRequestPermissionRationale and provide in-context education before requesting the permission again.
Source Context: Onboarding flow requesting push notification permissions blindly on every app startup.
Evidence: Permission dialog does not appear because the system auto-denied the request after a previous dismissal.
