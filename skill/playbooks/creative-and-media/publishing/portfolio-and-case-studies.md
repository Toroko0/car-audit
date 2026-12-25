---
id: creative-and-media/publishing/portfolio-and-case-studies
pillar: creative-and-media
subdomain: publishing
tags: [portfolio, case-studies, hiring, design-review, storytelling]
file_types: ["*.mdx", "*.html"]
---
# Domain Playbook: Portfolio and Case Studies

*Covers: Design, writing, engineering, and creative portfolios, flagship case studies, and interview deck walkthroughs.*

## Map
- **Positioning & Role Fit Header**: Target role/discipline, core specialty, and 3-5 curated flagship projects above the fold.
- **Problem -> Constraint -> Tradeoff -> Result Spine**: Why it mattered, exact personal ownership, rejected alternatives, and outcome.
- **Artifact & Process Proof**: Early messy sketches/diffs alongside polished final deliverables (proving how you think).
- **Confidentiality & NDA Redaction**: Anonymized metrics, password-protected links, and scrubbed internal names/URLs.
- **Frictionless Contact & Navigation**: Zero login walls, instant mobile loading, and 1-click resume/email access.

## Simulate
1. **60-Second Recruiter / Hiring-Manager Skim**: Open the portfolio cold with a 60-second timer. Verify the reviewer immediately grasps (a) what role you seek, (b) your 3 strongest projects, and (c) measurable outcomes from headlines + visuals alone—before reading body paragraphs.
2. **"Who Built What?" Ownership Audit**: Scan team projects for vague "we redesigned..." phrasing. Require explicit role breakdown (research, system design, implementation, metrics) so reviewers never mistake agency/team polish for individual output.
3. **NDA & Secret Scrubbing Check**: Inspect every screenshot, figma embed, terminal capture, and metric label for unredacted client names, internal domains, customer emails, or proprietary revenue figures under NDA.
4. **30% Case-Study Word-Count Cut**: Trim a 2,000-word case study down to `700-900 words` by cutting textbook process theater ("First we did double-diamond empathy...") and keeping only project-specific twists, constraints, and tradeoffs.
5. **Broken-Media & Mobile Viewport Check**: Test all case study pages on a 375px mobile viewport and throttled connection; ensure heavy 15MB GIFs/videos compress to fast MP4/WebP and zero third-party embeds show 404/permission errors.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Cookie-Cutter Process Theater | Every project recites "Empathize -> Define -> Ideate -> Test" | Reviewers skip immediately; shows zero original judgment |
| Missing Personal Ownership | "We increased conversions" on a 12-person team project | Hiring manager cannot evaluate candidate's actual skill |
| Final-Mockup Gallery Only | Pretty Dribbble shots with zero problem, constraint, or metric | Signals surface decorator rather than problem-solver |
| 12 Mediocre Projects | Padding portfolio with dated 2018 school exercises | Weakest piece anchors reviewer's impression downward |
| Unredacted Client Secrets | Screenshots expose real customer PII or internal URLs | Disqualifies candidate instantly for poor security judgment |
| Heavy Unoptimized Media Wall | 40MB uncompressed PNGs stall page load on recruiter Wi-Fi | Reviewer closes tab before Hero Case Study #1 loads |

## Edge Cases
- **Strict NDA / Enterprise / Gov Work**: Present abstracted architecture diagrams, generalized percentage improvements (`+22% completion`), and synthesized wireframes recreating the pattern without proprietary assets.
- **Career Switchers / Junior Creators**: Replace thin fictional "redesign Spotify" exercises with deep teardowns of real local nonprofits, open-source contributions, or shipped side projects with real users.
- **Live Portfolio Walkthrough Deck**: Never scroll a dense website live in interviews; prepare a dedicated 16:9 visual slide deck focusing on 2 deep case studies timed to 12 minutes each + Q&A.

## Personas
- **Time-Starved Recruiter**: Spends 45-60 seconds scanning role fit, polish, and top-3 thumbnails.
- **Hiring Design / Eng Director**: Drills into tradeoffs, constraints, failures, and exact individual contribution.
- **Security-Conscious Client**: Immediately flags leaked NDAs, client logos, or internal dashboards.
- **Panel Interviewer**: Evaluates live storytelling pacing and ability to defend rejected options.

