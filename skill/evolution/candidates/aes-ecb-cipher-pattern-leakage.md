# Candidate: AES ECB Cipher Pattern Leakage
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Encrypting structured sensitive data using AES in Electronic Codebook (ECB) mode reveals underlying visual and structural patterns of the plaintext. Fix: Use AES in Galois/Counter Mode (AES-GCM) or Cipher Block Chaining (CBC) with a cryptographically secure random Initialization Vector (IV).
Source Context: encrypting sensitive user profile database fields at rest.
Evidence: Security auditor demonstrates that encrypting a bitmap image with AES-ECB preserves the visual outline of the image in the ciphertext.
