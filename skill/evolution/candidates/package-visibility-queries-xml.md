# Candidate: Package Visibility Queries XML
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Querying external apps via PackageManager.getPackageInfo or intents on API 30+ returns null without manifest declarations. Fix: Add a <queries> element in AndroidManifest.xml specifying the target package names or intent signatures.
Source Context: Checking if a specific third-party app is installed before launching an intent.
Evidence: ActivityNotFoundException thrown when calling startActivity, despite the target app being installed.
