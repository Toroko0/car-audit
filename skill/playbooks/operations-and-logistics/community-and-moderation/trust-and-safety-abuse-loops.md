---
id: operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [trust-and-safety, anti-abuse, raids, phishing, security]
file_types: ["*.json", "*.yaml", "*.yml", "*automod*", "*rules*", "*runbook*"]
---
# Domain Playbook: Trust and Safety Abuse Loops

*Covers: Coordinated raids, phishing/impersonation scams, sockpuppet sybil attacks, mass-report abuse, and automated anti-spam loops.*

## Map
- **Attack Surface & Entry Vectors:** Map every unauthenticated or low-friction vector: account signup, invite links, DMs, profile bios/links, file uploads, and webhook/bot integrations.
- **Rate Limits & Velocity Triggers:** Verify progressive rate limiting, join-velocity circuit breakers (raid mode), and age/trust-tier gating before posting links, images, or DMs.
- **Impersonation & Phishing Controls:** Check display-name spoofing guards (homoglyphs/staff prefixes), domain blocklists, and safe link-preview handling.
- **Human-in-the-Loop Override:** Confirm automated spam/abuse classifiers route uncertain or high-impact bans to fast human review rather than permanent silent account deletion.
- **Feedback Loop & Adversarial Learning:** Trace how newly discovered scam patterns (crypto drainers, fake support bots, AI spam) update regex/classifier rules within `< 30 minutes`.

## Simulate
- **500-Bot Raid Injection Drill:** Simulate 500 fresh accounts joining via an expired-never public invite link within 120 seconds and posting obfuscated phishing links (`examp1e.com` or zero-width spaces): verify auto-lockdown (`Raid Mode`), invite pause, and bulk purge in `< 3 clicks`.
- **Adversarial Evasion Test:** Mutate a banned scam phrase using Unicode homoglyphs (`а` Cyrillic vs. `a` Latin), zero-width joiners, spaced letters, or image-only QR codes: check whether naive exact-match regex catches it or relies on image/link-domain/new-account trust gating.
- **False-Positive Collateral Check:** Run new anti-spam filters against 50 legitimate newcomer posts (e.g., sharing a GitHub gist, StackOverflow link, or non-English script): ensure false-positive mute rate stays `< 2%` with instant mod unflagging.
- **Mass-Report Weaponization Simulation:** Simulate 15 coordinated accounts reporting a benign user's post in 5 minutes: verify auto-hide triggers *review queue priority*, never an automatic permanent ban without human verification!
- **Staff-Account Compromise Blast Trace:** Assume 1 moderator account is phished: verify 2FA hardware/app enforcement, session revocation, audit log alerts on bulk bans/role changes, and zero irreversible nuke permissions on regular mods.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Auto-ban on mass report threshold | 10 reports trigger immediate permanent ban | Coordinated harassers weaponize safety bots to silence critics and mods |
| Naive exact-word blocklist | Filter blocks exact ASCII word `airdrop` | Scammers bypass in 10 seconds with `a.i.r.d.r.o.p` or screenshot text |
| Uncapped permanent invite links | Public invite URL shared on social media never expires | Raid bots swarm community weeks later with zero join-throttle protection |
| Image-link blindness on new users | Text links blocked, but image/PDF uploads open to Day-0 accounts | Phishers post QR-code scam banners bypassing URL scanners |
| Zero hardware/app 2FA for mods | Volunteer mods use password-only logins | One phished mod account deletes channels or posts official-looking scam links |
| Silent shadowban without appeal | Legitimate user caught by buggy heuristic gets zero notice | Innocent members leave confused; public complaints accuse platform of bias |
| Slow manual cleanup during raid | Mods delete spam messages one by one | Exhausted mods miss hidden scam posts left behind in old threads |

## Edge Cases
- **Sleeper-cell aged accounts:** Attacker creates 100 accounts, lets them sit idle for 90 days to bypass "account age < 7 days" filters, then activates all 100 simultaneously.
- **Legitimate viral spike mistaken for raid:** Influencer shouts out community; 800 real newcomers join in 10 minutes and get mass-banned by rigid join-velocity rules.
- **Cross-channel DM harvesting:** Attacker scrapes member list silently without ever posting publicly, then blasts phishing DMs externally.
- **Compromised legitimate veteran account:** Long-time trusted member's account gets token-steolen and posts malware `.zip` in `#showcase`.
- **CSAM / imminent self-harm / legal subpoena:** High-severity content requiring immediate preservation/reporting protocol rather than casual deletion and chat banter.

