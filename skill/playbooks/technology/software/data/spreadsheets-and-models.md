---
id: technology/software/data/spreadsheets-and-models
pillar: technology
subdomain: software
tags: [spreadsheets, excel, google-sheets, formulas, financial-modeling]
file_types: ["*.xlsx", "*.xlsm", "*.csv", "*.tsv", "*.gs"]
---
# Domain Playbook: Spreadsheets & Models

*Covers: Excel and Google Sheets models, multi-tab formula chains, lookup tables, dynamic ranges, array formulas, and CSV/export data integrity.*

## Map
- **Tab & flow architecture**: Raw Inputs / Assumptions -> Staging / Transformations -> Calculation Engine -> Summary / Outputs (strictly unidirectional flow, no circular feedback).
- **Formula & range mechanics**: Dynamic ranges (`INDEX/MATCH`, `XLOOKUP`, structured Tables) vs brittle fixed bounds (`SUM(B2:B50)`).
- **Precision & formatting boundary**: Underlying numeric/date serial values vs display formatting (`ROUND` vs decimal format mask).
- **Protection & governance**: Locked formula cells, input data validation lists, version tag, and reconciliation check cells.
- **Import/export interface**: Locale decimal/date separators (`.` vs `,`, `MM/DD` vs `DD/MM`), leading-zero IDs, and CSV formula injection (`=`, `+`, `-`, `@`).

## Simulate
- **Append-10-rows stress test**: Add 10 new rows at the bottom and 2 rows in the middle of raw input tabs; trace every downstream `SUM`, `SUMIFS`, `XLOOKUP`, and pivot table to verify ranges auto-expand rather than silently dropping rows `51..60`.
- **Broken formula & error propagation hunt**: Scan for `#REF!`, `#N/A`, `#VALUE!`, `#DIV/0!`, circular references, and hardcoded numbers buried inside formula columns (e.g., `=SUM(B2:B10) + 450`).
- **Zero / negative / edge input test**: Set unit volume to `0`, growth rate to `-20%`, and a lookup key missing from the mapping table; verify explicit error flags trigger instead of `IFERROR(..., 0)` masking broken joins.
- **Cross-tab reconciliation math**: Assert `Total Revenue (Summary) - SUM(Line Items) == 0.00` and Balance Sheet `Assets - (Liabilities + Equity) == 0.00` via an explicit top-banner `CHECK` cell.
- **CSV round-trip & injection test**: Export model output to CSV and inspect ZIP codes (`02139` stripped to `2139`), long account IDs (`1234567890123456` turned into `1.23E+15`), and cells starting with `=CMD(...)`.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Non-expanding fixed ranges (`B2:B100`) | Data grows to row 105 next month | Silent undercounting by omitting bottom rows with zero error |
| Blanket `IFERROR(VLOOKUP(...), 0)` | Typo in category name or unmapped SKU | Broken lookups silently treated as `$0`, distorting totals |
| Hardcoded overrides inside formula cells | Analyst types `=B5*1.2` or `4200` mid-column | Breaks model sensitivity; impossible to audit or update |
| `VLOOKUP` with unsorted approximate match | Fourth arg omitted (`TRUE` default) | Returns wrong row's value silently instead of `#N/A` |
| Display rounding vs `ROUND()` mismatch | Sum of displayed rounded rows != displayed total | Board deck / invoice fails reconciliation by pennies or dollars |
| Ambiguous `MM/DD` vs `DD/MM` CSV import | US vs EU locale opens shared CSV | `04/07/2026` silently swaps April 7 and July 4 |
| Merged cells in data tables | Sorting, filtering, or `ARRAYFORMULA` applied | Misaligned columns, broken lookups, and corrupted sorts |

