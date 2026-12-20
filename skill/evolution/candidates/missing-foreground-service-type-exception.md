# Candidate: Missing Foreground Service Type Exception
Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Starting a foreground service on API 34+ without specifying a valid type throws MissingForegroundServiceTypeException. Fix: Declare the specific 
Source Context: Creating a background music player or ongoing location tracker service.
Evidence: android.app.MissingForegroundServiceTypeException: Starting FGS without a type specified.
