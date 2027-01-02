# Stress-Test Scenario Catalog

Load in the Audit Mode batch for **Step 2**. Select **4–6 scenarios (Small subjects)** or **8–15 scenarios (Medium/Large subjects)** that directly attack the subject's riskiest components. Running irrelevant scenarios is padding; running too few misses whole classes of failure.

---

## 1. Scenario Selection Rules

1. Identify the subject's **riskiest components** (highest dependencies, biggest assumptions, highest stakes).
2. Aim at least one scenario below directly at each risky component.
3. Always include at least:
   - **1 worst-case** scenario
   - **1 competent-person misread** scenario
   - **1 interruption / handoff** scenario
   - **1 repetition-over-time** scenario
4. Prefer *plausible* over *exotic*—a weekly failure beats a once-a-decade failure unless the rare event is catastrophic.
5. Record executed scenarios and observed outcomes during `modes/audit-pipeline.md` (Step 2), and summarize coverage in `Scope & Playbooks` / `System Map` when warranted.

---

## 2. Scenario Library (11 Dimensions)

### 2.1 State
- **Empty / zero state:** first run, no data, no history, no users.
- **Cold start vs. warm state:** Day 1 vs. months of accumulated clutter.
- **Full / maximum capacity:** storage full, slots maxed, budget exhausted.
- **Stale state:** previously valid info that has aged out.
- **Corrupt / inconsistent state:** two parts disagree on ground truth.

### 2.2 Inputs
- **Extreme values:** zero, negative, huge, tiny, ultra-long, empty.
- **Malformed / unexpected:** wrong type, missing/extra fields, special characters, RTL/non-ASCII scripts, mismatched units.
- **Ambiguous input:** fits two categories simultaneously.
- **Contradictory input:** two inputs that cannot both hold.
- **Missing or late input:** required piece never arrives or arrives after the dependent step.

### 2.3 Resources
- **Time scarcity:** half the time; deadline pulled forward.
- **Budget scarcity:** 30% cut or 2x cost spike.
- **Attention / energy scarcity:** tired, distracted, multitasking operator.
- **Tool / person scarcity:** critical tool, file, or person unavailable.
- **Abundance:** 2x resources arrive—can it absorb them without breaking?

