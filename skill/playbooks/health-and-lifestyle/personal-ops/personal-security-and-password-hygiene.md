---
id: health-and-lifestyle/personal-ops/personal-security-and-password-hygiene
pillar: health-and-lifestyle
subdomain: personal-ops
tags: [security, passwords, 2fa, privacy, recovery]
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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Break the Circular Recovery Loop**: Never store the password manager's master passphrase, secret key, or 2FA recovery codes *solely* inside the vault or on the single phone it unlocks—keep a printed copy in a secure physical safe.
- **Carrier Port-Freeze Before Anything Else**: Adding a carrier account PIN and number-transfer lock neutralizes the #1 vector for SMS 2FA takeovers in under 10 minutes.
