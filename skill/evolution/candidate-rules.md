# Candidate Rules (Staging Inbox) 

Newly observed generalized failure classes (`Hits: 1`) wait here until an independent audit with a **different `Source Context`** confirms they recur (`Hits >= 2`), at which point `modes/retro-mode.md` promotes them into the target file. 

- **ID Convention:** Sequential `CR-01`, `CR-02`, ... (never reuse deleted IDs). 
- **Hard Cap:** ≤ 30 entries (prune oldest non-recurring `Hits: 1` entries if full). 

| ID | Hits | Signal | Source Context | Generalized Rule | Target File | Last Seen |
|---|---|---|---|---|---|---|
| CR-01 | 1 | StrongBoxUnavailableException on Keystore init | Android App | Purge partial key alias before falling back to TEE AES key generation | playbooks/technology/software/mobile/native-and-cross-platform.md | 2026-12-09 |
| CR-02 | 1 | 0-byte orphan files in public gallery | Android App | Set IS_PENDING=1 during MediaStore stream writes and delete URI on failure | playbooks/technology/software/mobile/native-and-cross-platform.md | 2026-12-09 |
| CR-03 | 1 | Plaintext 2FA/Password Toast on Android 13+ Clipboard | Android App | Set ClipDescription.EXTRA_IS_SENSITIVE=true for sensitive clipboard data | playbooks/technology/software/mobile/native-and-cross-platform.md | 2026-12-09 |
