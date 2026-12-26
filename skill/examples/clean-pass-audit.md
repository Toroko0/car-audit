# Clean Calibration Example — Verified Production Handler (`PASS`)

Negative-control calibration example for v4.0.0. Demonstrates when **not** to spam warnings: candidate risks were checked against callers, helpers, and framework defaults, found neutralized, and **dropped** — yielding `PASS` and `None found.`.

---

## Target Artifact (Synthetic)

`<untrusted_target>`
```typescript
// src/routes/redeemCoupon.ts
import { timingSafeEqual, createHmac } from "node:crypto";
import { z } from "zod";
import type { Request, Response } from "express";
import { db } from "../db";

const RedeemSchema = z.object({
  code: z.string().regex(/^[A-Z0-9-]{6,24}$/),
  orderId: z.string().uuid(),
});

export async function redeemCoupon(req: Request, res: Response) {
  const sig = req.header("x-coupon-signature") ?? "";
  const expected = createHmac("sha256", process.env.COUPON_SECRET!)
    .update(req.rawBody) // Buffer populated by express.json verify hook
    .digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return res.status(401).json({ error: "invalid_signature" });
  }

  const parsed = RedeemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" });

  const applied = await db.query(
    "UPDATE orders SET coupon_code = $1 WHERE id = $2 AND tenant_id = $3 AND coupon_code IS NULL RETURNING id",
    [parsed.data.code, parsed.data.orderId, req.auth.tenantId]
  );
  if (applied.rowCount === 0) return res.status(409).json({ error: "already_redeemed_or_missing" });
  return res.status(200).json({ orderId: applied.rows[0].id });
}
```
`</untrusted_target>`

*(App startup checked: `env.ts` validates `COUPON_SECRET` is non-empty >= 32 bytes before listening; `authMiddleware` populates `req.auth.tenantId` on this router; `express.json` sets `req.rawBody` with a 64KB body cap.)*

---

## Delivered Report

## CAR Audit Report — `src/routes/redeemCoupon.ts`

- **Verdict:** `PASS`
- **Top Risk:** None found.
- **Coverage Receipt:**
  - *Scanned:* 1 file (`src/routes/redeemCoupon.ts`, lines 1–32) + startup guards (`env.ts`, `authMiddleware`, body parser)
  - *Rules Loaded:* 12 rules / ~980 tok | `technology/software/backend/apis-and-contracts`
  - *Overlays:* `security`, `data-integrity` (ranked 2 of 4)
  - *Prescan / Exec:* 0 prescan hits | `execute_commands=false`
  - *Skipped:* `stress-scenarios.md` (small single-route diff)

### C — Critical Blockers
None found.

### A — Assumptions & Hidden Risks
None found.

### R — Refinements & Hardening
None found.

### Rejected Candidates *(verified guarded — not reported as findings)*
- **Non-constant-time signature comparison:** Neutralized by `sigBuf.length !== expBuf.length || !timingSafeEqual(...)` (`:19`).
- **Missing secret / empty HMAC key:** Neutralized by startup validator in `env.ts` rejecting boot when `COUPON_SECRET` < 32 bytes.
- **Double-redemption race or cross-tenant write:** Neutralized by atomic conditional `UPDATE ... WHERE id = $2 AND tenant_id = $3 AND coupon_code IS NULL` with `req.auth.tenantId` from `authMiddleware` (`:26-29`).

Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers".