## Edge Cases
- **Volatile functions at scale**: Heavy `INDIRECT`, `OFFSET`, `NOW()`, `TODAY()` across 50k rows triggers constant full recalculation and freezes workbooks.
- **Floating-point equality in `IF`**: `IF(A1 - B1 = 0, ...)` fails due to IEEE-754 drift (`1e-15`); compare `ABS(A1 - B1) < 0.0001` or `ROUND(..., 2)`.
- **Hidden rows/columns in `SUM` vs `SUBTOTAL`**: Filtered tables summed with `SUM` include hidden rows; use `SUBTOTAL(109, ...)` or `SUMIFS` intentionally.
- **Excel 1900 leap-year bug & Mac 1904 date system**: Mixing workbooks shifts dates by 1,462 days (4 years + 1 day); standardize ISO `YYYY-MM-DD`.
- **CSV formula injection on export**: Unsanitized user strings starting with `=`, `+`, `-`, `@`, `\t` execute formulas when opened in Excel.

## Personas
- **Month-13 Row Adder**: Appends 25 new rows to the Transactions tab 5 minutes before the finance review.
- **Blanket `IFERROR` Concealer**: Introduces a typo in a cost-center lookup key that quietly turns $400k of expenses into `$0`.
- **EU Locale Opener**: Opens a US-generated CSV export on a German Excel installation, mangling dates and commas.
- **Ad-Hoc Hardcoder**: Replaces one broken cell formula with a manual constant and forgets to tell anyone.

## Line-Level & Implementation Checks
- **Dynamic range & exact-match lookups**: Inspect formulas for fixed row bounds (`B2:B100` instead of structured tables/`INDEX`) and `VLOOKUP(..., TRUE)` / omitted 4th argument; require `FALSE` or `XLOOKUP`.
- **Formula error & hardcode scan**: Check cells for `#REF!`, `#N/A`, `#VALUE!`, `#DIV/0!`, blanket `IFERROR(..., 0)` hiding broken joins, and hardcoded constants embedded inside formula columns.
- **Explicit reconciliation `CHECK` cells**: Verify summary tabs include `ABS(Total - SUM(Items)) < 0.01` check cells and consistent `ROUND(..., 2)` usage.
- **CSV formula-injection & leading-zero guard**: In CSV/Apps Script exporters, verify cells starting with `=`, `+`, `-`, `@`, `\t` are escaped/quoted and ID/ZIP columns preserve string types.

## Verification Commands
- `python3 -c "import openpyxl; wb=openpyxl.load_workbook('model.xlsx', data_only=True); print([(s, r, c.value) for s in wb.sheetnames for r in wb[s].iter_rows() for c in r if str(c.value).startswith('#')])"` — scans cached workbook cells for Excel formula errors.
- `csvlint data.csv` (or Python `csv.reader` row-width check) — validates consistent column counts and UTF-8 encoding in CSV exports.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **CSV Export Formula Injection**: Sanitize CSV export cell values starting with formula trigger characters (`=`, `+`, `-`, `@`) to prevent spreadsheet applications from executing arbitrary injected formulas upon opening.
- **Financial Spreadsheet Model Circular Reference Calculation Loop**: Authoring financial spreadsheet data models with unhandled self-referencing cell formulas causes calculation stack overflow errors. Enable iterative calculation limits or break circular dependency loops.
- **Externalized Calculation Assumption Constants**: Hardcoded financial calculation parameters in spreadsheet models lead to silent accounting errors; enforce externalized assumption constants.
- **Spreadsheet Circular Reference Calculation**: Prevent unintended circular formula references in financial models, or explicitly configure iterative calculation settings with strict convergence thresholds if recursion is required.
- **Spreadsheet VLOOKUP Exact Match Omission**: Always set the fourth argument of `VLOOKUP` to `FALSE` or `0` for exact matching, because omitting it defaults to approximate matching on unsorted tables and returns erroneous lookup rows.
- **Spreadsheets Models Circular Reference Check**: Avoid unintended circular formula references in financial models to prevent calculation stoppage.
- **Spreadsheets Models Csv Formula Sanitize**: Sanitize CSV export cell values starting with formula trigger characters to prevent CSV injection.
- **Spreadsheets Models Vlookup Exact Match**: Set fourth argument of VLOOKUP to false for exact matching to prevent approximate matching errors.
- Sharing operational workbooks without protecting summary formula ranges invites accidental manual overwrites that silently freeze totals forever. Lock formula cells and color-code editable input cells distinctly.
- Burying tax rates, discount percentages, or conversion factors directly inside dozens of cell formulas makes updates error-prone and leaves stale numbers unnoticed; isolate all assumptions into one labeled input block referenced by formulas.
- Isolate every assumption such as tax rates, discount factors, and growth percentages into one clearly colored input tab referenced by cell address. Hardcoding constants inside nested formulas hides assumptions and causes silent update errors.

