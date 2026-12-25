# Candidate: Silent manual link refreshes freeze financial models on stale snapshots

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: When a forecast workbook pulls inputs from external files with manual update prompts disabled and no data-freshness timestamp, analysts make decisions on outdated numbers without realizing it. Display an explicit last-refreshed date cell next to key outputs and flag values older than the reporting cycle.
Source Context: Multi-tab operational forecast spreadsheet linked to monthly source exports
Evidence: Numerical computing and modeling standards note that hidden precision or stale-input assumptions propagate silently into downstream calculated totals.
