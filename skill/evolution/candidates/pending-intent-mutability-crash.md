# Candidate: Pending Intent Mutability Crash
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Creating a PendingIntent without FLAG_IMMUTABLE or FLAG_MUTABLE on API 31+ triggers IllegalArgumentException. Fix: Explicitly specify PendingIntent.FLAG_IMMUTABLE for notification intents unless mutation by the receiver is required.
Source Context: Constructing an intent for a push notification action in a background service.
Evidence: java.lang.IllegalArgumentException: ... must specify either FLAG_IMMUTABLE or FLAG_MUTABLE
