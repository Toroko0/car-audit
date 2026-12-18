# Candidate: Unpinned Network Security Config
Target: playbooks/technology/software/mobile/android.md
Rule: Omitting Network Security Config SSL certificate pinning allows attackers using user-installed root CA certificates to execute Man-In-The-Middle (MITM) attacks. Fix: Declare explicit <pin-set> hashes for target API domains inside es/xml/network_security_config.xml.
Source Context: securing API communications for a mobile banking application.
Evidence: A proxy tool (like Charles or Burp Suite) decrypts all HTTPS API traffic on a rooted device by installing a custom user CA certificate.