## Personas
- **Coordinated Raid Operator:** Deploys 200 fresh accounts with rotating IPs and Unicode-obfuscated scam links; tests circuit breakers and bulk cleanup.
- **Social-Engineering Impersonator:** Clones founder's avatar and display name (`Alex | Admin [OFFICIAL]`) to DM newcomers; tests homoglyph/name guards.
- **Weaponized Mass-Reporter:** Mobilizes 20 sockpuppets to report a target user's harmless comment; tests human-gate vs. auto-ban separation.
- **Legitimate Viral Newcomer (False Positive):** Joins during a launch spike and posts a helpful GitHub repo link; tests collateral damage and fast appeal.
- **Trust & Safety On-Call Lead:** Responds at 01:00 to a compromised mod account or viral raid; tests 1-click lockdown, 2FA enforcement, and audit rollback.

## Line-Level & Implementation Checks
- **Moderator 2FA Enforcement:** Verify role/security config requires hardware or TOTP `2FA` for every moderator and administrator account.
- **Day-0 Trust-Tier Gating:** Confirm accounts below minimum age/trust tier cannot post external links, QR-bearing images, PDFs, or unsolicited DMs.
- **Unicode NFKC Normalization:** Check text/regex filter pipeline normalizes input (`NFKC` + strip zero-width chars `U+200B..U+200D`, `U+FEFF`) before blocklist matching.
- **No Auto-Permaban on Mass Reports:** Verify automod config routes mass-report spikes to `human_review_queue` or temporary hide—never automatic permanent account ban.
- **Raid Circuit Breaker & Bulk Purge:** Confirm `join_velocity` trigger auto-pauses public invites and supports bulk purge by `[join_start, join_end]` timestamp window.
- **Expiring Public Invite Caps:** Check invite link settings for explicit `max_age` or `max_uses` (zero uncapped permanent public invites without raid protection).
- **Scoped Mod Blast Radius:** Verify standard moderator roles cannot bulk-delete channels, export member lists, or purge > 100 messages without senior/admin confirmation.

