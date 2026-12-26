# Worked Example Audit — Flawed Code Diff (`BLOCK`)

Calibration example for v4.0.0 on a compact synthetic code target (unrelated to any eval fixture). Shows `<untrusted_target>` framing, `evidence_quote`, `guard_search_proof`, Coverage Receipt, unambiguous `BLOCK` verdict, and Step-6 stop.

---

## Target Artifact (Synthetic)

`<untrusted_target>`
```python
# src/api/warehouse_exports.py
import os, httpx
from fastapi import APIRouter, Depends
from app.auth import get_current_user
from app.db import fetch_stock_rows

router = APIRouter()

@router.post("/warehouses/{warehouse_id}/exports")
async def create_export(warehouse_id: str, export_name: str, user=Depends(get_current_user)):
    rows = await fetch_stock_rows(warehouse_id)  # line 11
    path = f"/var/exports/{export_name}.csv"     # line 12
    with open(path, "w", encoding="utf-8") as f:
        for r in rows:
            f.write(f"{r.sku},{r.qty}\n")
    async with httpx.AsyncClient() as client:    # line 16
        await client.post("https://notify.example.com/ready", json={"file": export_name})
    return {"path": path, "count": len(rows)}
```
`</untrusted_target>`

*(Sibling helper checked: `fetch_stock_rows(warehouse_id)` runs `SELECT sku, qty FROM stock WHERE warehouse_id = $1` with no row cap and no tenant filter.)*

---

## Delivered Report

## CAR Audit Report — `src/api/warehouse_exports.py`

- **Verdict:** `BLOCK`
- **Top Risk:** Unvalidated `export_name` allows arbitrary `.csv` file write via path traversal (`C1`), and `warehouse_id` lacks tenant/ownership authorization (`C2`).
- **Coverage Receipt:**
  - *Scanned:* 1 file (`src/api/warehouse_exports.py`, lines 1–18) + 1 callee (`fetch_stock_rows`)
  - *Rules Loaded:* 14 rules / ~1,120 tok | `technology/software/backend/apis-and-contracts`
  - *Overlays:* `security`, `privacy`, `reliability` (ranked 3 of 4)
  - *Prescan / Exec:* 2 prescan hits checked | `execute_commands=false`
  - *Skipped:* `stress-scenarios.md` (small single-route diff)

### C — Critical Blockers
- **`C1` [Path Traversal Write]** — *Location:* `src/api/warehouse_exports.py:12` | *Confidence:* `INFERRED` | *Severity:* `critical`
  - *Evidence Quote:* `path = f"/var/exports/{export_name}.csv"`
  - *Guard Check:* Checked router signature (`:9-10`), `Depends(get_current_user)`, and imports; no regex allowlist, `os.path.basename`, or `Path.resolve().is_relative_to(...)` check constrains `export_name`.
  - *Trigger:* Caller supplies `export_name="../../etc/cron.d/job"` (or any writable parent path). | *Failure Path:* `open(path, "w")` traverses outside `/var/exports` and creates/overwrites an arbitrary `.csv` file writable by the service user.
  - *Fix:* Validate `export_name` against `^[a-zA-Z0-9_-]{1,64}$`, build path with `Path("/var/exports").resolve() / f"{export_name}.csv"`, and assert `resolved.is_relative_to(BASE_DIR)`. | *Verify:* Calling with `../escape` returns HTTP `400` and writes zero files outside `/var/exports`.
- **`C2` [Missing Tenant Authorization (IDOR)]** — *Location:* `src/api/warehouse_exports.py:10-11` | *Confidence:* `INFERRED` | *Severity:* `critical`
  - *Evidence Quote:* `rows = await fetch_stock_rows(warehouse_id)`
  - *Guard Check:* `get_current_user` authenticates identity only; `fetch_stock_rows` queries purely by `warehouse_id` with no `org_id` predicate and no RLS policy configured.
  - *Trigger:* Authenticated user from Tenant A posts another tenant's `warehouse_id`. | *Failure Path:* Full SKU/quantity inventory of Tenant B is dumped to disk and returned in `count`.
  - *Fix:* Pass `user.org_id` into `fetch_stock_rows(warehouse_id, org_id=user.org_id)` and return `404` when no matching authorized warehouse exists. | *Verify:* Cross-tenant request returns `404` with zero rows exported.

### A — Assumptions & Hidden Risks
- **`A1` [Unbounded Query & Memory Load]** — *Location:* `src/api/warehouse_exports.py:11` | *Confidence:* `INFERRED` | *Severity:* `medium`
  - *Evidence Quote:* `rows = await fetch_stock_rows(warehouse_id)`
  - *Guard Check:* Inspected `fetch_stock_rows`; no `LIMIT`, cursor streaming, or pagination cap exists.
  - *Implicit Assumption:* Every warehouse holds a small number of SKUs fitting in worker RAM. | *Stress Outcome:* Large warehouses spike worker memory/OOM and block the event loop while writing synchronously.
  - *Mitigation:* Stream rows in fixed batches (e.g., 1,000 rows) via cursor or offload large exports to an async job with a hard max-row limit. | *Verify:* Exporting 500k rows keeps worker RSS bounded and finishes without blocking unrelated requests.

### R — Refinements & Hardening
- **`R1` [Explicit HTTP Client Timeout]** — *Location:* `src/api/warehouse_exports.py:16` | *Confidence:* `INFERRED` | *Severity:* `low`
  - *Improvement:* Set explicit connect/read timeout (e.g., `httpx.AsyncClient(timeout=5.0)`) and check `resp.raise_for_status()` so a stalled notifier does not pin worker coroutines past the SDK default. | *Verify:* Simulated slow endpoint aborts within 5s.

Tell me which IDs to apply (e.g., C1, A1, R1) — or reply "apply all" / "apply blockers".
