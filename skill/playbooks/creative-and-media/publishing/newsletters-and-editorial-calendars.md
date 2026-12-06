---
id: creative-and-media/publishing/newsletters-and-editorial-calendars
pillar: creative-and-media
subdomain: publishing
tags: [newsletters, editorial-calendar, email, deliverability, retention]
---
# Domain Playbook: Newsletters and Editorial Calendars

*Covers: Recurring email newsletters, editorial production schedules, welcome sequences, and list health.*

## Map
- **Reader Value Proposition**: Specific weekly/monthly promise ("what job does opening this email solve?").
- **Subject & Preheader Hook**: Curated curiosity or concrete utility visible in 45-character mobile inbox previews.
- **Editorial Production Pipeline**: Ideation -> draft -> edit -> link/image QA -> pre-send test -> send buffer.
- **Deliverability & Auth Stack**: SPF, DKIM, DMARC alignment, custom tracking domain, and list-hygiene sunset rules.
- **Sustainable Cadence Math**: Realistic weekly hours + evergreen reserve bank for travel/illness.

## Simulate
1. **Mobile Inbox Preview & 2-Minute Skim Test**: Truncate subject line at `42 characters` and preheader at `55 characters`; check mobile rendering at `375px` width (Gmail/Apple Mail dark + light mode). Verify headings and bold lead-ins convey the core insight in <= 120 seconds.
2. **Weekly Hour-Capacity Audit**: Multiply `Drafting + Research + Formatting + QA Hours` per issue by annual frequency. Flag any solo weekly newsletter requiring `> 6 hours/issue` alongside a full-time job without an evergreen 3-issue reserve buffer.
3. **Deliverability & Link-Rot Preflight**: Verify `SPF/DKIM/DMARC` pass, zero URL-shorteners (spam trigger), image-to-text ratio `<= 30%`, total HTML weight `< 102 KB` (prevents Gmail clipping), and 100% of links clicked in a test send.
4. **30% Unsubscribe / Cadence Stress Check**: Simulate missing 2 consecutive issues or cutting edition length by 30%. Confirm core format survives cleanly without bloated filler links.
5. **Cold-Subscriber Onboarding Check**: Audit Email #1 of the Welcome Sequence for clear expectations (cadence, best 3 archive links, reply prompt) rather than an immediate hard sales pitch.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Gmail 102KB Clip Trap | Long photo-heavy issues cut off mid-sentence | Readers miss bottom CTA and unsubscribe link (spam risk) |
| Over-Promised Daily/Weekly Pace | Launch cadence unsustainable past Issue 6 | Author vanishes for months; list goes cold and flags spam |
| Broken "View in Browser" / UTM Links | Copy-pasted draft links point to staging or 404 | Destroys click trust and sponsor attribution data |
| Unpruned Ghost Subscribers | Sending to 10,000 people who haven't opened in 180 days | Domain reputation tanks; primary inbox placement drops |
| Dark-Mode Invisible Logo/Dividers | Black transparent PNG logo on dark-mode email client | Header turns into blank dark rectangle |
| Bait-and-Switch Sponsor Ratio | 60% promo banners vs. 40% thin curated links | Rapid subscriber churn and plummeting open rates |

## Edge Cases
- **Paid + Free Tier Split (Substack/Ghost)**: Ensure free previews cut cleanly *after* delivering a complete micro-insight rather than mid-sentence paywall cliffhangers that feel manipulative.
- **Reply-Driven Community Loops**: Include an explicit question prompt every 3-4 issues and route replies to a monitored inbox (`noreply@` destroys engagement and deliverability signals).
- **Sunset / Re-Engagement Automation**: Before deleting cold subscribers (no opens/clicks in 90-120 days), send one plain-text 2-line confirmation email before suppression.

## Personas
- **7:00 AM Mobile Commuter**: Scans subject + bold bullets in 60 seconds; archives walls of gray text.
- **Spam-Filter Algorithm**: Penalizes unauthenticated domains, URL shorteners, high bounce rates, and hidden text.
- **New Subscriber (Day 1)**: Needs immediate best-of proof to whitelist sender and stay subscribed.
- **Solo Writer Under Crunch**: Relies on modular templates and 3 pre-written evergreen backup issues.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always send a real test email to both Gmail mobile (dark mode) and Apple Mail *before* scheduling; browser "preview mode" misses Gmail CSS stripping and 102KB clipping.