## Line-Level & Implementation Checks
- **Case-Study Word-Count Ceiling**: Verify flagship case studies stay concise (`600-1,000 words`, ideally `700-900 words`) and flag multi-thousand-word textbook process walls.
- **Individual Ownership Clarity**: Scan team case studies for unattributed `"we"` claims; verify an explicit `Role / Ownership` block states exact personal deliverables vs. team contributions.
- **NDA, PII & Secret Scrubbing**: Check copy, code snippets, and image filenames/alt text for unredacted client names (when under NDA), real customer emails, internal staging URLs, or raw API tokens.
- **Problem -> Constraint -> Tradeoff -> Result Structure**: Confirm each flagship case study contains explicit `Problem`, `Constraints/Tradeoffs`, `Outcome/Metrics`, and `What I'd Change in v2` sections.
- **Media Asset Size & Alt-Text Budget**: Verify embedded images/GIFs/videos are compressed (`<= 500 KB` images, MP4/WebP instead of `> 2 MB` GIFs) and every `<img>` has descriptive `alt` text.
- **Contact & Above-the-Fold Links**: Confirm portfolio index includes target role, 3-5 flagship links, and direct email/resume links without login walls or broken relative paths.

## Verification Commands
```bash
# Check case study word counts against the 700-900 word target
wc -w *.md *.mdx 2>/dev/null
# Flag oversized unoptimized images/GIFs (>1 MB)
find . -type f \( -iname "*.png" -o -iname "*.jpg" -o -iname "*.gif" \) -size +1M
# Scan for missing alt text, internal staging URLs, or unfinished placeholders
rg -n '!\[\]\( 2>/dev/null |internal\.|staging\.|TODO|TBD' *.md *.mdx *.html || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always state one explicit "What failed or what I'd change in v2" insight per flagship case study; honest post-project reflection signals senior judgment faster than flawless victory lap prose.
- **Portfolio Case Study Showing Final Deliverables Without Context**: When a portfolio case study displays polished screenshots without stating the initial constraint, rejected options, and measurable outcome, hiring managers cannot evaluate problem-solving; structure each study as problem, tradeoffs, and verified result.
- **Portfolio Case Studies Omitting Constraints and Outcomes**: Showcasing portfolio work as polished screenshots without explaining the business problem, technical constraints, or measurable outcome fails senior hiring and client evaluations. Structure every case study around problem, constraints, trade-offs, and outcome.
- **Portfolio Case Study Stale External Link Decay**: Publishing portfolio case studies linking to un-versioned live project URLs causes broken links when target sites update. Link to static archived project snapshots or self-hosted video walkthroughs.
- Posting internal dashboard screenshots or exact revenue figures inside public portfolio write-ups without explicit written client clearance risks NDA breaches and damages professional trust. Obtain written sign-off or replace sensitive absolutes with approved relative percentages.
- Display a plain copyable email address directly beside portfolio contact forms and run a test submission after every site deploy. Silent form-handler errors quietly drop client inquiries for months.
- Reviewing design and writing portfolios exclusively on desktop screens hides unreadable mobile image crops and broken table scrolling during recruiter triage. Test every featured case study on a narrow phone viewport.
- Linking portfolio entries exclusively to live side-project URLs leaves hiring managers hitting dead domains or expired free-tier hosts months later; archive short video walkthroughs and annotated screenshots directly alongside external links.
- Presenting only glamorous final mockups skips the tradeoffs, timeline limits, and constraints that demonstrate real senior judgment. State the starting problem, key constraint, and measurable result concisely.
- Displaying final screenshots without stating the initial problem, constraints, and measured result turns a case study into decorative imagery; structure every entry around problem, tradeoff decision, and concrete outcome metric.
- Frame every portfolio case study around the initial baseline problem, concrete constraint, decision made, and measurable outcome rather than a chronological list of tools used. Deliverable galleries fail to demonstrate business judgment to hiring managers.
- Publishing unredacted dashboards or internal conversion figures in public portfolios can violate client NDAs. Obtain written clearance or replace raw metrics with anonymized percentage deltas.
- Presenting only polished final mockups without documenting problem framing, technical trade-offs, and rejected options gives hiring reviewers zero insight into judgment under real constraints. Include baseline metrics, key pivots, and measurable outcomes in every case study.
- Narrating collaborative case studies strictly in plural pronouns prevents reviewers from evaluating your personal judgment and execution scope. State clearly what you owned, decided, and delivered independently.
- Linking live demos to temporary side-project domains that later expire leaves recruiters clicking 404 pages during interview screening. Pair every external demo link with embedded screenshots or a short archived walkthrough video hosted permanently inside the portfolio itself.
- Featuring live-demo buttons in portfolios without checking sleeping free-tier hosts sends reviewers straight to error screens. Audit portfolio links periodically and keep archived screenshots or video demos.
- Filling design or engineering portfolios purely with final glossy screenshots leaves hiring managers unable to evaluate how constraints, tradeoffs, and dead ends were navigated. Structure each case study around the initial constraint, discarded approaches, measurable outcome, and honest retrospective lesson.
- Strip proprietary metrics, internal customer names, and confidential roadmaps—or secure written client approval—before publishing portfolio case studies. Casual screenshots expose sensitive client details and trigger legal takedowns.
- When creators publish case studies before project launch approval or late confidentiality notices, screenshots and timelines expose unreleased work with no quick rollback path. Gate publication on written release approval and maintain an unpublish toggle for rapid archival.
- Pairing full-bleed image zooms with custom modal overlays that lack focus trapping or escape-key handling leaves keyboard and mobile reviewers stuck away from the case-study narrative. Keep readable key figures inline and ensure every lightbox supports native escape and back navigation.
- Publishing uncompressed high-resolution mockups and auto-playing hero reels pushes portfolio case studies past mobile bandwidth limits, causing stalled renders during brief reviewer visits. Enforce responsive image sizing, compressed modern formats, and lazy loading against an explicit per-page media budget.
- Hosting confidential or NDA-covered case studies at unlisted public URLs without crawler-blocking headers allows search engines to index and cache private work indefinitely. Protect sensitive case studies behind password gating or explicit noindex HTTP headers before sharing links.
- Embedding uncompressed multi-megabyte desktop mockups directly inside case-study headers stalls mobile rendering and drives reviewers to abandon the page on slow connections. Export responsive modern image sizes with lazy loading for below-the-fold gallery assets.
- Exporting portfolio case studies as flat image PDFs without embedded fonts or alternative text breaks automated parsing and accessibility compliance across hiring regions. Publish a semantic HTML version or tagged PDF with selectable text, alt descriptions, and explicit image contrast checks.
- Chasing memorability through custom scroll hijacking, slow preloader animations, or hidden menus slows down reviewers who allocate less than two minutes per portfolio. Preserve native scrolling and immediate above-the-fold project summaries so substance stays effortless to inspect.
- Uploading full-resolution raw recordings and multi-megabyte PNG assets makes case-study pages time out or stutter on cellular connections, causing reviewers to bounce before reading. Compress images into modern responsive formats and cap total initial page payload.
- When a practitioner publishes legacy client metrics, internal wireframes, or unreleased roadmaps assuming confidentiality lapsed after a few years, surviving non-disclosure clauses can trigger takedown demands. Confirm written publication permission or anonymize all identifiers and relative percentages before publishing.
- Citing live product metrics on a case study after a redesign misrepresents the shipped work. Pin every reported metric to its exact launch measurement window and label subsequent changes separately.
- Publishing visual portfolio case studies with image upload templates that omit alternative text leaves screen-reader reviewers and search indexers blind to key project outcomes. Require descriptive alt text and concise metric captions before any gallery block can go live.
- Embedding multi-megabyte lossless screenshots or auto-playing hero videos causes case study pages to time out on constrained cellular connections. Compress images to modern responsive formats under explicit byte budgets and lazy-load below-the-fold media.
