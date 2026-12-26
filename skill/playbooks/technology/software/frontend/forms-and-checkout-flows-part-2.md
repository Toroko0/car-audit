---
id: technology/software/frontend/forms-and-checkout-flows-part-2
pillar: technology
subdomain: frontend
tags: [forms, checkout, payments, validation, idempotency]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.vue", "*.svelte"]
---
# Domain Playbook: Forms And Checkout Flows (Part 2)

*Covers: Additional edge cases overflowed from `forms-and-checkout-flows.md`.*

## Map
- Identify modules, entry points, and configuration relevant to forms and checkout flows (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Validating promo codes using strict case equality rejects valid user promo inputs typed in lowercase. Normalize promo code input strings to uppercase and trim whitespace prior to coupon API validation.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Audit complex regular expressions used for client-side email or URL validation to prevent Regular Expression Denial of Service freezes.
- Calculating sales tax on user-entered address strings without normalizing postal codes against official postal validation APIs produces incorrect tax rate quotes. Standardize shipping address postal codes prior to tax engine queries.
- Use locale-aware parsing libraries for number inputs to correctly handle cultures that use commas as decimal separators (e.g., 1.000,50).
- Do not aggressively strip characters or format inputs on every keystroke, as it breaks IME (Input Method Editor) composition for languages like Japanese/Chinese.
- Check the `event.isComposing` flag on keydown handlers to prevent the Enter key from submitting the form while the user is confirming an IME character.
- Be cautious with strict `maxLength` attributes on inputs, as IME users may temporarily exceed the length during the composition phase before committing the final character.
- Set `type="button"` on non-submit controls inside forms; HTML defaults buttons to submit, so an implicit Enter submission can trigger a secondary action.
- Set `noValidate` on forms that replace native validation with a custom error summary; otherwise browser constraint-validation bubbles can block the custom error flow.
- Use `type="text"` with `inputMode="numeric"` for ZIP codes, OTPs, and card numbers; `type="number"` treats them as quantities, can strip leading zeros, and exposes unwanted increment controls.
- Generate a unique idempotency key on the client side when the checkout page mounts, and send it with all payment submission requests to prevent double charges.
- Calculating cart subtotals, discounts, or taxes with IEEE-754 binary floats (`0.1 + 0.2`) introduces rounding drift that mismatches payment-gateway integer-cent totals. Perform all monetary math in integer minor units (cents) or a decimal library.
- If inventory is reserved temporarily when users enter the checkout flow, the reservation may expire while the user is filling out payment details. Frontend systems must handle HTTP 409 Conflict or 410 Gone errors gracefully when submitting payment for a cart that has lost its inventory lock.
- A fast double click on the submit payment button can lead to duplicate network requests, causing idempotency collisions or duplicate charges if keys are not generated per-session on the client.
- When a user changes the shipping method dynamically (e.g., from Standard to Express), the frontend must properly await the backend recalculation before unlocking the payment submission button, ensuring the checkout total matches the authorized amount.
- Allowing repeated form submissions on slow networks without disabling the submit control and sending a client-generated idempotency key creates duplicate orders or charges. Disable the submit button immediately and attach a unique idempotency key per checkout attempt.
- Validating B2B tax exemption certificates often requires a background check. The frontend must appropriately disable payment or warn the user that the final amount is subject to change if the validation is pending.

