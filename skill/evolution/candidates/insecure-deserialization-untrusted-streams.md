# Candidate: Insecure Deserialization Untrusted Streams
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Avoid deserializing untrusted byte streams using native object deserializers or pickle modules to prevent remote code execution via object injection.
Source Context: Backend worker processing serialized RPC message payloads
Evidence: The worker service accepted unauthenticated pickle byte streams from a message queue, allowing attackers to execute arbitrary system commands via crafted serialized objects.
