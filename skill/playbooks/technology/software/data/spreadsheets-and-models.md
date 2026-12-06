---
id: technology/software/data/spreadsheets-and-models
pillar: technology
subdomain: software
tags: [spreadsheets, excel, google-sheets, formulas, financial-modeling]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
