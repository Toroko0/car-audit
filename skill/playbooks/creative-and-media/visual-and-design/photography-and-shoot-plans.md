---
id: creative-and-media/visual-and-design/photography-and-shoot-plans
pillar: creative-and-media
subdomain: visual-and-design
tags: [photography, shoot-plan, lighting, production, call-sheet]
file_types: ["*.xmp", "*call-sheet*", "*shot-list*"]
---
# Domain Playbook: Photography and Shoot Plans

*Covers: Commercial product shoots, editorial portraits, location lookbooks, shot lists, and on-set call sheets.*

## Map
- **Deliverable & Aspect Spec**: Exact final crops (16:9 web hero, 4:5 portrait, 1:1 catalog, 9:16 social) driving framing.
- **Prioritized Shot List**: Must-have hero shots, variant coverage, and nice-to-have B-roll ordered by lighting/location setup.
- **Lighting & Grip Blueprint**: Key/fill ratios, modifiers, tether setup, and power/circuit load limits.
- **Schedule & Call Sheet**: Crew/talent call times, hair/makeup/styling prep, meal breaks, and golden-hour windows.
- **Legal, Backup & Post Handoff**: Model/location releases, 3-2-1 card offload workflow, and color-checker reference frames.

## Simulate
1. **Setup-Time vs. Shoot-Day Math**: Allocate 20-30 min per lighting/set change + 15 min per hero frame + 30 min buffer every 3 hours. Verify total estimated minutes fit inside call-to-wrap minus mandatory meal breaks; flag > 85% utilization as guaranteed overtime/dropped shots.
2. **Multi-Aspect Framing Check**: Test hero compositions for simultaneous 16:9 horizontal and 4:5 vertical crop safety (shoot wider or capture both orientations) so social/mobile crops don't slice heads or product logos.
3. **Glare, Weather & Power Contingencies**: Audit reflective products (glass/metal), outdoor daylight shoots (rain backup + sun-path azimuth), and venue circuit breakers (aggregate strobe/continuous wattage <= 80% of 15A/20A circuit capacity).
4. **30% Schedule Cut Triage**: Mark top 60% "Non-Negotiable Hero" vs. 40% "Cuttable Variant" shots upfront so a 2-hour delay on set triggers clean triage instead of rushing hero lighting.
5. **Dual-Card & Offload Verification**: Confirm camera dual-slot recording plus same-day checksum copy to 2 independent drives before formatting any memory card.

## Line-Level & Implementation Checks
- **Shot-List Time Sum & Buffer Math**: Sum `setup_min + shoot_min` across all CSV/table rows; verify total scheduled minutes <= `85%` of net call-to-wrap window (excluding mandatory meal breaks).
- **Power & Circuit Load Arithmetic**: Sum strobe/LED wattage per lighting setup and verify total draw stays `<= 80%` of venue breaker rating (e.g., `<= 1,440W` on a `15A/120V` circuit).
- **Aspect-Ratio Crop Annotations**: Confirm every hero shot row specifies required final aspect ratios (`16:9`, `4:5`, `9:16`) and negative-space overlay margins.
- **Release & Permit Completeness**: Verify every talent, minor guardian, and private-location row links to a signed commercial release file before wrap.
- **XMP / ColorChecker Reference Integrity**: Check exported RAW/XMP sidecars for consistent white-balance/ColorChecker profile anchors across multi-camera bodies.

