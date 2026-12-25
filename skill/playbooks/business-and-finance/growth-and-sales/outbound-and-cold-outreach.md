---
id: business-and-finance/growth-and-sales/outbound-and-cold-outreach
pillar: business-and-finance
subdomain: growth-and-sales
tags: [outbound, cold-email, deliverability, sdr, sequencing]
file_types: ["*.txt", "*.html", "*.json", "*sequence*", "*outreach*"]
---
# Domain Playbook: Outbound & Cold Outreach

*Covers: Outbound sequences, domain warm-up, list enrichment, cold call scripts, and SDR capacity models.*

## Map
1. **Trigger-Based ICP List**: Define firmographic/technographic criteria plus live buying triggers (job posting, stack change, funding, compliance deadline) rather than scraping static titles.
2. **Sender Infrastructure & Compliance**: Map secondary sending domains, SPF/DKIM/DMARC alignment, daily send caps per inbox, opt-out handling, and regional privacy rules (CAN-SPAM, GDPR legitimate interest, CASL).
3. **Message Structure**: Check length (`<= 90` words for cold email), concrete observation, single hypothesis, and low-friction CTA (interest check vs. 30-min calendar demand).
4. **Multi-Channel Cadence & Handoff**: Trace touches across email, phone, LinkedIn, and AE qualification handoff rules.

## Simulate
1. **Domain Burn & Math Check**: Calculate inbox capacity safely:
   - Cap cold sends at `<= 30-50` emails/inbox/day on warmed secondary domains (never primary corporate domain); flag campaigns blasting `500/day` from main domain (risks breaking transactional/password-reset email deliverability).
   - Funnel math: `1,000` targeted prospects * `3%` positive reply * `50%` meeting booked * `25%` closed-won = `3.75` deals; verify `CAC_outbound = (SDR_Comp + Tools + Data) / Closed_Deals` clears target payback.
2. **Spam-Filter & Bounce Pre-Flight**: Check bounce rate (`must stay < 2%`), spam complaint rate (`< 0.1%`), links/images count (`0-1` plain text preferred), and unverified catch-all email handling.
3. **10x Personalization vs. Template Check**: Read 5 generated emails side-by-side; if changing only `{FirstName}` and `{Company}` leaves an identical generic pitch, buyers recognize automation instantly.
4. **Reply-Handling SLA Test**: Simulate an interested reply at 14:00 ("Sure, send info / next Tuesday works"); verify SDR response SLA is `< 15 minutes` during work hours.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Primary Domain Cold Blasts | Sending bulk sequences from `@company.com` | Primary domain blacklisted; invoices & login OTPs hit spam |
| "Fake Personalization" Slop | "Loved your post on {Topic}!" + 3-para pitch | Instant delete; damages brand reputation with senior buyers |
| Unverified Catch-All Lists | Bounce rate >5% on first campaign batch | ESP suspends account; domain reputation drops for months |
| Calendar Link in Email #1 | "Grab 30 mins on my link here" to strangers | Feels presumptuous; lowers positive reply rate by 40-60% |
| High-Activity Low-Conversion | SDRs rewarded on 100 calls/day regardless of fit | Burns entire TAM with spam; zero qualified pipeline |
| Broken Opt-Out / Suppression | Unsubscribed lead re-enrolled in next sequence | Triggers spam reports and regulatory compliance violations |

## Edge Cases
- **Enterprise Small-TAM Burn**: In verticals with only `500` total target accounts worldwide, automated 6-step blasts burn all relationship equity in 2 weeks; switch to account-based research.
- **Out-of-Office Reply Loops**: Automated sequences failing to pause on OOO auto-responders spam prospects while on vacation or trigger infinite mailer loops.
- **Wrong-Persona Routing**: Reaching out to CTO when VP Engineering or RevOps owns the budget produces polite rejections unless referral-ask pivot is scripted.
- **GDPR / EU Cold Email Gates**: Automated B2C-style outreach into strict jurisdictions without B2B legitimate-interest basis and clear opt-out creates legal/fines exposure.

