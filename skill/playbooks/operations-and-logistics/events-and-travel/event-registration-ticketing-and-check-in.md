---
id: operations-and-logistics/events-and-travel/event-registration-ticketing-and-check-in
pillar: operations-and-logistics
subdomain: events-and-travel
tags:
  - event-registration
  - ticketing
  - check-in
  - badges
  - waitlists
file_types:
  - "*.md"
  - "*.txt"
  - "*.csv"
  - "*.json"
  - "*ticket*"
  - "*registration*"
  - "*check-in*"
  - "*badge*"
---
# Domain Playbook: Event Registration, Ticketing & Check-In

*Covers: Ticket tiers and hard capacity quotas, atomic reservation/oversell locks, promo-code/bot abuse prevention, waitlist expiration waves, attendee accessibility/dietary data capture, on-site QR/badge check-in throughput math, offline network fallback queues, ID/reprint anti-scalping checks, and refund/transfer cutoffs.*

## Map
1. **Inventory, Tiers & Oversell Protection**: Bind every ticket tier, workshop seat, and VIP allotment to a single atomic capacity ledger constrained by legal room occupancy—never separate disconnected spreadsheets or unguarded promo-code pools.
2. **Checkout, Promo Abuse & Waitlists**: Enforce per-order limits, single-use or domain-restricted sponsor/press codes, bot protection on high-demand drops, explicit refund/transfer deadlines, and timed auto-expiring waitlist offers.
3. **Check-In Throughput & Hardware Sizing**: Calculate peak arrival rate (often 60–70% of attendees in the final 30 minutes before keynote), size scanning lanes (`dwell_time * peak_arrivals / window`), pre-sort alphabetical/QR fast lanes, and stage spare printers, power strips, and consumables.
4. **Offline Fallback, Privacy & Exceptions**: Pre-cache an encrypted offline attendee roster on local check-in devices for venue Wi-Fi outages, define ID-check rules for badge reprints/transfers, and minimize attendee PII displayed on badges or printed manifests.

## Simulate
- Drop 500 concurrent buyers onto the last 10 workshop seats plus a leaked 100%-off sponsor promo code: do atomic DB locks block overselling and prevent unverified redemptions?
- Cut venue Wi-Fi and cellular signal at 08:25 AM with 400 attendees standing in the registration lobby: can staff switch immediately to cached offline lookup and keep lines moving under 20 seconds per guest?
- Run a fake screenshot of someone else's QR code through the scanner at two separate desks: does instant redeemed-state sync reject duplicate entry and route reprints to a supervised help desk?

## Line-Level & Implementation Checks
- **Atomic Capacity & Promo Caps**: Verify ticket inventory decrements transactionally with short checkout-hold expiry (`10–15 min`), and verify promo codes carry hard max-redemption caps, expiration dates, and tier scoping.
- **Peak Arrival Lane Math**: Check staffed lane count against `peak_30min_arrivals * avg_seconds_per_checkin / 1800`; separate pre-registered fast-scan lanes from payment/name-change troubleshooting desks.
- **QR Replay & Transfer Controls**: Confirm scans mark tickets redeemed atomically across all check-in stations and invalidate old QR barcodes automatically upon ticket transfer or refund.
- **Data Minimization & Accessibility**: Confirm badges omit sensitive details (personal email, dietary allergies, payment tier unless needed), and verify accessibility/interpreter/dietary counts lock ahead of catering/venue cutoffs.

## Verification Commands
```bash
# Scan registration/ticketing specs for missing offline fallback, uncapped promo codes, non-atomic inventory, or uninvalidated transfers
rg -ni "(TBD|TODO|no offline|uncapped promo|shared sheet|no refund cutoff|keep old qr|no help desk|wifi only)" *ticket* *registration* *check-in* *badge* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Disconnected ticket/workshop caps** | Tracking partner comps, press, and paid tiers in separate sheets | Total registrations silently exceed fire-marshal room capacity |
| **Uncapped / unscoped promo codes** | Publishing reusable VIP or comp codes with no redemption limit | Leaked codes get shared on forums, draining revenue and filling seats |
| **Cloud-only check-in scanners** | Relying exclusively on live venue Wi-Fi with zero offline roster | Morning network congestion halts entry and pushes lines into the street |
| **Mixed fast-scan & exception lines** | Handling name changes, lost IDs, and unpaid invoices at main lanes | One 5-minute exception stalls 80 ready-to-scan attendees behind them |
| **Static QR codes after transfer/refund** | Reissuing or refunding a ticket without revoking the old barcode | Scalpers or prior owners scan in first, locking out legitimate buyers |
| **Unmeasured dietary/ADA cutoffs** | Letting registration edits run past caterer/interpreter lock dates | Guests with severe allergies or mobility needs arrive unsupported |

## Edge Cases
- **Double-Printer Ribbon Jam at Peak Opening**: Badge printers running nonstop from 08:00 fail on misaligned thermal stock or empty ink rolls; pre-stage cold-spare printers, pre-loaded badge trays, and manual Sharpie/sticker fallback kits.
- **Corporate Group Registration Placeholder Names**: Companies buy 20 seats under one buyer's email (`TBD Attendee`), producing duplicate badges and broken name lookups on event morning unless reassignment deadlines fire 72 hours prior.
- **Timezone Confusion on Drop & Waitlist Expiry**: Listing "sales close 12:00" without explicit timezone (`UTC` vs venue local) prematurely locks out remote buyers or expires valid waitlist holds overnight.
- **Silent Duplicate-Scan During Offline Sync**: If two offline lanes scan the same QR code before reconnecting, conflict resolution must flag duplicate check-ins visibly to security rather than silently merging one away.

## Personas
- **Registration & Ticketing Lead**: Needs atomic inventory locks, scoped promo-code caps, automated transfer revocation, and clean waitlist expiration waves.
- **On-Site Check-In Supervisor**: Needs realistic peak-arrival lane math, isolated exception/help desks, offline-capable scanner caches, and pre-staged printer spares.
- **Attendee / Safety Coordinator**: Needs frictionless QR entry, revoked stale barcodes, privacy-safe badges, and timely lock-in for accessibility and dietary accommodations.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When promo codes for sponsors, staff, or press lack hard redemption caps, expiry timestamps, and tier scoping, leaked codes circulate publicly and fill paid inventory with zero-revenue seats; enforce atomic per-code caps and explicit allowed-tier bindings on every discount code.
- When check-in operations depend solely on live cloud connectivity with no cached offline attendee roster, congested venue Wi-Fi stalls the entire opening wave at the door; sync encrypted local lookup snapshots to every scanning station prior to doors open and test airplane-mode recovery.
- When exception handling (refunds, name edits, missing receipts, badge reprints) shares the same physical lanes as fast QR check-ins, single complex disputes trigger compounding queue collapses; isolate a dedicated troubleshooting desk so main entry lanes sustain steady sub-20-second scans.
- When ticket transfers or refunds fail to revoke the original QR barcode immediately, stale screenshots or scalped duplicates check in first and lock out rightful attendees; rotate token identifiers atomically on every transfer/refund and flag cross-lane duplicate scans in real time.
