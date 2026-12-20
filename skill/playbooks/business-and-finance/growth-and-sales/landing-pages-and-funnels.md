---
id: business-and-finance/growth-and-sales/landing-pages-and-funnels
pillar: business-and-finance
subdomain: growth-and-sales
tags: [landing-page, conversion, funnel, copywriting, cta]
file_types: ["*.html", "*.tsx", "*.jsx", "*landing*", "*funnel*"]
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

## Line-Level & Implementation Checks
- **Hero CTA & Form Field Count**: Verify above-the-fold `<header>`/`<section>` has `<= 1` primary CTA button and paid landing page forms have `<= 4` required `<input>` fields (no phone/address on top-of-funnel).
- **Ad-to-H1 Message & Offer Parity**: Check exact `<h1>` text and pricing/trial claim against the corresponding ad copy and `<title>`/`<meta name="description">` tags.
- **UTM & Click-ID Preservation**: Trace every `<a href>` redirect, trailing-slash rewrite, and form `action` to confirm `utm_source`, `utm_medium`, `utm_campaign`, `gclid`, and `fbclid` survive into hidden form inputs or analytics payloads.
- **Mobile Viewport & Asset Weight**: Check hero `<img>`/`<video>` tags for `width`/`height` attributes, lazy-loading exclusions on LCP elements, and total hero media size `< 500KB` on `375px` viewports.
- **Consent Banner & Embed Blocking**: Verify calendar/chat embeds (`Calendly`, `HubSpot`, `Intercom`) degrade gracefully with a direct fallback link when ad-blockers or cookie consent scripts block third-party iframes.
- **Broken / Placeholder Copy & Links**: Scan for `Lorem ipsum`, `TBD`, `TODO`, `example.com`, `#` dead CTA hrefs, or unverified `"10x ROI"` superlatives lacking cited methodology.

## Verification Commands
```bash
# Check for placeholder copy, dead CTA links, or TBD/TODO markers in landing page templates
rg -n "Lorem ipsum|TBD|TODO|href=\"#\"|example\.com" --glob "*.{html,tsx,jsx,md}" . 2>/dev/null || true

# Count required form inputs and verify UTM hidden-field capture in HTML/JSX forms
rg -n "<form|required|utm_source|gclid|fbclid" --glob "*.{html,tsx,jsx}" . 2>/dev/null || true

# Check for oversized unoptimized media or missing alt/width attributes on hero images
python3 -c "import glob, os; [print(f, os.path.getsize(f)) for f in glob.glob('**/*', recursive=True) if f.lower().endswith(('.png','.jpg','.webp','.mp4','.gif')) and os.path.getsize(f) > 512000]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **A/B Test Layout Flicker**: Injecting client-side A/B testing scripts (like Optimizely or VWO) at the bottom of the <head> or via Tag Manager causes a split-second Flash of Original Content (FOOC), ruining UX and tanking Core Web Vitals (CLS). Fix: Execute rendering-blocking test scripts synchronously at the very top of the <head>, or move experiment bucketing entirely to the server-side edge.
- **Landing Page Splitting Attention Across Multiple CTAs**: When a campaign landing page presents competing primary actions like book demo, start trial, download whitepaper, and join newsletter above the fold, conversion splits and drops; commit each landing page to one primary conversion goal.
- **Cross-Domain UTM Parameter Drop**: Redirecting a user from a marketing landing page to a separate checkout subdomain without persisting URL parameters drops all attribution data. Fix: Persist UTM parameters in a root-level cookie or dynamically append them to all cross-domain checkout links.
- **Paid Ad Clicks Routed to Generic Homepage**: Routing paid ad traffic to a generic company homepage instead of a dedicated landing page matching the ad's promise breaks message match and inflates bounce rates. Align the landing page hero headline and primary CTA directly with the ad creative.
- **Landing Page Headline Mismatch Against Paid Ad Promise**: Sending paid ad clicks promising a specific discount, template, or use case to a generic homepage forces visitors to hunt for the promised offer and spikes bounce rates. Mirror the ad headline, primary visual, and call to action directly above the fold on a dedicated landing page.
- **Pagination Canonical Tag Loop**: Forcing the canonical tag on all paginated archive pages (e.g., ?page=2, ?page=3) to point strictly to the first page (?page=1) tells search engines to ignore all deep content entirely. Fix: Ensure paginated URLs have self-referencing canonical tags (e.g., ?page=2 canonicals to ?page=2) while using
- **Programmatic SEO Index Bloat**: Generating tens of thousands of thin, templated location-based landing pages simultaneously without providing unique value rapidly consumes a search engine's crawl budget and tanks the entire domain's authority. Fix: Stage programmatic SEO rollouts in small batches of 50-100 high-quality, uniquely enriched pages and monitor indexation rates before scaling.
- Requiring prospective leads to fill company size, phone number, address, and role dropdowns on an initial download or demo form drops mobile conversion rates sharply. Request only essential routing fields upfront and enrich secondary firmographics asynchronously after initial submission.

