---
id: creative-and-media/publishing/book-launches-and-distribution
pillar: creative-and-media
subdomain: publishing
tags: [book-launch, distribution, publishing, metadata, marketing]
file_types: ["*.epub", "*.yaml"]
---
# Domain Playbook: Book Launches and Distribution

*Covers: Indie and hybrid book launches, ISBN/print distribution, ARC teams, category metadata, and launch-week plans.*

## Map
- **Edition & ISBN Matrix**: Separate ISBNs for eBook, paperback, hardcover, and audiobook; DRM and exclusivity choices.
- **Distribution Channel Map**: Direct store, wide aggregators (IngramSpark/Draft2Digital), vs. KDP Select exclusivity tradeoffs.
- **Metadata & Discoverability Kit**: Subtitle keywords, BISAC categories, back-cover blurb hook, and comp titles.
- **90-Day Pre-Launch Runway**: Cover reveal, ARC (Advance Reader Copy) seeding, pre-order links, and launch-week promos.
- **Format & Proof QA Gate**: Interior epub reflow checks, print trim/bleed proof, and front/back-matter cross-links.

## Simulate
1. **90-Day Runway & Lead-Time Math**: Work backward from Launch Day `T-0`:
   - `T-90`: Final manuscript lock + cover mechanical specs.
   - `T-60`: Physical print proof ordered & inspected (`10-14` business days shipping!).
   - `T-45`: ARCs distributed to early reviewers (need `3-4 weeks` to read and draft Day-1 reviews).
   - `T-14`: Retailer metadata, Look-Inside sample, and series linking verified live.
   Flag any launch plan ordering physical proofs at `T-10`.
2. **Thumbnail & Blurb 5-Second Test**: Shrink the cover to `120px` wide (mobile search result size). Verify title and author name remain readable at a glance, and verify the first 2 lines of the blurb hook stakes before the "Read more" fold.
3. **Royalty & Print-Cost Margin Math**: Calculate `List Price * Retailer Split (40-70%) - Print Cost` across wholesale channels (Ingram 55% discount). Ensure discounted retail promos never result in negative royalties per unit.
4. **30% Launch-Budget / Time Cut Test**: Strip paid ads and complex virtual tour stops by 30%; verify whether owned email list, podcast guesting, and ARC review momentum still hit baseline launch goals.
5. **Cross-Device ePub & Physical Proof Inspection**: Test `.epub` across Kindle Previewer (dark mode, large font, iOS/e-ink) and physically inspect paperback margins, gutter width (`>= 0.75 in` for 300+ pages), and spine alignment.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Same-Week Proof & Launch | Uploading print PDF 5 days before launch | Delayed shipping or broken margins hit early buyers |
| Tiny-Font Cover Thumbnail | Delicate script font unreadable at 120px Amazon grid | Invisible in search results; low click-through rate |
| Wholesale Discount Trap | Pricing 350-page color paperback at $12.99 on Ingram | Author owes money per wholesale return or order |
| Zero ARC Lead Time | Sending ARCs 4 days before release | Launches with 0 reviews; paid promos convert poorly |
| Broken Back-Matter Funnel | Final page ends abruptly with no Book 2 link or newsletter | Loses highest-intent readers right at peak excitement |
| Locked Wrong Category / Keywords | Listed in broad mismatch category with wrong audience | Algorithm serves book to wrong buyers; high return rate |

## Edge Cases
- **KDP Select vs. Wide Distribution**: Remember KDP Select enforces 90-day eBook exclusivity (cannot sell eBook on Gumroad, Apple, or Kobo during active enrollment—only paperbacks can go wide).
- **Pre-Order Penalty Risks**: Platforms penalize missed pre-order upload deadlines with 12-month pre-order bans; never set a live pre-order date before manuscript is >= 90% finished.
- **Audiobook Production**: Budget `6-8 weeks` for narrator casting, ACX/Findaway mastering (`-23 to -18 LUFS`, `-3 dB` max peak, room-tone tails), and retail QC approval.

## Personas
- **Cold Bookstore Browser**: Sees 120px cover + first 2 blurb lines; buys or bounces in 10 seconds.
- **ARC Early Reviewer**: Needs clean epub/PDF early and a frictionless Day-1 review reminder link.
- **Indie Bookstore / Library Buyer**: Requires returnable wholesale terms, clean BISAC tags, and standard Ingram discount.
- **Print-on-Demand QC Checker**: Auto-rejects low-DPI covers, text in bleed zone, or mismatched ISBN barcodes.

