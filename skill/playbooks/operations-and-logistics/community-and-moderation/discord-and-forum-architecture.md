---
id: operations-and-logistics/community-and-moderation/discord-and-forum-architecture
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [discord, forums, community, permissions, onboarding]
file_types: ["*.json", "*.yaml", "*.yml", "*permissions*", "*channels*"]
---
# Domain Playbook: Discord and Forum Architecture

*Covers: Discord/Slack/Discourse server design, channel taxonomy, role-based permissions, onboarding verification, and searchability.*

## Map
- **Channel & Category Discipline:** Verify total visible channels stay `<= 15–20` for new members so active conversations concentrate rather than dying in 50 ghost channels.
- **Synchronous Chat vs. Indexed Forum Split:** Confirm real-time banter stays in chat while troubleshooting, Q&A, and bug threads use Forum channels or Discourse so answers remain Google/search-indexable.
- **Least-Privilege Role & Bot Matrix:** Audit `@everyone`, `@Helper`, `@Moderator`, and third-party bot permissions—no non-admin role or utility bot should hold `Administrator`, `Mention Everyone`, or `Manage Server`.
- **Onboarding & Anti-Spam Friction Balance:** Check the first-60-second join funnel (`Landing -> Rules/Verify -> First Post`) so bots are slowed down without trapping legitimate newcomers in broken CAPTCHA loops.
- **Archival & Channel Sunset Rules:** Define explicit monthly message-volume thresholds (`< 10 messages / 60 days`) that trigger channel merge or read-only archive.

## Simulate
- **New-Member 60-Second Join Walkthrough:** Join with a brand-new unprivileged test account: count clicks/seconds to read rules, pass verification, find `#help`, and ask one question. Flag if > 3 confusing gates or if welcome DMs get blocked by Discord privacy defaults.
- **Permission Privilege-Escalation Check:** Inspect `@everyone` and every bot role for `@here`/`@everyone` ping ability, webhook creation, thread creation in announcement channels, and invite-link spam rights.
- **10x Join Surge Simulation:** Simulate 500 legitimate newcomers + 50 spam bots joining in 10 minutes after a Product Hunt or release post: verify AutoMod keyword blocks, slow-mode triggers, and newcomer onboarding don't rate-limit real users.
- **Knowledge Retrieval Test:** Search the platform for 3 common errors solved last month: verify whether solutions live in searchable Forum/Discourse threads with "Solved" tags or are buried inside 10,000 lines of `#general` chat scrollback.
- **Bot Outage Fallback:** Turn off the primary welcome/verification bot for 2 hours: verify manual mod override or native platform onboarding still lets real users verify and read docs.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Premature 45-channel sprawl | Dedicated channel created for every minor topic | 38 dead channels make an active 500-person community feel deserted |
| Support trapped in live chat | Users ask complex debugging questions in `#general` | Same 5 questions re-asked daily; Google search finds zero answers |
| Over-privileged helper bots | Random leveling/music bot granted `Administrator` | Compromised bot token raids server, deletes channels, and bans members |
| `@everyone` / `@here` unblocked | Role hierarchy error leaves mass-ping enabled for newbies | Troll wakes 8,000 members at 03:00 with phishing spam link |
| Broken verification gate | DM-only verification bot used by default | 40% of newcomers have "Allow DMs from server members" off and get stuck |
| Zero archival hygiene | Old seasonal/beta channels accumulate indefinitely | Newcomers post questions in retired channels nobody monitors |
| Role-color & ping clutter | 25 overlapping pingable vanity roles | Notification fatigue causes members to mute the entire server permanently |

## Edge Cases
- **Discord webhook hijack:** Stale webhook URL in an abandoned channel left active and later abused by an external leak.
- **Screen-reader / emoji-spam barrier:** Channel names built with Unicode stylized fonts (`#📢・𝗮𝗻𝗻𝗼𝘂𝗻𝗰𝗲𝗺𝗲𝗻𝘁𝘀`) become unreadable gibberish to screen readers and un-typable in search.
- **Private mod-log channel exposure:** Misconfigured category sync accidentally inherits `@everyone: Read History` onto `#mod-logs` or `#ban-appeals`.
- **DM-scam impersonation loop:** Newcomers post questions in public `#support` and immediately get DM'd by fake "Admin Support" scammers offering wallet/account sync links.
- **Forum tag sprawl:** 30 overlapping tags in a Help Forum cause posters to pick random tags, breaking maintainer triage filters.