## Personas
- **Zero-Patience VP**: Reads first 12 words on phone lock screen; deletes anything sounding like a template.
- **Deliverability Postfix Filter**: Flags sudden volume spikes, unaligned DKIM, or URL shorteners into spam.
- **Burned-Out SDR**: Compensated only on meetings booked, pushing unqualified tire-kickers onto AE calendars.
- **Repeat-Target Prospect**: Already opted out 4 months ago; angry when new sequence hits inbox again.

## Line-Level & Implementation Checks
- **Opt-Out & Physical Address Compliance**: Verify every email template step includes a working unsubscribe/opt-out line and physical mailing address (CAN-SPAM / CASL / GDPR).
- **Unresolved Merge-Tag & Fallback Check**: Inspect every `{{first_name}}`, `{{company}}`, or `{Variable}` token for safe fallback text (no `"Hi {{first_name | ''}},"` rendering as `"Hi ,"`).
- **Word Count & Link Density**: Check each cold email body is `<= 90` words, contains `<= 1` external URL (no URL shorteners like `bit.ly`), and avoids spam-trigger phrases (`"100% free"`, `"act now"`, ALL CAPS subjects).
- **Sender Domain & DNS Alignment**: Verify sequence sender addresses use warmed secondary domains (never `@primarydomain.com`) with valid `SPF`, `DKIM`, and `DMARC` (`p=quarantine` or `p=reject`) records.
- **Suppression & OOO Pause Rules**: Check sequence JSON/YAML config for `stop_on_reply: true`, `pause_on_ooo: true`, and global DNC/unsubscribe suppression list checks before Step 1.
- **CSV Lead List Hygiene**: Verify lead CSVs contain no role-based emails (`info@`, `sales@`, `noreply@`), invalid syntax, or unverified catch-all statuses exceeding `2%` of batch size.