## Line-Level & Implementation Checks
- **Edition-to-ISBN Uniqueness**: Verify eBook, paperback, hardcover, and audiobook rows in the metadata sheet each have a distinct 13-digit ISBN (`978-...` / `979-...`) with valid ISBN-13 check digit and zero duplicates.
- **Launch Timeline Lead-Time Gate**: Check launch schedule rows so physical print proof order is `<= T-60` days, ARC distribution is `<= T-45` days, and pre-order upload deadline has `>= 10 days` buffer before platform lock.
- **Wholesale Royalty Margin Floor**: Compute `List_Price * (1 - Wholesale_Discount) - Print_Cost` per print edition; flag any pricing where net royalty is `<= $0.00` on 55% IngramSpark wholesale orders.
- **EPUB Validation & Back-Matter Links**: Verify `.epub` passes `epubcheck` with zero errors, TOC links resolve, and back-matter "Next Book / Newsletter" CTA link appears at the end of the final chapter.
- **Print Trim, Bleed & Gutter Specs**: Confirm print PDF page count, trim size (e.g., `6x9 in`), bleed (`0.125 in` on outer edges), and inner gutter (`>= 0.75 in` for 300+ pages) match cover spine width math.
- **Metadata & Blurb Hook Check**: Verify subtitle, 7 backend keywords, BISAC codes, and first 2 lines of back-cover/retail blurb are populated without `TBD` placeholders.