## Verification Commands
```bash
# Detect dangerous auto-ban-on-report rules or unfinished placeholders in automod configs
rg -n "auto_ban|autoban|perm_ban|TBD|TODO" *automod* *rules* *runbook* *.json *.yaml 2>/dev/null || true

# Verify regex/filter scripts apply Unicode NFKC normalization before matching
rg -n "NFKC|unicodedata\.normalize" *automod* *rules* *.py *.js *.ts 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require `2FA` for every moderator/admin role, restrict media/link posting for Day-0 accounts by trust tier, and never wire mass-report counts directly to automated permanent bans.
- Normalize Unicode (NFKC + strip zero-width chars) before text matching and pair raid circuit-breakers with 1-click bulk purge by join-window timestamp.
- **Automated Suspension Triggered by Unweighted Mass Reports**: When a trust-and-safety pipeline auto-suspends accounts solely on raw report count without weighting reporter age or coordinated brigading signals, bad actors weaponize mass reporting; require human review or brigading-adjusted thresholds before hard bans.
- **Automated Bans From Raw Report Count Brigading**: Triggering automatic account suspensions based purely on raw report volume allows coordinated brigades to weaponize moderation against legitimate members. Weight reports by reporter trust score and require human review before permanent bans.
- **Sybil Attack Disposable Email Domain Bypass**: When mitigating automated account creation abuse loops, validating email domain syntax without checking dynamic disposable email provider lists allows attackers to generate thousands of bot accounts; integrate real-time disposable email verification APIs.
- Rate-limit identical cross-channel URLs and require brief account age checks before permitting image or link uploads in public showcase rooms. Unrestricted posting lets spam bots carpet-bomb every channel in seconds.
- Scanning only public channels overlooks lookalike admin accounts sending phishing links privately via direct messages. Pin clear notices that staff never DM payment or login requests and offer one-click report bots.
- Pre-configure automated raid-mode circuit breakers that pause new-member link posting and enable slow-mode whenever join velocity spikes unexpectedly. Relying purely on manual moderation leaves channels flooded during overnight bot raids.
- Notify new posters transparently when automated spam rules hold a message for moderator review rather than hiding posts silently with zero feedback. Opaque shadowbans alienate genuine newcomers who assume the platform is broken.
- Allowing freshly registered idle accounts to bypass initial cooldown timers purely by aging passively lets automated farms stockpile aged sleeper profiles for synchronized spam bursts. Gate elevated posting privileges on genuine verified activity signals rather than elapsed account age alone.
- Operating moderation appeal forms without publishing expected response windows drives suspended members to create duplicate alt accounts out of frustration; display explicit SLA timelines and send automated queue confirmation emails.
- Issuing bans solely on username or single email lets abusive accounts immediately respawn behind new addresses to keep harassing members. Correlate recent signup signals and apply graduated account-creation friction.
- Applying strict per-IP registration or posting caps without factoring account reputation and secondary signals locks out entire universities, conferences, or corporate offices sharing one NAT gateway. Combine IP throttling with device checks and verified-account exemptions.
- Auto-suspending accounts purely when raw user-report counts cross a fixed threshold lets coordinated brigades silence legitimate members. Weight reports by reporter trust score and unique historical diversity, and route threshold spikes to human triage rather than instant takedown.
- Protecting public community forms strictly with IP rate limits misses slow rotating bots that fill every visible input indiscriminately. Add a hidden honeypot field alongside server-side checks.
- Routing benign spam alongside imminent harm or impersonation reports in one flat queue buries urgent incidents during traffic spikes. Segment intake into severity tiers with explicit response SLAs.
- Throttling suspected spam bursts silently without routing repeat offenders to human review lets coordinated accounts probe exact thresholds and evade blocks; pair automated rate limits with anomaly alerts and progressive cooldowns.

- Combine server verification gates (email/age/10-minute wait) with AutoMod mention/spam block rules and rehearsed emergency actions to pause invites and non-friend DMs during sudden join spikes; relying on a single static gate lets coordinated raids bypass onboarding.
- Enforcing anti-spam posting quotas on a fixed daily UTC reset lets coordinated attackers send twice the intended volume by splitting bursts immediately before and after midnight. Replace fixed calendar-window counters with sliding-window rate limits and adaptive cooldowns.
- Leaving direct messages enabled by default for newly created accounts lets coordinated scammers reach members privately while evading public channel content scanners. Set direct messages to restricted by default until accounts pass minimum tenure and trust checks.
- Applying a single-language exact-substring moderation filter globally flags benign words in other languages and triggers automated suspensions. Scope automated keyword rules by detected message locale and route ambiguous cross-language matches to human review before penalizing accounts.
- When moderation workflows unban a falsely flagged account without restoring removed posts, role badges, or trust-score history, legitimate users stay silently throttled by downstream spam filters. Implement an atomic appeal-reversal action that reverts every side effect applied during the automated hold.
- Rewarding moderation reviewers strictly on average time to clear abuse reports incentivizes bulk auto-dismissals of complex harassment or impersonation tickets; track appeal reversal rates and sampled QA audits alongside response speed.
- Pairing aggressive suspicious-activity account locks with mandatory email re-verification traps users whose corporate relays delay or quarantine verification links. Provide an alternative recovery channel and cap automated lock retries.
- When anti-spam counters reset sharply on the top of each minute or hour, automated abusers can double the intended posting cap by bursting right before and after the reset; use sliding-window or token-bucket limits layered with account trust signals.
- Storing raw IP addresses and personal identifiers inside ban-evasion logs indefinitely violates regional data-minimization and erasure rules. Hash or pseudonymize evasion signals separately with strict retention expiry windows documented in policy.
- When a false-positive suspension is reversed on appeal without rolling back the underlying risk score, innocent accounts remain quietly rate-limited or prioritized for future automated bans. Make appeal reversals atomically restore account state, clear penalty counters, and log the rollback event.
- Leaving moderation appeal tickets with an omitted escalation timeout causes automated account bans to expire silently as upheld without human review. Require explicit reviewer ownership and an automated escalation SLA before closing any contested enforcement action.
- Evaluating new-account cooldowns with local calendar days instead of UTC elapsed duration lets bots registered just before midnight bypass 24-hour posting restrictions within minutes. Compute trust-age thresholds strictly from monotonic UTC timestamps.
