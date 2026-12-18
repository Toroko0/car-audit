# Candidate: Missing Foreground Service Type Exception
Target: playbooks/technology/software/push-notifications-and-lifecycle.md
Rule: Starting a foreground service on API 34+ without specifying a valid type throws MissingForegroundServiceTypeException. Fix: Declare the specific oregroundServiceType in AndroidManifest.xml and pass it to startForeground().
Source Context: Creating a background music player or ongoing location tracker service.
Evidence: android.app.MissingForegroundServiceTypeException: Starting FGS without a type specified.
