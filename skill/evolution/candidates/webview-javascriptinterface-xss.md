# Candidate: WebView JavascriptInterface XSS
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Adding a @JavascriptInterface to a WebView without enabling Safe Browsing or restricting origins allows malicious scripts to execute native Java code. Fix: Only add Javascript interfaces to trusted first-party content and enable setSafeBrowsingEnabled(true).
Source Context: Embedding a third-party advertisement or dynamic web content inside a native app.
Evidence: Cross-Site Scripting (XSS) in the loaded HTML invokes the exposed Android object to steal local credentials.