### 2.4 Humans (Error & Misinterpretation)
- **Honest mistake:** typo, wrong click, skipped line, misremembered value.
- **Misreading:** a competent person adopts a plausible alternate reading (write down that reading).
- **Skipped step:** omitted silently—does anything catch it?
- **Out-of-order execution:** steps done out of sequence.
- **Shortcutting:** the lazy path—is it safe and still effective?
- **Gaming (Goodhart's law):** optimizing the tracked metric at the expense of the real goal.
- **Adversarial / malicious actor:** intentionally exploits loopholes or abuses privileges.
- **Cold handoff:** a stranger takes over mid-flight with zero context.

### 2.5 Sequence & Control Flow
- **Reorder:** valid steps run in a different order.
- **Skip:** optional (or implicitly required) step omitted.
- **Repeat:** step executed twice—idempotent or double-applied?
- **Interrupt:** stop mid-way; resume a day or week later.
- **Reverse / undo:** roll back a completed step after dependents built on it.
- **Concurrency:** two actors act on the same item simultaneously.
- **Unbounded loop:** retry or rework loop with no exit cap.

### 2.6 Time
- **Day 1 vs. Week 4 vs. Month 12:** novelty fade, fatigue, drift.
- **Compounding:** small errors or gains amplifying over cycles.
- **Decay:** forgotten knowledge, stale docs, worn gear.
- **Calendar quirks:** weekends, holidays, month/quarter/year ends, DST, leap years, seasons.
- **Deadline compression:** same scope in half the calendar window.

### 2.7 Scale
- **10x / 100x volume:** what breaks first?
- **0.1x volume:** does overhead crush small-scale value?
- **Complexity growth:** adding one more user type, region, category, or exception.
- **Stakes growth:** cost of error rises 100x.

### 2.8 Environment & Context
- **Adverse conditions:** noise, glare, poor connectivity, tiny screen, low battery, rain, crowds.
- **Cross-context shift:** different country, language, culture, regulation, platform, or device.
- **Audience shift:** novice, expert, older adult, accessibility needs, non-native speaker.
- **External rule change:** platform, partner, law, or vendor changes behavior.

### 2.9 Dependencies
- **Upstream failure:** required input arrives late, wrong, or missing.
- **Single point of failure:** losing the one person, tool, file, or rule everything depends on.
- **Third-party change:** external service changes pricing, API, or terms.
- **Hidden dependency:** relies on an unstated default, habit, or tribal knowledge.

### 2.10 Rule Interactions
- **Conflicting rules:** two rules collide with no stated precedence.
- **Simultaneous triggers:** two conditions fire at once.
- **Boundary thresholds:** exact limit values (0 remaining, tie scores, exact cutoff).
- **Feature interaction:** two sensible parts combine into a broken outcome.

### 2.11 Recovery & Exit
- **Failure recovery:** path and time required to restore a good state.
- **Detection latency:** how anyone discovers a failure—and how long it stays invisible.
- **Graceful degradation:** partial failure isolates cleanly vs. collapses the whole system.
- **Exit & migration:** how to stop, export, hand off, or leave cleanly.

---

## 3. Learned Cross-Domain Scenarios

*(Populated via `modes/retro-mode.md` when a recurring cross-domain failure scenario graduates from `evolution/candidate-rules.md`.)*
- **Unbounded Control Loop on Lagged Sensor Feedback:** A thermostat, dosing pump, API retry worker, or auto-scaler reacts continuously to a delayed, cached, or fouled signal without minimum runtime hysteresis or a hard cycle timeout—amplifying overshoot until hardware freezes, crops burn, or budgets exhaust. Test by injecting a 10-minute stale sensor reading and verifying a safe timeout, lockout, and alarm fire.
- **Silent Thermal / Resource Derating Under Stacked Load:** Ambient temperature rise, dust accumulation, or background queue buildup causes an asset (LED driver, battery bank, inverter, or server pool) to quietly throttle output or shift behavior without throwing a hard error. Test by running peak simultaneous load at worst-case seasonal conditions and verifying headroom margins and proactive degradation alerts.
- **Double-Transform / Silent Metadata Drift Across Handoffs:** An upstream artifact (color-graded video, localized string bundle, currency-tagged dataset, or licensed asset) crosses a tool or team boundary without explicit profile/unit/scope metadata, so the receiver applies its default conversion twice or strips constraints silently. Test by tracing one artifact end-to-end across every boundary and verifying machine-readable tags at the final destination.
- **Asymmetric Distribution Leak on Shared Embargo:** One primary channel (CMS, app release, or press portal) respects a scheduled launch lock while a secondary downstream consumer (RSS feed, newsletter cache, CDN sitemap, or social queue) fetches and exposes content early. Test by staging a dry-run future-dated release and inspecting every downstream feed, preview URL, and automated queue before lock time.
- **Unmonitored Dwell-Time Expiration at Handoff:** A time- or temperature-sensitive payload (perishable freight, vaccine shipper, short-TTL token, or warm staging batch) survives active transit within spec yet silently expires during a weekend customs hold, cross-dock wait, or unacknowledged queue pause. Test by injecting a 48-hour worst-case holiday dwell between handoffs and verifying automated hold-time alerts and stop-dispatch cutoffs fire.
- **Shared-Pool Oversell / Split-Brain Allocation Under Burst:** Multiple independent intake channels (storefronts, API queues, seat/ticket portals, or dispatch boards) read the same cached availability count concurrently and commit beyond physical capacity before async reconciliation completes. Test by firing parallel burst reservations equal to 150% of remaining stock and verifying atomic holds reject excess commits without silent overbooking.
- **Interrupted Write Without Atomic Commit / Rolling Backup:** A crash, power loss, force-quit, or network drop strikes mid-flush while updating a live state artifact (game save file, local config database, firmware image, or ledger snapshot), leaving a truncated unreadable file with zero fallback copy. Test by killing the writer process mid-serialization and verifying the prior valid snapshot recovers intact automatically.
- **Synchronized Reconnect / Retry Storm After Brief Outage:** A short upstream blip or proxy restart disconnects thousands of clients simultaneously, and deterministic retry timers fire in lockstep so recovery traffic overwhelms the recovering service before it stabilizes. Test by dropping all active connections for 10 seconds and verifying randomized backoff jitter plus admission shedding keep startup latency bounded.
- **Status-Channel Co-Location Failure During Primary Outage:** An emergency notification path (public status page, incident war-room chat, building PA/alerting gateway, or customer support portal) shares DNS, cloud region, power, or authentication with the primary system it reports on, silencing updates at the exact moment visibility matters most. Test by simulating a total primary-region and SSO outage and verifying outbound communications still publish independently.
- **Blended-Aggregate Masking / Simpson's Paradox Under Mix Shift:** A top-level executive metric, quality score, or margin readout improves overall while every underlying segment degrades (or vice versa) solely because traffic or volume shifted toward a naturally higher-baseline cohort. Test by disaggregating the headline number across its top two structural dimensions and verifying directional consistency before acting.
- **Silent Default / Unarmed Safeguard ("Funded But Uninvested"):** A critical process appears configured and funded—such as automated retirement deposits idling in settlement cash, encrypted backups lacking an exported recovery key, or alert rules routed to a muted channel—so dashboards look green while zero real protection accumulates. Test by tracing one real transaction end-to-end from trigger to terminal state and confirming the safeguard actually executes.
- **Silence-Equals-Healthy Blind Spot Across Async Handoffs:** A workflow assumes no notification means success ("we'll call if your lab is abnormal," "cron emails only on error," or "sync failed quietly while icon stayed green"), causing overdue urgent failures to sit undetected indefinitely. Test by injecting a dropped handoff or dead-letter message and verifying an explicit deadline-based chase alert fires when expected confirmation never arrives.
- **Restricted-Resource Double-Counting During Liquidity/Capacity Crunch:** Dashboards sum encumbered or reserved assets—escrow deposits, processor rolling reserves, undrawn revocable credit lines, or pinned burst capacity—into freely spendable headline totals, so operations hit a hard wall months or hours before alarms trip. Test by zeroing out every restricted or revocable pool and confirming core obligations remain funded strictly from unencumbered cleared capacity.
- **Coverage / Liability Gap Hidden Behind Renewal or Entity Change:** Switching insurance carriers, cloud vendors, or legal entities resets retroactive coverage, drops automatic subsidiary endorsements, or leaves old compliance attestations stale—so a valid claim is denied precisely when disaster strikes. Test by walking one claim arising from last year's work inside a newly created entity through every current contract, endorsement, and notification clock.
- **Short-Circuit / Bypass Feedback Loop Between Output and Sensor:** A control system's own output feeds straight back into its sensing input—an HVAC supply register blowing directly across its thermostat or return grille, an exhaust hood venting adjacent to a fresh-air intake, or a health probe reading a local cache instead of downstream state—so alarms stay green while real occupants or users suffer unchecked drift. Test by verifying physical/logical separation and reading one independent distal measurement under peak load.
- **Silent Blockage / Pressure-Trap Failure Under Normal Load:** A passive relief or drainage path gradually chokes off—biofilm clogging a condensate line, a high-MERV filter starving blower static pressure, silt sealing a French drain, or a closed water loop lacking an expansion tank—causing zero symptoms until peak humidity, storm surge, or thermal cycling triggers sudden overflow or rupture. Test by inspecting every secondary relief, trap, and overflow shutoff independently under simulated maximum pressure or zero-flow blockage.
- **Channel / License Boundary Bleed on Repurposed Assets:** An asset cleared strictly for one surface—a desktop-only font, an editorial-only photo, a domestic music stem, or a single-tenant internal chart—gets repackaged into web embeds, paid ads, global syndication, or external decks without re-checking scope limits, triggering takedowns or retroactive fees. Test by tracing one reused artifact from its original intake license to every downstream distribution channel, territory, and runtime format.
- **UI-Chrome / Overlay Collision on Final Delivery Surface:** Content reviewed exclusively on a clean full-bleed authoring canvas—burned-in captions, mobile CTAs, print spine copy, or safety warnings—collides with real-world delivery framing such as player scrub bars, social handles, binding gutters, or packaging folds, hiding critical information at the point of use. Test by previewing every final export inside exact target-surface safe-zone masks and physical mockups before publishing.
- **Minimum-Commitment / Attrition Cliff After Forecast Drop:** Contracts carrying rigid utilization floors—hotel room-block attrition, F&B minimums, cloud committed-use discounts, or supplier MOQs—charge steep penalties for unused capacity even when demand drops unexpectedly, turning a revenue shortfall into compounding cash loss. Test by modeling a 30% demand drop against every step-down deadline, resold-capacity credit clause, and termination cap before signing.
- **Single-Region / Single-Calendar Holiday Blind Spot:** On-call rotations, moderation teams, customs desks, or approval chains concentrate primary and backup staff inside one country or holiday calendar—leaving multi-day response vacuums during major holidays while headcount dashboards still read green. Test by tracing one urgent escalation across each major regional holiday window and confirming cross-calendar live reachability.
- **Sentinel-Zero / Ambiguous-Unit Poisoning Across Joins:** A downstream pipeline coerces missing observations to literal `0` or joins numeric columns lacking explicit unit/currency suffixes (`duration`, `amount`), producing clean-looking dashboards and model inputs that drift silently by orders of magnitude with zero raised errors. Test by injecting `NULL` outages and cross-unit rows into staging joins and verifying range assertions and explicit missingness flags block bad rollups.
- **Phantom Back-Power / Unprotected Boundary Entry:** An external connector, borrowed power adapter, or active UART/API peer feeds voltage or unauthenticated traffic into an unpowered or unguarded boundary pin/port lacking TVS diodes, reverse-polarity protection, or clamp isolation—causing latch-up, blown silicon, or silent state corruption during routine handling. Test by tracing every exposed physical and logical ingress under swapped-polarity, ESD contact, and powered-peer/unpowered-host conditions.
- **Zombie Archive / Stale-Source Outranking Live Truth:** Retired drafts, deprecated policies, or superseded spec versions remain unarchived inside the active search index or RAG corpus alongside current guidance—causing humans and AI assistants alike to execute obsolete rules with full confidence. Test by querying the top 10 high-stakes policies from a clean search session and verifying only active, owner-verified canonical documents surface.
- **Silent Breaking Change / Unscoped Rollout Surprise:** A shipped release buries incompatible API/config changes, altered defaults, or irreversible migrations inside generic commit noise while announcing gated or flagged features as generally available—triggering sudden customer outages and support spikes. Test by checking every release note with an external integrator lens for top-of-note breaking-change callouts, rollback caveats, exact ISO/UTC sunset dates, and plan/rollout badges.
- **Ergonomic / Cumulative-Load Drift Outside the Primary Setup:** A worker, technician, or caregiver keeps a well-tuned main workstation or lift rig yet spends hours each week hunched over unmounted laptops, hard edges, or improvised benches—accumulating repetitive-strain injuries silently until numbness or chronic pain forces downtime. Test by auditing the worst secondary/travel workspace used weekly for neutral joint geometry, break cadences, and early neurological escalation rules.
- **Co-Dosing / Duplicate-Ingredient Collision Across Unmerged Lists:** A person or process combines items tracked only by brand or bundle name (OTC cold combos plus daily painkillers, multi-vendor APIs wrapping the same upstream quota, or stacked nutrient blends)—causing hidden absorption blocking or silent toxicity past daily limits. Test by flattening every active ingredient, unit (`mcg` vs `mg`), and shared dependency onto one canonical generic list and checking separation gaps and cumulative ceilings.
- **Threshold-Splitting & Unverified Channel Shift:** Controls that evaluate only single transactions or single email threads miss split purchase orders just under approval caps, staggered API bursts under per-request rate limits, or supplier bank-detail changes sent over compromised email—allowing silent budget drain or misdirected funds. Test by aggregating rolling 30–90 day spend/activity per entity and requiring out-of-band verification for every beneficiary or privileged-target change.
- **Contingent-Payout / Hold-Up Trap at Transition Boundaries:** Agreements negotiated smoothly during normal operations hide change-of-control consent vetoes, unhedged working-capital pegs, or buyer-controlled earn-out metrics that activate precisely at exit, migration, or renewal—giving counterparties sudden veto leverage over core proceeds. Test by auditing every material contract for assignment triggers and simulating worst-case post-handoff allocation shifts before entering exclusivity.
- **Envelope Bypass / Hidden Moisture or Leakage Path:** Finished outer surfaces look sealed and intact while missing kickout flashing, caulk-only seams, or broken vapor barriers channel wind-driven water, heat, or contaminants invisibly inside concealed structural cavities until rot or mold erupts. Test by tracing the complete drainage plane shingle-by-shingle under directional storm pressure, confirming every overlap sheds outward and downward without relying on sealant alone.
- **Shared-Capacity Bottleneck / Common-Neutral Overload:** Parallel branches or workloads that appear isolated at their breakers, quotas, or endpoints secretly share one return path—such as a same-phase multi-wire neutral, unisolated subpanel ground, or shared upstream rate-limiter—causing silent overheating or cascading trips under simultaneous peak demand. Test by firing all dependent loads concurrently and verifying every shared conductor, bus, or pool stays strictly within continuous-duty margins.
- **Single-Bottleneck Gate / Missing-Clue Stall:** Critical progression paths in campaigns, onboarding, or diagnostics depend on one fragile check, hidden clue, or single unbacked step so a single failed roll, skipped doc, or unavailable owner halts the whole workflow; test by simulating failure at every gatekeeper node and ensuring at least three independent clues or a fail-forward fallback keep momentum moving.
- **Theme-Inversion / Dark-Mode Asset Vanishing Act:** Transparent-background diagrams, equations, or hardcoded black-on-white callouts authored on a bright canvas turn invisible or blinding inside dark-mode readers, e-ink screens, or mobile reflow views; test every final artifact across light, dark, and sepia/grayscale rendering modes with explicit foreground/background contrast.
- **Border-Handoff / Uninsured Liability Void:** Multi-leg shipments, partner handoffs, or cross-entity workflows rely on ambiguous boundary labels (`FOB`, `DDP`, "handled downstream") without a named place, active importer/owner of record, or reconciled manifest—leaving cargo, data, or obligations stranded between parties while fees and penalties compound daily. Test by tracing one transaction across every jurisdictional or organizational seam and verifying exact custody, tax/legal standing, and documentation parity before dispatch.
- **Reverse-Flow Contamination / Return-Loop Value Bleed:** Uninspected inbound items—returned goods, re-queued failed payloads, or recycled drafts—re-enter live production inventory without quarantine, grading, safety/hazmat screening, or data wiping, leaking defects, fraud, or hazardous failures straight onto the next customer. Test by injecting a damaged, swapped, or hazardous item into the return/retry intake and confirming it hits an isolated quarantine gate with root-cause tagging before any reuse.
- **Control-Plane Outage / Unsafe-Default Activation:** A temporary blip in a feature-flag service, config store, or policy engine causes downstream callers missing explicit safe fallbacks to flip to new, untested, or overly permissive behavior across 100% of traffic simultaneously. Test by severing the control plane during startup and steady state and verifying every client holds its proven fail-closed default with bounded kill-switch cache TTLs.
- **Unbounded Traversal / Resource-Exhaustion Trap:** Automated crawlers, recursive importers, or sync jobs follow un-canonicalized links, redirect chains, or dynamic filter permutations with no depth cap, hop re-validation, or `finally` resource teardown—exhausting memory, tripping rate bans, or pivoting into internal addresses. Test by feeding synthetic infinite loops, slow/timed-out targets, and internal-IP redirects and verifying hard caps, egress filters, and clean process disposal hold.
- **Concatenated-Locale / Bidirectional Layout Rupture:** Hardcoded English sentence fragments, fixed-width UI containers, or raw date/number strings break grammar, clip CTAs by 30–40%, invert punctuation in RTL scripts, or corrupt `{variable}` placeholders once translated into production locales. Test every high-stakes screen and legal template against pseudo-localized expansion (`+40%`), RTL mirroring, and ICU pluralization edge cases (`0`, `1`, `2`, `many`).
- **Silent-Departure / Tacit-Knowledge Cliff:** A departing owner signs off a transition doc listing links and meetings without completing a reverse-shadow run, transferring team aliases, or checking 12-month recurring duties—leaving live incidents, vendor renewals, and seasonal approvals stranded with the only person who knew the undocumented steps. Test every handoff by having the incoming owner execute one routine task and one recovery drill unaided before the exit date.
- **Unacclimated Heat / Over-Hydration Inversion:** People operating in sudden high heat or humidity copy cool-weather pacing while forcing large volumes of plain water with zero sodium or stacking preventive NSAIDs—risking both exertional heat stroke and exercise-associated hyponatremia/renal injury simultaneously. Test by checking measured sweat-rate targets, sodium concentration, WBGT abort rules, and body-mass change direction (never gaining weight mid-event).
- **Reimbursement-Only / Unreachable-Consent Emergency Stall:** Emergency plans rely solely on reimbursement insurance or verbal "call me first" handoffs with no liquid deposit buffer, no 24/7 facility route, and no signed spending authorization ceiling—freezing urgent care precisely when the primary owner is unreachable or traveling. Test by simulating a 22:00 acute emergency while the owner is offline for 12 hours and confirming a local backup can authorize stabilization immediately.
- **Last-Click Hijack / Commission-Arbitrage Drain:** Affiliate or referral payouts release automatically on gross order capture with pure last-click cookies and no checkout suppression, allowing coupon extensions, brand-bidding ads, or self-referral refund loops to drain cash on conversions the business already won. Test by simulating a checkout coupon overwrite, an exact-match brand-keyword ad click, and a day-29 refund to verify net-revenue holdbacks and attribution locks block unearned payouts.
- **Upfront-Incentive / Margin-Inversion Blowout:** Compensation or partner plans reward signed gross bookings, steep discounts, or unbilled multi-year TCV with uncapped accelerators and no early-churn clawback—causing cash payouts to spike even while customer quality, realized margin, and cash collection collapse. Test every plan sheet against a 50%-discounted mega-deal and a 60% day-90 churn wave to verify payouts remain strictly positive-margin and cash-aligned.
- **Hidden-Buoyancy / Stray-Voltage Aquatic Fault:** Aquatic or wet-environment plans pass routine breaker tests and clean visual checks while skipping continuous equipotential bonding, dual-drain entrapment spacing, or hydrostatic relief when drained—turning a single stray fault, cracked drain cover, or high water table into a lethal shock, entrapment, or lifted shell. Test by auditing bonding continuity to every conductive item within 5 ft, checking VGB cover expiry/spacing, and verifying groundwater relief before dewatering.
- **Early-Departure / Blind-Apron Site Collision:** Site layouts pass static parking-count checks while omitting real semi-trailer swept paths, physical dock-restraint interlocks, and recessed-apron drainage—combining blind backing collisions, forklifts dropping off departing trailers, and flooded black-ice dock ramps in one shift. Test by overlaying a 53-ft swept path across occupied stalls, simulating a premature pull-away mid-unload, and checking sump capacity during a cloudburst.
- **Unfilled-Stem / Drift-Cascade Localization Failure:** Media, dubbing, or global asset workflows begin localization before picture/copy lock using mismatched frame rates (`23.976` vs `24`), raw muted-dialogue exports instead of filled M&E stems, and unconsented AI-voice reuse—creating late-reel lip-sync drift, dead silent audio holes, and legal takedowns simultaneously. Test by soloing the M&E stem, checking 2-pop sync at reel tail, and verifying signed synthetic-use riders before booking studio delivery.
- **Colliding-ID / Theme-Blind Vector Injection:** Design systems inline raw third-party SVGs containing colliding `<defs>` IDs (`clip0`), hardcoded `#000000` fills, and unsanitized `<script>` tags—causing broken masks across unrelated illustrations, invisible dark-mode controls, and XSS exposure inside the same release. Test by rendering two distinct assets together in dark mode and RTL while running an allowlist SVG sanitizer over every imported vector.
- **Collateral-IP / Self-Reviewed Appeal Spiral:** Automated ban-evasion rules sweep innocent users sharing a campus Wi-Fi or mobile `CGNAT` IP while routing contested appeals straight back to the original enforcing moderator using mutable post links—combining unfair lockouts, unverifiable history, and public backlash in one cycle. Test by simulating two unrelated accounts behind one IP, deleting the source post post-action, and verifying distinct-reviewer routing with immutable snapshots.
- **Offline-Door / Leaked-Code Opening Surge:** Live event check-in relies solely on congested venue Wi-Fi and mixes slow exception disputes into fast QR lanes right after a leaked uncapped sponsor promo code oversells workshop seating—freezing arrival queues and double-admitting stale transferred barcodes simultaneously. Test by cutting network connectivity at peak arrival rate, submitting duplicate offline QR scans, and auditing atomic promo-code caps pre-launch.
