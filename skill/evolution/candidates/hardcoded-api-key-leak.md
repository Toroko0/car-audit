# Candidate: Hardcoded API Key Leak
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Hardcoding sensitive API keys or signing secrets directly inside Kotlin string constants allows attackers to extract secrets via APK decompilation (jadx/apktool). Fix: Store secrets in native C/C++ libraries via NDK or inject them securely at build time via environment variables and Gradle BuildConfig.
Source Context: configuring third-party payment SDK credentials in an Android app.
Evidence: Reverse engineers extract the production Stripe secret key directly from the decompiled Constants.kt file inside the published APK.
