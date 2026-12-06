---
id: business-and-finance/growth-and-sales/landing-pages-and-funnels
pillar: business-and-finance
subdomain: growth-and-sales
tags: [landing-page, conversion, funnel, copywriting, cta]
---
# Domain Playbook: Landing Pages & Funnels

*Covers: Marketing homepages, ad landing pages, signup/demo request flows, and pricing page conversion funnels.*

## Map
1. **Above-the-Fold 5-Second Clarity**: Verify headline, subhead, primary CTA, and product visual answer *what it is, who it's for, and why switch* without scrolling.
2. **Ad-to-Page Message Match**: Trace every inbound ad/campaign headline to its landing page H1 and offer to catch promise mismatches.
3. **Proof & Objection Placement**: Map where quantified proof (logos, metrics, customer quotes, security badges, pricing clarity) appears relative to conversion asks.
4. **Form & CTA Friction**: Count fields, competing CTAs, external nav exits, and post-submit confirmation/routing latency.

## Simulate
1. **2-Minute Skim & Mobile Fold Check**: Read only H1, H2s, bold copy, and button labels on a `375px` mobile viewport:
   - Flag if hero CTA falls below fold, nav bar has `> 5` distracting links on paid landing pages, or headline uses vague jargon ("Reimagine synergy at scale").
2. **Form Field Drop-Off Math**: Each unnecessary required field (phone number, company revenue, street address on a free guide) drops completion `5-15%`; verify enrichment APIs replace manual inputs where possible.
3. **Speed-to-Lead Simulation**: Submit the "Book Demo" form and trace what happens in the next 5 minutes; if buyer gets "We'll email you in 2-3 business days" instead of instant calendar booking, qualified conversion drops `50%+`.
4. **Sample-Size A/B Check**: For funnel experiments, verify `MDE` (Minimum Detectable Effect) against weekly traffic; running 4-variant tests on `300` weekly visitors takes `> 6 months` to reach `95%` power.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Clever Over Clear H1 | Abstract tagline with zero category noun | Visitors bounce in 4 seconds not knowing what product does |
| Competing Hero CTAs | "Start Free", "Book Demo", "Watch Video", "Docs" | Choice paralysis splits clicks and lowers qualified starts |
| Broken Ad Message Match | Ad promises pricing calculator; page is generic | Quality Score drops; CPA doubles and bounce rate >80% |
| Slow Demo Handoff | Static "Thanks, sales will reach out" page | Hot buyer books competitor with instant calendar embed |
| Fake or Generic Social Proof | Stock avatars or unverified "10x ROI" claims | Erodes buyer trust among skeptical technical/B2B evaluators |
| Underpowered Split Tests | Declaring winner after 4 days and 90 clicks | Ships noisy loser; conversion regresses next month |

## Edge Cases
- **Ad-Blocker / Cookie Consent Breakage**: Over-aggressive consent banners or blocked third-party embeds hide the demo calendar or chat widget silently for privacy-conscious devs.
- **Enterprise vs. Self-Serve Split**: Sending `$50k` enterprise buyers into a generic self-serve signup or forcing `$15/mo` users through a 7-field sales gate destroys both cohorts.
- **Dark-Mode / Contrast Failure**: Low-contrast light-gray body text or unstyled hero screenshots become illegible on high-glare mobile screens.
- **404 / UTM Stripping Redirects**: Trailing-slash or locale redirects (`example.com/lp -> /en/lp`) strip `?utm_*` and `?gclid` parameters before analytics fires.

## Personas
- **Cold Paid-Ad Clicker**: Arrives with 5 seconds of patience expecting the exact promise shown in the ad.
- **Skeptical Technical Buyer**: Immediately checks pricing, architecture diagram, docs link, and security page before signing up.
- **Mobile Commuter**: Browses on a slow 4G connection; abandons `4MB` unoptimized hero animations.
- **High-Intent Enterprise Champion**: Needs a fast calendar slot and shareable 1-pager for their VP.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
