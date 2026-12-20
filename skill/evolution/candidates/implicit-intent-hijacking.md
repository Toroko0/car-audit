# Candidate: Implicit Intent Hijacking
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Broadcasting sensitive data using implicit Intents without restricting the target package name allows malicious third-party apps to register matching Intent filters and intercept data. Fix: Use explicit Intents specifying the target component class or restrict implicit Intents using setPackage().
Source Context: passing user authentication tokens between components in a multi-app suite.
Evidence: A rogue background app intercepts the implicit Intent broadcast, capturing the user's OAuth access token.