- When importing numeric IDs or account numbers longer than 15 digits as numbers, floating-point precision truncates trailing digits to zeros and merges distinct rows. Force text column formatting during import and quote identifier fields before opening CSV exports.
- When imported numeric columns default to text strings, aggregate functions like SUM silently skip those cells without raising an error and understate totals. Run an ISNUMBER validation check column and coerce imported fields explicitly before summarizing.
- When a heavy model is left in manual calculation mode and exported to CSV or PDF after updating inputs, downstream tabs write stale cached values with zero warning. Force a full workbook recalculation and stamp a calculated-at timestamp cell checked before every export.
- Opening a comma-delimited numeric export created in a period-decimal locale inside a comma-decimal spreadsheet silently parses numbers as text or shifts decimal magnitudes. Explicitly specify UTF-8 encoding, delimiter, and decimal separator during import instead of double-clicking CSV files.
- Copying raw date serials between workbooks using the 1904 date epoch and templates using the 1900 epoch silently shifts dates by four years and one day. Standardize all shared templates on one epoch and exchange cross-workbook dates as ISO-8601 strings.
- Pairing interactive table filters with plain SUM formulas displays misleading grand totals that still include hidden rows while analysts read the view as a filtered subset. Use SUBTOTAL or AGGREGATE functions for filtered summary blocks and label total rows clearly.
- Manually hiding rows to make executive charts look cleaner still includes those values in standard SUM formulas, creating mismatched visuals and overstated totals. Use explicit filtered tables with SUBTOTAL or documented exclusion flags so excluded records stay transparent.
- Pasting static values over one intermediate tab during a late edit severs downstream recalculation links while leaving upstream inputs editable, causing silent divergence with no clean rollback path. Snapshot the full workbook before freezing values and document every hardcoded break point in a versioned change log.
- Opening large delimited exports directly inside desktop spreadsheet software silently drops rows past the grid ceiling, skewing totals without breaking formulas. Check raw line counts prior to import and process files above row limits in a database or streaming script.
- Sending ad-hoc emailed workbook copies named final leads busy reviewers to patch outdated sheets and silently overwrite peer edits during close weeks. Maintain a single locked source workbook with named version snapshots and change-approval permissions.
- Using a standard summation function on a filtered table silently totals hidden rows, producing overstated subtotals that look accurate. Replace it with a visibility-aware aggregation function whenever users filter or hide rows in reporting tabs.
- Combining volatile functions such as NOW or OFFSET inside large dynamic array formulas forces full-workbook recalculation on every single cell edit and stalls collaborative sheets. Replace volatile range offsets with structured INDEX references and isolate timestamps in a single static input cell.
- When a forecast workbook pulls inputs from external files with manual update prompts disabled and no data-freshness timestamp, analysts make decisions on outdated numbers without realizing it. Display an explicit last-refreshed date cell next to key outputs and flag values older than the reporting cycle.
- When financial tabs compare summed decimal values using raw equality checks, binary floating-point rounding dust causes exact-match balances to trigger false variance alerts. Round currency comparisons to the smallest monetary unit or compare absolute differences against a sub-cent tolerance.
- Exporting large analytical tables into legacy workbook formats or past the million-row worksheet ceiling silently drops trailing transactions without raising visible summary errors. Validate exact exported row counts against source query totals before presenting downstream totals.
