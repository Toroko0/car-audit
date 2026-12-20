# Candidate: EncryptedSharedPreferences Clear Key Corruption
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Calling clear() on EncryptedSharedPreferences on some Android API levels can corrupt the underlying Keystore keys, breaking future access. Fix: Iteratively remove individual keys instead of calling clear().
Source Context: Implementing a user logout function that clears all locally stored sensitive session data.
Evidence: Subsequent writes or reads throw KeyStoreException or GeneralSecurityException due to missing or corrupted master keys.