## Personas
- **First-Time Newcomer (With DMs Disabled):** Joins for one urgent bug question; exposes confusing verification flows, dead channels, and missing search pointers.
- **Compromised Third-Party Bot / Rogue Mod:** Attempts channel deletion, `@everyone` ping, or mass ban; tests least-privilege role scoping.
- **Screen-Reader / Low-Vision Member:** Navigates channels via keyboard and voice-over; exposes decorative Unicode font names and unlabeled image-only rules.
- **Returning Problem-Solver:** Searches for an answer resolved 4 months ago; tests Forum/Discourse indexing vs. ephemeral chat scrollback.
- **Overloaded Volunteer Moderator:** Triages 80 threads/day; tests pinned templates, solved-tag automation, and clean private `#mod-logs`.

## Line-Level & Implementation Checks
- **Visible Channel Cap <= 20:** Count channels visible to `@everyone` in server/channel config—flag if `> 20` active channels fragment discussion.
- **Least-Privilege Bot & Role Matrix:** Verify zero utility bots or non-admin roles hold `Administrator`, `ManageServer`, `ManageWebhooks`, or `MentionEveryone`.
- **Private Mod-Channel Isolation:** Confirm `#mod-logs`, `#ban-appeals`, and `#admin-chat` explicitly deny `ViewChannel` and `ReadMessageHistory` for `@everyone`.
- **No DM-Required Verification:** Check onboarding/verification config to ensure newcomers do *not* need "Allow DMs from server members" enabled to pass verification.
- **Accessible Channel Naming:** Verify channel names use plain ASCII lowercase/hyphens (no stylized Unicode math fonts that break screen readers and search).
- **Archival Threshold & Forum Routing:** Confirm channel policy defines an inactivity archive rule (e.g., `< 10 msgs / 60 days`) and routes Q&A/bugs to indexed Forum/Discourse threads with a `Solved` tag.