## Verification Commands
```bash
# Scan outbound templates for unresolved placeholders, URL shorteners, or missing unsubscribe text
rg -n "TBD|TODO|bit\.ly|tinyurl\.com|\{\{.*\}\}" --glob "*.{md,txt,html,json}" . 2>/dev/null || true

# Verify SPF/DKIM/DMARC DNS records for a secondary sending domain
dig +short TXT example-outreach.com _dmarc.example-outreach.com

# Audit lead CSV for role-based addresses, duplicate emails, and malformed rows
python3 -c "import csv, re, sys; rows=list(csv.DictReader(open(sys.argv[1]))); bad=[r['email'] for r in rows if re.match(r'^(info|sales|admin|support|noreply)@', r.get('email',''), re.I)]; print('Role emails:', len(bad), bad[:10])" <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Cold Outbound Sending From Primary Corporate Domain**: When cold sales sequences send high-volume outreach from the primary corporate domain, spam complaints blacklist transactional password resets and customer invoices; isolate outbound campaigns onto warmed secondary lookalike domains.
- **Cold Outreach Domain Reputation SPF Alignment Fail**: When configuring email outreach domains, sending cold email sequences via third-party email tools without matching SPF envelope sender domains causes DMARC alignment failures; configure custom Return-Path DNS records for outreach domains.
- **Outbound Cadences Ignoring Unsubscribe Requests Across Tools**: Exporting suppression lists manually between separate cold-email sequencers and the main CRM causes opted-out prospects to receive fresh outreach from another sales rep weeks later. Maintain one centralized real-time suppression list synced automatically across every outbound tool and campaign.
- **High-Volume Cold Outbound Without Domain Warmup or DMARC**: Launching high-volume cold email sequences from a newly registered domain without SPF, DKIM, DMARC alignment and gradual volume ramp-up triggers spam-filter throttling and burns sender reputation across the primary domain. Send from isolated warmed subdomains with strict bounce and complaint caps.
- Sending commercial outreach sequences from plain text aliases without a valid physical mailing address and clear opt-out line risks regulatory fines and domain blocklisting. Include compliant footer identification and automated global unsubscribe processing on every sequence step.
- Opening cold emails with company awards and exhaustive feature lists makes prospects archive messages immediately without reading; lead with one specific observed problem relevant to the recipient role and keep total length under five sentences.
- Sending high-volume outbound email from a brand-new domain without SPF, DKIM, DMARC alignment and gradual volume ramp triggers instant spam-folder placement; authenticate DNS records and warm sending reputation incrementally over several weeks.
- Halting drip sequences solely on exact From-address matches keeps emailing prospects who reply from a colleague address or alias. Suppress at the domain or CRM opportunity level on any positive or opt-out reply.
- Launching cold sequences against aging unverified contact lists spikes hard bounces and damages domain deliverability across all company mail. Verify address deliverability before enrolling batches.
- Sending thousands of cold outreach emails on day one from a newly registered domain triggers mailbox spam filters and blacklists sender reputation permanently. Configure SPF, DKIM, and DMARC records on a dedicated secondary subdomain and ramp daily send volume gradually over several weeks.
- Launching high-volume outbound sequences from a newly registered domain damages sender reputation across inbox providers within days. Ramp daily send caps gradually while monitoring bounce and complaint rates.
- Sending cold sequences with shared ESP tracking links inherits spam reputation from unrelated senders on the same redirect host. Configure a dedicated custom tracking subdomain or disable click wrapping.
- When scheduling outbound emails strictly in the sender timezone, international prospects receive them overnight buried under morning inbox volume; throttle sends by each recipient inferred local business hours.
- Sending five-paragraph feature brochures to busy executives gets deleted instantly on phone lock screens before the core value proposition appears. Keep cold outreach under one hundred words focused on one relevant observation, one concise outcome proof point, and a low-friction interest question.
- Always define readable fallback values for personalization merge tags and run a dry-run preview over edge-case records before sending outbound sequences. Broken raw variable brackets expose automation immediately and tank reply rates.
- Launching bulk outbound sequences without dry-run validation and fallback values for blank enrichment fields ships literal template tokens or awkward empty salutations that instantly mark messages as automated spam. Validate every contact row and preview sample renders before sending.
- Include a clear one-click unsubscribe header and honor opt-out requests across every connected sequence immediately. Making prospects reply stop manually drives spam-complaint clicks that ruin domain reputation.
- Sending automated commercial outreach without one-click List-Unsubscribe headers and immediate suppression sync violates bulk-sender standards and spikes manual spam reports that sink domain deliverability. Enforce RFC-compliant unsubscribe headers and instant global opt-out enforcement.
- When outreach messages spend the opening paragraph introducing the sender's founding story, recipients archive immediately; open with one specific observation tied to the prospect's active priority and one crisp question.
- Running automated B2B outreach timers blindly across weekends irritates prospects checking personal phones and lifts spam complaints. Restrict sequence send windows strictly to recipient local business hours.
- Validate every scraped or purchased prospect email list through an automated deliverability verification check immediately before launching sequences. High hard-bounce rates above two percent trigger ISP throttling and domain blocklisting rapidly.
- When outbound campaigns send to unverified prospect lists, elevated bounce rates trigger spam filters across the whole domain; validate addresses beforehand and send cold sequences from a dedicated secondary domain.
- Configure SPF, DKIM, and DMARC alignment on a dedicated secondary sending domain and ramp volume gradually over several weeks before launching outbound sequences. Sending large cold campaigns from a new or primary corporate domain lands messages in spam and degrades transactional email reputation.

- Authenticate outbound domains with SPF, DKIM, and aligned DMARC, keep spam complaints below 0.1 percent, and include `List-Unsubscribe` plus `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers on marketing mail; missing headers trigger bulk rejection or spam-folder placement.
- When an outbound tool imports a refreshed prospect list with default upsert settings, blank consent columns can wipe existing suppression flags and resend emails to contacts who previously opted out. Maintain a separate immutable global suppression list and check every export against it before launching sequences.
- When a freshly warmed outreach mailbox jumps abruptly from a handful of daily messages to high-volume campaigns overnight, mailbox providers detect the anomaly and route subsequent mail straight to spam folders. Ramp daily volume gradually over several weeks while monitoring bounce and reply rates.
