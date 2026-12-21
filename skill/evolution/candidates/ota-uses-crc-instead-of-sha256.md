# Candidate: Firmware OTA Checksums Verify MD5 Instead of Modern SHA-256 Hashes
Target: playbooks/technology/hardware-and-robotics/iot-connectivity-and-ota.md
Rule: Use collision-resistant SHA-256 digests paired with asymmetric digital signatures when authenticating OTA firmware images inside embedded bootloaders. Legacy checksums like CRC32 or MD5 detect accidental corruption only—not tampering.
Source Context: Connected sensor firmware checking downloaded binary integrity solely with CRC32
Evidence: Security review upgraded verification to SHA-256 plus hardware-pinned public keys cleanly.
