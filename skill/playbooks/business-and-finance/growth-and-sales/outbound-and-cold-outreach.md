---
id: business-and-finance/growth-and-sales/outbound-and-cold-outreach
pillar: business-and-finance
subdomain: growth-and-sales
tags: [outbound, cold-email, deliverability, sdr, sequencing]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