## Verification Commands
```bash
# Flag over-privileged bot/role permissions in server config exports
rg -n "Administrator|MentionEveryone|mention_everyone|ManageServer" *permissions* *channels* *.json *.yaml 2>/dev/null || true

# Check channel definitions for non-ASCII stylized Unicode characters
python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); bad=[c["name"] for c in d.get("channels",[]) if not c["name"].isascii()]; print("Non-ASCII channels:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never require open DMs for newcomer verification; use native platform onboarding or an in-channel ephemeral button, and strip `Administrator` from all non-core bots.
- Route all troubleshooting and Q&A into indexed Forum/Discourse threads rather than linear chat so solutions stay searchable and reusable.
- **Auto-Moderation Keyword Filters Silencing Legitimate Help Threads**: Blocking common technical words with naive substring auto-mod filters catches innocent error logs and security questions, frustrating newcomers asking for help. Use word-boundary regexes, send borderline matches to a quiet review queue rather than instant deletion, and audit false positives monthly.
- **Discord Role Sync Without Least-Privilege Channel Overrides**: Layering ad-hoc user or role permission overrides directly on individual channels in large community servers creates hidden access leaks that survive role revocations. Manage permissions strictly at the category level with explicit deny-by-default templates and audit overrides quarterly.
- **Community Forum Without Clear Moderation Appeals Path**: Issuing permanent bans or automated content removals without transparent rule citations or a lightweight appeal channel turns minor misunderstandings into public escalations. Cite the exact violated guideline in every moderation action and route appeals to an uninvolved moderator for review.
- **New Community Accounts Allowed Instant Mass DMs**: When a server grants newly joined accounts immediate permission to DM members or post links before basic verification, phishing bots harvest member lists within seconds; gate links and DMs behind onboarding verification and account-age checks.
- **Premature Channel Sprawl Fragmenting New Communities**: Launching a new community server with dozens of hyper-specific channels spreads low message volume thin, making every room look deserted. Start with 5 to 7 core channels and split subtopics only after sustained daily traffic.
- Creating a new channel for every sub-topic fragments discussion and leaves newcomers unsure where to post; collapse low-activity channels into tagged forum posts and keep fewer than ten default visible top-level channels.
- Spinning up dozens of hyper-specific support channels fractures community attention and turns active servers into quiet ghost towns. Consolidate into fewer broad channels using tags or forum threads.
- Restrict everyone and here mass-ping permissions strictly to verified staff roles and disable external webhook mentions inside public channels. Broad notification permissions allow compromised accounts to spam entire communities instantly.
- Pasting default seven-day invite URLs into public docs, READMEs, or emails strands prospective members on invalid-invite errors. Use one permanent branded redirect URL pointing to a verified non-expiring invite.
- Writing community guidelines as dense legal walls ensures newcomers click accept without reading core expectations. Summarize five plain-language rules at the top and link detailed edge policies below.
- Granting broad webhook management permissions to untrusted community bots or junior roles lets compromised integrations spam everyone mentions and hijack announcement channels. Scope webhooks to dedicated low-privilege channels and restrict mention-all permissions explicitly.
- Keeping years-old answered forum topics open to new replies lets spam bots resurrect outdated instructions above current fixes. Auto-lock inactive threads past a set age while linking fresh Q&A starters.
- Creating dozens of overlapping topic channels before reaching critical message density splits conversations into silent rooms and confuses new members where to post. Start with a minimal core set of broad channels and split a topic out only after sustained daily thread volume justifies it.
- Keep community chat channels minimal and route recurring troubleshooting questions into tagged, searchable forum threads rather than dozens of overlapping rooms. Excessive channels split conversations across silos and force moderators to redirect identical posts daily.
- Creating dozens of narrowly scoped sub-channels before membership density supports them scatters experts thinly and leaves newcomer questions unanswered for days. Start with a compact set of high-traffic categories and split only after sustained volume justifies dedicated spaces.
- Leaving multi-year-old solved threads unlocked allows new replies to resurface outdated workarounds at the top of search feeds; auto-lock threads after six months of inactivity with a prompt to open a linked fresh topic.
- Letting brand-new accounts post external links and promotional pitches freely inside main discussion channels degrades signal quality and invites automated spam waves. Restrict new-account link posting until minimal trust activity is earned or route promotions into a single dedicated showcase thread.
- Cap pinned messages inside active channels at three to five current items and unpin expired notices during weekly hygiene sweeps. Overstuffed pin lists hide onboarding guides beneath obsolete event links.
- Configuring anti-raid verification and slowmode only after an attack begins leaves active channels flooded while admins search settings. Document and pre-test a one-step lockdown preset before launch.

- Audit channel permission overwrites knowing that combined role allows always override combined role denies (and member allows override both); use a single authoritative base deny on `@everyone` and grant access cleanly rather than stacking conflicting role denies.
- Leaving external hyperlink and attachment permissions enabled for newly joined trust-level-zero accounts allows automated spam bots to flood public threads immediately after signup. Gate outbound URLs, file uploads, and mass-mention permissions behind a basic read-time or approval threshold.
- Setting aggressive 24-hour thread auto-archive timers hides unresolved bug reports that await maintainer reproduction over weekends; configure forum-style tag states with 7-day archive defaults and only close threads once marked resolved.
- Forums and chat servers operating smoothly at low daily volume get overwhelmed instantly when coordinated spam waves or viral links push message rates past human moderation capacity. Configure automatic slowmode thresholds and join-burst verification gates ahead of time.
- When newly joined community members inherit default permissions to post external links and embeds immediately, automated spam campaigns flood public channels before moderators react. Gate external links and media embeds behind a basic trust level or short tenure threshold enforced by native permissions.
- Manually toggling channel write permissions during a raid without saving prior overrides leaves legitimate member roles silently muted after the incident ends. Export or record channel override matrices before lockdown and restore them through an automated rollback checklist.
- When community servers leave default short auto-archive timers enabled on troubleshooting threads, solved answers vanish from sidebar lists within days and newcomers keep reposting identical questions. Extend archive durations on help categories and promote recurring solutions into pinned index guides.
- When active thread count hits the platform ceiling, older unanswered posts auto-archive silently and disappear from default triage views. Monitor active thread utilization at eighty percent and rotate resolved topics to closed status daily.
