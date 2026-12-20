# Candidate: Java Object Deserialization
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never accept serialized Java objects (e.g., ObjectInputStream) from untrusted client requests. Mandate JSON or Protocol Buffers for data exchange.
Source Context: Legacy Java RMI integration
Evidence: The server was compromised using the Apache Commons Collections gadget chain payload embedded in a serialized cookie.
