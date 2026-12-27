---
id: health-and-lifestyle/personal-ops/personal-security-and-password-hygiene
pillar: health-and-lifestyle
subdomain: personal-ops
tags: [security, passwords, 2fa, privacy, recovery]
file_types: []
---
# Domain Playbook: Personal Security & Password Hygiene

*Covers: Password-manager architecture, phishing-resistant MFA, SIM-swap prevention, account recovery locks, device encryption, and credential-breach response.*

## Map
Audit personal security and credential plans as blast-radius-containment and recovery-resilience systems:
- **Root-of-Trust Hierarchy**: Protect the highest-blast-radius accounts first—primary email, password manager, mobile carrier PIN, bank/brokerage, and cloud OS ID (Apple/Google/Microsoft).
- **Unique High-Entropy Credentials**: Eliminate password reuse across all sites using a reputable password manager with a strong, memorized, unique master passphrase.
- **Phishing-Resistant Authentication**: Upgrade SMS-based two-factor codes to authenticator apps or hardware security keys (FIDO2/passkeys) wherever supported.
- **SIM-Swap & Carrier Hardening**: Lock mobile carrier accounts with a strong account PIN and port-freeze/number-lock so SMS recovery cannot be hijacked.
- **Lockout & Inheritance Recovery**: Store printed emergency recovery codes and hardware backup keys safely offline so losing one phone never locks out the owner permanently.

## Simulate
Run quantitative blast-radius, single-point-of-failure, and lockout drills:
- **Phone-Loss / Smash Simulation**: Assume the user's primary smartphone falls into deep water on an overseas trip tonight—can they sign into their password manager, primary email, and authenticator from a laptop or backup hardware key using offline recovery materials?
- **Primary-Email Blast-Radius Trace**: Audit what happens if an attacker compromises primary email: check if banking, crypto, cloud backups, and password reset flows rely on email alone without hardware/app 2FA.
- **Reuse & Pattern Audit**: Inspect password-manager security score / compromised-password audit; verify 0 reused passwords on financial, email, work, or government logins and replace "BaseWord+Year!" variations.
- **Hardware Backup Key Redundancy Check**: If using physical security keys (YubiKey/Titan), verify >= 2 registered keys stored in separate physical locations (1 daily carry, 1 fireproof safe/offsite).
- **Financial & Credit Freeze Verification**: Check whether credit freezes are active across major bureaus (separate from paid credit monitoring) and financial accounts use unique email aliases + transaction alerts.

## Line-Level & Implementation Checks
- **Root-Account MFA & Reuse Check**: Verify primary email, password manager, cloud OS ID, and financial logins each have `0` reused passwords and non-SMS MFA (authenticator app or `>= 2` hardware keys).
- **Circular Recovery Loop Check**: Confirm master passphrase, vault secret key, and TOTP recovery codes are NOT stored exclusively inside the vault or on the single phone they protect.
- **Carrier Port-Freeze Line**: Verify mobile carrier account has a non-default account PIN and port-out lock enabled.
- **Disk Encryption & Credit Freeze Status**: Confirm FileVault/BitLocker full-disk encryption is active on laptops and credit freezes are placed at all major bureaus.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Password Reuse Cascade | Same passphrase + suffix across 40 shopping/forum sites | One minor forum breach exposes banking, email, and work accounts |
| SMS-Only Banking 2FA | Relying on text-message codes with unlocked carrier | SIM-swap attack intercepts texts and drains accounts in minutes |
| Circular 2FA Deadlock | Password manager 2FA app lives *inside* phone needing manager | Lost/wiped phone permanently locks owner out of their own vault |
| Single Hardware Key SPOF | Registering only 1 physical security key on critical email | Dropping key on trip causes permanent or 30-day account lockout |
| Sticky-Note / Plaintext Sync | Storing recovery codes and PINs in unencrypted cloud notes | Cloud account or laptop compromise exposes every master secret at once |
| Browser-Only Unlocked Profile | Saving all bank logins in unlocked shared computer browser | Quick physical access or info-stealer malware harvests entire vault |

## Edge Cases
- **Cloud-Synced Authenticator Traps**: Using an unbacked-up local TOTP app without exporting seeds or backup recovery codes leads to total lockout on phone upgrade/reset.
- **Shared Family Devices & Kids**: Letting children install random game mods/browser extensions on the same OS user profile holding parental banking cookies risks session-token theft—isolate OS user profiles.
- **Travel Border / Theft Readiness**: Carrying full unencrypted laptop drives across high-risk travel without FileVault/BitLocker full-disk encryption and minimal travel profiles exposes entire life data on theft.
- **Legacy Recovery Questions**: Security questions like "Mother's maiden name" or "First pet" are trivially OSINT-discoverable; populate them with random password-manager-generated strings stored in the vault note.

## Personas
- **Pattern-Password Recycler**: Uses 3 slightly tweaked passwords across 90 websites.
- **Circular-2FA Trap Victim**: Keeps password-manager recovery key saved *inside* the password manager itself.
- **Phone-Only TOTP User**: Upgrades or breaks phone with zero exported TOTP seeds or printed backup codes.
- **SMS-Reliant Investor**: Holds brokerage accounts behind SMS 2FA with default carrier PIN `0000`.
- **Single-Profile Family Laptop**: Shares one admin browser profile with kids downloading unvetted extensions.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Primary Email Account Protected Only by SMS Two-Factor**: When a primary email or password-manager account relies on SMS codes for two-factor authentication, SIM-swap attacks expose every linked account; switch critical accounts to hardware keys or app-based TOTP.
- Protect email, banking, and password-manager accounts with FIDO2/WebAuthn hardware keys or passkeys instead of SMS or voice one-time codes; domain-bound cryptography stops adversary-in-the-middle phishing and eliminates SIM-swap takeover risk.
- Leaving the password manager clipboard clear option disabled exposes copied secrets to every background app and synced device long after sign-in completes. Enable automatic clipboard clearing after thirty seconds and prefer direct autofill over manual copy-paste.
- Store an emergency recovery sheet containing your password manager master passphrase and secret key inside a locked physical safe separate from daily devices. Losing a sole trusted device without offline backup keys locks out all accounts permanently.
- Using SMS text codes as the sole second factor on critical email and financial logins remains vulnerable to carrier SIM-swap hijacking. Upgrade primary accounts to hardware security keys or authenticator apps.
- Review and prune unused browser extensions twice a year because abandoned extensions change ownership and request broad page-read permissions silently. Minimal extension footprints lower credential-theft exposure cleanly.
- **Carrier Port-Freeze Before Anything Else**: Adding a carrier account PIN and number-transfer lock neutralizes the #1 vector for SMS 2FA takeovers in under 10 minutes.
- Generating 64-character random passwords for legacy portals that silently truncate input at 16 or 20 characters creates login mismatches and false entropy assumptions. Test accepted password length during setup and record the site limit inside the vault entry.
- Replace SMS-based two-factor authentication on email, banking, and password-manager accounts with hardware security keys or authenticator apps, and store printed recovery codes offline. Phone-number hijacking bypasses text-message codes remotely without physical device access.