## Verification Commands
```bash
# Validate ISBN-13 check digits and uniqueness in book metadata CSVs
python3 -c "import csv, glob; [print(f, r) for f in glob.glob('*.csv') for r in csv.DictReader(open(f)) if r.get('isbn') and sum((1 if i%2==0 else 3)*int(c) for i,c in enumerate(r['isbn'].replace('-',''))) % 10 != 0]"
# Check EPUB archive structure and OPF manifest integrity
for f in *.epub; do [ -f "$f" ] && python3 -c "import zipfile, sys; z=zipfile.ZipFile(sys.argv[1]); assert 'META-INF/container.xml' in z.namelist(), 'Missing container.xml'; print(sys.argv[1], 'OK', len(z.namelist()), 'entries')" "$f"; done
# Scan launch plans and metadata YAML/MD for unresolved placeholders
rg -n "(TBD 2>/dev/null |TODO|PLACEHOLDER)" *.md *.yaml || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always embed an interactive "Sample / Next Book" link in the first 10% or very last screen of an eBook (not after 6 pages of acknowledgments) because Kindle marks books "finished" early.
- **Book Launch Pre-Orders Split Across Uncoordinated Retailers**: Announcing a book launch without verifying identical metadata, ISBN bindings, and synchronized publication dates across print, ebook, and audio retailers fragments reviews and confuses buyers during peak launch week. Lock BISAC categories, pricing, and on-sale dates in one distribution sheet and verify live retailer pages ahead of launch day.
- **Book Launch Without Advance Reader Copy Lead Time**: When a book release schedules marketing only after publication day without sending advance reader copies 6 to 8 weeks early, launch week has zero social proof; distribute ARCs at least six weeks pre-launch.
- **Book Distribution Selecting Broad Misaligned Categories**: When a book release picks generic top-level retail categories instead of specific reader-matched BISAC subcategories, algorithmic recommendations surface the book to wrong audiences; research comparable titles and select accurate niche categories.
- **Book Metadata Changes After Pre-Order Submission**: Altering trim size, page count, or ISBN metadata after submitting pre-order files to distributors causes spine-width mismatches and split catalog listings. Freeze trim, ISBN, and BISAC metadata before uploading pre-order proofs.
- **Self-Published Book Print ISBN Barcode Mismatch**: Printing physical books without embedding a 13-digit EAN-13 barcode matching assigned ISBN numbers causes bookstore distribution rejection. Embed vector EAN-13 barcodes on back cover artwork matching assigned ISBNs.
- **Digital EPUB File Unmanifested Asset Validation Rejection**: Generating EPUB e-books with unlisted font or image files in package OPF manifests causes e-reader distribution rejection. Validate EPUB archives using epubcheck before distributor uploading.
- **EPUB Embedded Font Obfuscation Failure**: Apply standard font obfuscation algorithms to proprietary embedded OTF/TTF fonts in EPUB files to comply with distributor licensing mandates.
- Concentrating every marketing effort on day-one release buzz while omitting follow-up review requests leaves new titles stalled below storefront visibility thresholds weeks later. Schedule gentle email follow-ups to advance readers and early buyers across the first thirty days post-launch.
- Exporting EPUB manuscripts from word processors without validating internal hyperlink anchors breaks chapter navigation on e-ink readers and triggers storefront quality rejections. Validate EPUB files with automated conformance checks and preview across multiple screen sizes before launch.
- Designing a book cover entirely in an RGB digital workspace results in dull, muddy colors when sent to an offset printer because CMYK cannot reproduce the same luminous gamut. Fix: Convert the design workspace to a specific CMYK color profile (e.g., SWOP) and soft-proof the artwork before exporting the final PDF.
- Applying
- Using standard short hyphens (-) or double hyphens (--) in formal print typesetting instead of proper em dashes (—) breaks typographic standards. Fix: Configure publication software auto-correct to substitute em dashes (—) for parenthetical breaks and en dashes (–) for ranges.
- Reusing a withdrawn ISBN for a new format (e.g., applying the hardcover ISBN to the audiobook) corrupts global retail distribution catalogs and prevents sales tracking. Fix: Assign a mathematically distinct, unique ISBN-13 identifier for every separate format, edition, and language of a published work.
- Full-justifying narrow text columns without enabling automated hyphenation creates distracting vertical 'rivers' of white space through body copy. Fix: Enable language-aware hyphenation rules or switch to flush-left ragged-right alignment for narrow columns.
- Leaving a single word on the last line of a paragraph (orphan) at the very top or bottom of a new page disrupts the reader's visual flow and looks unprofessional in print. Fix: Enforce strict tracking, kerning, and hyphenation rules in the typesetting software, or modify the copy slightly to pull text forward or backward.
- Defining rich black background colors with 400% total ink coverage (100C 100M 100Y 100K) causes wet offset ink saturation, paper cockling, and smudging. Fix: Limit total ink coverage (TAC) to a maximum of 300% (e.g., 60C 40M 40Y 100K) for dark rich black print backgrounds.
- Converting custom Pantone spot colors to standard process CMYK without calculating Delta-E color difference tolerances introduces noticeable brand color shifts. Fix: Soft-proof Pantone spot color CMYK conversions against official Pantone color bridge guide profiles to ensure Delta-E values remain under 2.0.
- Printing adjacent high-contrast solid color shapes without applying prepress trapping (choke/spread) reveals bare white paper gaps during slight mechanical press registration drift. Fix: Apply a 0.25pt automatic vector stroke trap (spread) to light objects overlapping darker background colors.
- When exporting print cover artwork at exact trim dimensions, slight mechanical cutting shifts expose bare white paper slivers along edges; extend background color and images past the trim line by standard bleed margin.
- When finalizing cover artwork before interior formatting locks the exact page count and paper stock, spine width drifts and bleeds text onto cover faces; wait for final interior PDFs before exporting cover templates.
- Test book cover designs shrunk down to small 100-pixel mobile search thumbnails before locking artwork. Intricate title typography that looks crisp full-screen turns illegible inside crowded retailer grids.
- Exporting narrative books as fixed-layout EPUBs prevents readers from resizing fonts and wraps lines poorly on small e-ink screens. Use semantic reflowable EPUB exports and test across two major reader apps.
- When assigning the same ISBN to paperback, hardcover, and ebook formats, bookstore distributors collide metadata and misroute fulfillment; allocate a distinct ISBN for every format and major revised edition.
- Assigning a targeted book to overly broad storefront categories hides it beneath mainstream incumbents and weakens early discovery. Research specific accurate sub-categories before final metadata upload.
- Send advance reader copies at least eight to twelve weeks before launch day so early reviews populate retailer pages when public announcements begin. Launching cold without verified reviews lowers click-to-purchase conversion during the critical opening week.
- Waiting until release day to gather reader reviews leaves retail listings blank during peak launch-week discovery algorithms; distribute advance reader copies six to eight weeks early to seed verified launch-day reviews.
- Designing paperback wrap covers before locking final interior page count and paper stock thickness shifts spine text off-center on physical print runs; regenerate cover PDF templates directly from the printer spine calculator after layout freezes.
- Assigning a single ISBN across hardcover, paperback, and ebook formats breaks retail catalog ingestion and splits sales rankings across distributors. Allocate distinct ISBN identifiers per format and verify metadata parity before submitting distributor uploads.
- Relying on one release-day announcement misses subscribers who travel, skip inbox checks, or need social proof before purchasing. Plan a spaced sequence covering preview, launch, and final reminder.
- Announcing a book strictly on publication day gives retailers zero early demand signals and forfeits algorithmic discovery momentum during launch week. Open pre-orders and seed advance reader copies several weeks ahead to consolidate launch-week reviews and sales velocity.
- When releasing a print edition based solely on digital PDF previews, darker CMYK inks and spine wrap shifts slip into bulk stock; always order and inspect a physical proof copy before opening wide distribution.
- Uploading rough draft manuscripts to meet early preorder deadlines risks delivering typo-laden files automatically to Day-One buyers. Track distributor file-lock cutoffs several days before launch date.
- Include a single low-friction link inside the final pages inviting readers to download a companion checklist or join an author update list. Finishing readers are peak-trust advocates who disappear silently without a clear next step.
- Lock printer proofs, ISBN metadata, and distributor shipping lead times before setting public pre-order release dates. Slipping printing schedules trigger retailer penalties and disappointed pre-order buyers.
- Uploading cover files and final interior PDFs on release week leaves retail stores displaying placeholder covers and broken lookup listings due to multi-week distributor ingestion queues. Freeze metadata and submit approved assets several weeks ahead of street date.
- Approving print-on-demand books purely from digital PDF previews hides narrow gutter margins, dark cover inks, and awkward page breaks that only appear physically on paper. Always order and inspect at least one physical proof copy before opening public distribution channels.
- When regenerating EPUB files after late chapter renames, stale internal anchors jump readers to the wrong page or nowhere; run automated EPUB validation and click through every TOC entry on a target reader app.
- Assigning one ISBN to both hardcover, paperback, and ebook formats breaks distributor SKU mapping and sales aggregation. Allocate a distinct ISBN per format and binding before submitting metadata.
- Locking paperback cover artwork before interior page count and paper weight are finalized pushes spine titles onto the front or back cover. Generate the printer wrap template only after interior pagination freezes.