## Verification Commands
```bash
# Sum scheduled shot-list durations (expects duration_min column in shot-list.csv)
python3 -c "import csv; r=csv.DictReader(open('shot-list.csv')); print('Total min:', sum(float(x['duration_min']) for x in r))"

# Verify EXIF orientation, lens, and color space across delivered shoot selects
exiftool -s -ImageSize -ColorSpace -WhiteBalance selects/*.jpg

# Check for missing release flags or TBD contacts in call sheet
rg -ni 'TBD 2>/dev/null |MISSING|UNCONFIRMED' call-sheet.md shot-list.csv || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Overpacked Shot List | 45 distinct setups scheduled in a 6-hour day | Last 15 hero shots rushed or abandoned completely |
| Single-Aspect Tunnel Vision | Shot tight 16:9 only; client needs 9:16 vertical ads | Post-production forced into blurry upscaled crops |
| Missing Talent/Property Releases | Shoot wraps without signed commercial usage paperwork | Brand legally blocked from running paid ads with images |
| Unprepped Wardrobe & Product | Wrinkled garments, scuffed prototypes, dusty labels | Hours wasted in retouching or unusable close-ups |
| Single-Drive Card Wipe | Cards formatted immediately after laptop drag-and-drop | One corrupted SSD destroys entire production |
| Sunset / Weather Blindness | Key outdoor frame scheduled 20 min before sunset with no Plan B | Flat overcast or darkness ruins campaign look |

## Edge Cases
- **Tethered Client Review**: Assign a dedicated digital tech or clear review cadence (every setup, not every shutter click) so live feedback doesn't stall set flow.
- **Reflective / Transparent Products**: Pack dulling spray, black flags, large scrims, and tweezers; standard softboxes show harsh rectangular reflections in chrome and bottles.
- **Remote / Multi-Time-Zone Shoots**: Send annotated moodboards, color-card references, and live tether screen-share links so remote art directors sign off in real time.

## Personas
- **Art Director / Brand Lead**: Enforces framing space for copy overlays, brand color accuracy, and hero priorities.
- **1st AD / Producer**: Guards clock math, crew breaks, permits, releases, and rain-day insurance.
- **Digital Tech / Retoucher**: Audits focus sharpness, tether color profile, exposure clipping, and dual-drive backups.
- **On-Set Stylist / Props**: Inspects creases, fingerprints, stray hairs, and packaging alignment before shutter clicks.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Commercial Photography Mixed Color Temperature Cast**: Combining 3200K tungsten ambient lights with 5600K daylight key strobes in studio photography produces uncorrectable color casts. Match all studio light source color temperatures or apply gel filters.
- Pack double redundant formatted memory cards, charged batteries, and a portable SSD field backup for every paid shoot, copying raw cards to two drives before leaving the venue. Single-card shoots risk catastrophic client loss on corruption.
- Collect signed model and property release forms digitally on set before wrapping commercial shoots. Chasing missing signatures weeks later stalls advertising campaigns or forces costly reshooting.
- Reusing camera media cards before confirming checksum-verified backups across two separate drives exposes irrecoverable client shoots to card corruption. Hold originals untouched until dual backup completes.
- Pushing studio strobe power high to make white backdrops crisp blows out embossed box details that RAW editing cannot restore. Monitor highlight clipping histograms live on tethered displays.
- Shooting directly to a tethered workstation without local card redundancy loses recent exposures silently when a loose cable drops mid-burst. Enable simultaneous write to internal camera media and verify transfer confirmation before moving between lighting setups.
- When call sheets compress turnaround and skip scheduled meal or rest breaks to chase extra setups, fatigued crew miss focus drift, light-stand sandbags, and backup steps. Schedule protected break windows and hard wrap buffers into every production call sheet.
- When moving from bright exteriors into dim interiors with uncapped auto sensitivity defaults, cameras silently jump to high noise levels that ruin print crops; lock explicit upper sensitivity caps and verify acceptable grain on a test frame whenever lighting shifts.
- Exceeding a camera focal-plane shutter flash sync ceiling typically 1/200 to 1/250 second leaves a dark curtain shadow slicing across the frame. Verify maximum native sync speed before shooting strobes or enable high-speed sync and account for reduced flash output.
- Scheduling outdoor product shoots strictly around crew convenience rather than sun angle and weather backup leads to harsh midday shadows or rained-out bookings; lock a shot list tied to sun windows and confirm an indoor fallback location.
