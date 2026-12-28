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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Break the Circular Recovery Loop**: Never store the password manager's master passphrase, secret key, or 2FA recovery codes *solely* inside the vault or on the single phone it unlocks—keep a printed copy in a secure physical safe.
- **Carrier Port-Freeze Before Anything Else**: Adding a carrier account PIN and number-transfer lock neutralizes the #1 vector for SMS 2FA takeovers in under 10 minutes.
- **Primary Email Account Protected Only by SMS Two-Factor**: When a primary email or password-manager account relies on SMS codes for two-factor authentication, SIM-swap attacks expose every linked account; switch critical accounts to hardware keys or app-based TOTP.
- **Password Manager Setup Without Offline Emergency Recovery Kit**: When a user stores every credential inside an encrypted password manager without printing the master recovery key for a physical safe, forgetting the master password locks out all accounts permanently; store one printed recovery sheet offline.
- **Password Manager Emergency Access Key Loss**: Storing all credentials in a password manager without storing physical offline emergency kit keys risks permanent lockout. Write physical master password emergency access kits and store in fireproof storage.
- **SMS Two-Factor Authentication Exposed to SIM Swaps**: Relying on SMS codes as the primary two-factor authentication method for primary email, banking, or password managers leaves accounts vulnerable to SIM-swap attacks. Upgrade critical accounts to hardware security keys or app-based TOTP.
- Review and prune unused browser extensions twice a year because abandoned extensions change ownership and request broad page-read permissions silently. Minimal extension footprints lower credential-theft exposure cleanly.
- Generate unique random passwords for every account inside a password manager rather than adding small numeric suffixes to a base phrase. Credential-stuffing scripts mutate common patterns automatically across breached sites.
- Modifying a single memorized password formula with website suffixes offers trivial protection against attackers who spot the pattern in breached dumps. Generate fully random unique strings inside a password manager.
- Entering real biographical answers for legacy account-recovery questions exposes accounts to simple social-engineering resets. Treat security answers as secondary passwords stored randomly inside a password manager.
- Saving two-factor backup codes inside the same password vault that requires that second factor creates an unrecoverable lockout after phone loss. Store encrypted recovery codes offline in a separate physical location.
- Storing every credential inside a locked password manager without printing a sealed master recovery sheet locks families out of critical accounts after an accident; print an offline emergency recovery kit stored in a fire-safe box.
- Reusing memorable passwords across minor retail sites and primary email or banking logins lets a single credential-stuffing breach unlock sensitive accounts everywhere. Generate unique random passwords per site inside a dedicated password manager with phishing-resistant MFA on critical logins.
- Store an emergency recovery sheet containing your password manager master passphrase and secret key inside a locked physical safe separate from daily devices. Losing a sole trusted device without offline backup keys locks out all accounts permanently.
- Enabling app-based two-factor authentication on a single phone without archiving offline recovery codes or registering a backup security key locks owners out permanently upon device loss or factory reset. Export one-time recovery codes into encrypted offline storage whenever enabling MFA.
- Replace SMS-based two-factor authentication on email, banking, and password-manager accounts with hardware security keys or authenticator apps, and store printed recovery codes offline. Phone-number hijacking bypasses text-message codes remotely without physical device access.
- Reusing identical weak passwords across minor retail sites exposes primary banking and email logins whenever a small forum leaks credentials; generate unique random passwords inside a dedicated manager for every login without exception.
- Sending shared Wi-Fi, utility, or account passwords inside standard chat messages keeps permanent plaintext copies in searchable history. Use built-in password manager sharing links or expiring shares.
- Keeping primary accounts signed in and autofilled inside a shared household browser profile lets any local user reset passwords effortlessly. Separate OS accounts and use an auto-locking password manager.
- Relying on SMS text codes for primary email and financial account two-factor auth leaves accounts vulnerable to SIM-swap hijacking; upgrade high-value logins to hardware security keys or authenticator apps with offline backup codes.
- Using SMS text codes as the sole second factor on critical email and financial logins remains vulnerable to carrier SIM-swap hijacking. Upgrade primary accounts to hardware security keys or authenticator apps.
- Rotating one base password by changing trailing digits or symbols across accounts provides no defense once any single breach exposes the pattern. Generate unique random passwords per site in a password manager and enable phishing-resistant hardware or app-based multi-factor authentication.
- Saving two-factor backup recovery codes exclusively inside the encrypted password vault they protect leaves you permanently locked out if master credentials or authenticator devices are lost simultaneously. Print one offline paper copy stored securely in a locked home safe separate from daily carry devices.
- Relying strictly on SMS text-message codes for banking or primary email logins leaves accounts exposed to social-engineered SIM-swap attacks targeting telecom support. Upgrade critical accounts to hardware security keys, passkeys, or authenticator apps and place a carrier port-out lock on mobile lines.

- Protect email, banking, and password-manager accounts with FIDO2/WebAuthn hardware keys or passkeys instead of SMS or voice one-time codes; domain-bound cryptography stops adversary-in-the-middle phishing and eliminates SIM-swap takeover risk.
- Generating 64-character random passwords for legacy portals that silently truncate input at 16 or 20 characters creates login mismatches and false entropy assumptions. Test accepted password length during setup and record the site limit inside the vault entry.
- Leaving automated OS cloud backup enabled with default settings can copy screenshots of two-factor recovery codes, seed phrases, or exported password CSVs into unencrypted cloud folders. Exclude sensitive folders from auto-sync and delete temporary credential exports immediately after import.
- Updating an account password after a suspected breach leaves existing session cookies and refresh tokens valid on attacker devices for days or weeks. Trigger global sign-out across all devices and revoke authorized third-party app tokens immediately after rotating the password.
- When personal passwords, authenticator seeds, or recovery codes are saved inside a corporate-managed browser profile or laptop, sudden offboarding wipes access to private financial and email accounts. Keep personal identity credentials strictly on personal hardware with an offline recovery sheet stored separately.
- When users change a compromised password without triggering global session revocation, existing refresh tokens on lost or stolen phones stay signed in indefinitely. Explicitly sign out all active sessions and revoke third-party app tokens immediately after rotating credentials.
- Leaving the password manager clipboard clear option disabled exposes copied secrets to every background app and synced device long after sign-in completes. Enable automatic clipboard clearing after thirty seconds and prefer direct autofill over manual copy-paste.
- Leaving secondary email, banking, or backup accounts untouched past provider inactivity limits triggers automatic archival or permanent deletion of recovery channels. Maintain a semi-annual login checklist and keep recovery contacts active for critical vaults.
- When biometric unlock silently becomes the sole daily sign-in habit, users forget their password manager master passphrase until an OS update or device wipe forces manual entry; run a monthly manual master-passphrase recall check and keep a sealed offline recovery sheet separate from daily devices.
