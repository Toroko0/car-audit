# Candidate: AGP 9 packageScope Masks Missing R8 Keep Rules for Bridges and Dynamic Lookups

Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Treat AGP 9 `optimization { packageScope = setOf("androidx.**", "kotlin.**", "kotlinx.**") }` as a false-green R8 signal for app-package code; explicitly verify `-keepclassmembers` rules for every `@JavascriptInterface` class and `res/raw/keep.xml` (or direct `R.string.*` references) for `getIdentifier()` string lookups before expanding scope.
Source Context: Hybrid Android WebView app using Gradle AGP 9 gradual optimization with multiple JavaScript bridge classes and dynamic resource lookup.
Evidence: Release configuration omitted keep rules for newly added `@JavascriptInterface` classes and had no `res/raw/keep.xml` for `getIdentifier()` lookups; both silently pass while `packageScope` shields app code but break once full R8/resource shrinking is enabled.
