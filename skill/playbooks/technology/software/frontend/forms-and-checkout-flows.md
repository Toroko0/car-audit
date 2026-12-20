---
id: technology/software/frontend/forms-and-checkout-flows
pillar: technology
subdomain: software
tags: [forms, checkout, payments, validation, idempotency]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.vue", "*.svelte"]
---
# Domain Playbook: Forms & Checkout Flows

*Covers: Multi-step forms, client/server validation, cart & pricing synchronization, payment intents, 3DS redirects, and double-submit protection.*

## Map
- **Validation layers**: Client UX feedback (inline, accessible) + authoritative server validation + payment-provider tokenization (zero raw PANs touching app servers).
- **State & draft lifecycle**: Field input -> local/URL draft persistence -> server quote/tax calculation -> idempotent checkout session -> payment authorization -> webhook-confirmed order.
- **Price & inventory authority**: Server-computed line totals, discounts, shipping, and taxes (never trust client-submitted `total_cents`).
- **Redirect & async return path**: External 3D Secure / PayPal / Apple Pay redirect -> return URL -> poll/subscribe to webhook-settled order status.
- **Submission lock**: Disable button + track in-flight state + attach unique `idempotency_key` per checkout attempt.

## Simulate
- **Double-click & network-retry trace**: Double-click "Pay Now" within `100ms`, then simulate a `504` timeout followed by user clicking "Pay Now" again; verify UI disables on first click AND backend reuses the exact `idempotency_key` / PaymentIntent so customer is charged at most once.
- **Tampered client payload check**: Intercept checkout `POST` and modify `unit_price: 1`, `discount_code: "ADMIN100"`, or `quantity: -2`; verify server ignores client prices, validates `quantity >= 1` integer, and recalculates total exclusively from DB catalog.
- **3DS redirect & browser-close trace**: User completes 3D Secure challenge in a popup/redirect and closes the browser tab *before* the return URL loads; verify Stripe/PSP webhook settles the order and inventory cleanly without relying on client redirect callback.
- **Price/stock drift between cart and pay**: Item goes out of stock or price rises while user spends 20 minutes on the shipping step; verify checkout re-quotes before capture and displays an explicit delta confirmation rather than silently charging the higher price.
- **Dirty-form & autofill check**: Test browser autofill (`autocomplete="shipping postal-code"`, `cc-exp`), Enter-key submit, and accidental tab close with unsaved multi-step progress.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Trusting client-submitted totals/discounts | Caller edits JSON payload in DevTools | Arbitrary `$0.01` purchases or negative-quantity refunds |
| Redirect-only order confirmation | User closes tab during 3DS / bank redirect | Customer card charged, order never created in database |
| Missing submit lock + idempotency key | User double-taps on slow mobile network | Two charges and two duplicate shipments |
| Overly strict regex rejecting valid inputs | Apostrophes (`O'Connor`), `+` emails, EU postcodes | Legitimate paying customers blocked at checkout |
| Clearing entire form on server `422` error | Backend rejects one field (e.g., coupon expired) | User loses 15 typed address fields and abandons cart |
| Non-PCI-compliant raw card fields | App JS reads or logs PAN/CVV directly | Severe PCI-DSS scope violation and breach liability |
| Rounding mismatch between UI and PSP | UI rounds per-line; payment gateway rounds subtotal | `$0.01` mismatch triggers payment authorization rejection |

## Edge Cases
- **Multi-currency & zero-decimal currencies**: Treating JPY (`¥1000`) like USD (`$10.00` = `1000` cents) multiplies Japanese Yen charges by 100x; use currency-specific minor-unit exponent tables (`JPY: 0`, `USD: 2`, `KWD: 3`).
- **Coupon stacking & partial refund math**: Refusing/refunding 1 of 3 items bought with a `$20 off $100` cart coupon must prorate discount across line items instead of refunding full sticker price.
- **Browser Back after payment success**: Pressing Back returns to the checkout form; guard against re-submitting a completed `cart_id` / `checkout_session_id`.
- **International addresses & phone formats**: Mandatory `State` dropdown or 5-digit `ZIP` regex blocks UK, Canadian, and Japanese buyers; adapt fields dynamically by `country`.
- **Paste-blocking on email/confirm fields**: Disabling paste breaks password managers and accessibility users, increasing typo rates.

## Personas
- **Impatient Double-Tapper**: Taps "Place Order" 3 times on a lagging subway connection.
- **DevTools Price Tamperer**: Edits `total: 100` and applies `quantity: -5` in the checkout request body.
- **Tab-Closing 3DS Buyer**: Completes bank 2FA on mobile and closes Safari before the redirect finishes.
- **International Customer**: Uses `name+tag@example.com`, apostrophe surname `D'Angelo`, alphanumeric postcode `SW1A 1AA`, and JPY currency.

## Line-Level & Implementation Checks
- **Submit lock & idempotency key**: Verify form submit handlers set `isSubmitting` synchronously (ref or state before `await`), disable the submit button, and send a stable `idempotency_key` generated per checkout attempt.
- **Zero client-trusted price/discount**: Check checkout payload builders and API routes never send or trust `total`, `unitPrice`, or `discountAmount` from client state; compute totals server-side from catalog IDs + integer `quantity >= 1`.
- **Minor-unit currency exponents**: Verify currency formatters and PSP amount converters use an explicit exponent map (`JPY: 0`, `USD: 2`, `KWD: 3`) rather than hardcoding `* 100`.
- **Form state preservation on `422`**: Confirm validation error handlers map field errors back to inputs without resetting user-entered values or disabling paste (`onPaste={(e) => e.preventDefault()}`).

## Verification Commands
- `npx tsc --noEmit` — verifies checkout form schemas, currency minor-unit types, and API payload contracts.
- `npm test` / `npx playwright test tests/checkout/` — tests double-submit lock, price-tamper rejection, and 3DS webhook settlement.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Play Billing `PENDING` state ignored**: Handling only `PURCHASED` and `UNSPECIFIED_STATE` in `BillingClient` either grants unpaid items or drops delayed cash/bank purchases; persist `PENDING` state and grant entitlements only on verified async `PURCHASED` webhooks.
- **Address Validation Normalization Bypass**: Attackers may inject malicious characters or bypass shipping constraints by appending trailing spaces or zero-width joiners to address fields, bypassing frontend validators before normalization on the backend. Always normalize input before applying client-side validation logic.
- **Browser Autofill Field Desync in Multi-step Wizard**: Browser autofill mechanisms may populate visually hidden or off-DOM fields in multi-step forms. Synchronize DOM values back into the frontend framework's state before final submission to avoid silent data corruption.
- **Floating-Point Cart Math Causes Cent Rounding Drift**: Computing cart totals and tax in floating-point dollars (`0.1 + 0.2`) displays precision artifacts and mismatches backend totals; perform all UI currency arithmetic in integer minor units (cents).
- **Checkout Form Double-Submission Lock**: Immediately disable checkout submission buttons and display loading indicators upon click to prevent rapid double-clicks from generating duplicate payment intent charges.
- **Avoid Universal Requirements for Local Address Fields**: Do not require Address Line 2 or State/Province for every checkout address; make fields optional or adapt requirements by country because valid address formats differ internationally.
- **Normalize Card Expiry Input Before Validation**: Normalize card-expiry input before validation to accept common forms such as a single-digit month or a pasted four-digit year with spaces; rejecting these formats creates avoidable checkout friction.
- **OTP Input Missing autocomplete="one-time-code"**: Omitting `autoComplete="one-time-code"` on SMS or email verification code inputs prevents iOS and Android browsers from auto-suggesting incoming OTPs; add `autoComplete="one-time-code"` and `inputMode="numeric"`.
- **Client-Side Only Validation Bypass**: Never rely exclusively on client-side JavaScript validation for checkout and form submissions; always enforce identical backend validation rules to prevent malformed data insertion.
- **Checkout Coupon Code Race Condition Discount Override**: Applying multiple coupon codes simultaneously via concurrent requests might lead to race conditions where the system applies exclusive discounts together. Validate cart state atomically.
- **Credit Card Expiration Year Format Parsing Failure**: Entering a two-digit year where a four-digit year is expected (or vice versa) can cause client-side validation to mistakenly mark a valid card as expired, or cause backend processing errors. Force strict numeric masking and year bounds (e.g. 2 digits mapped to current century or explicit 4 digits).
- **Credit Card Missing Autocomplete Attributes**: Explicitly assign standard `autocomplete` attributes (`cc-name`, `cc-number`, `cc-exp`, `cc-csc`) to payment form inputs to support secure browser password manager autofill.
- Grouping related radio buttons or checkboxes only with a `<div>` and `<p>` heading leaves screen-reader users without the group question when focusing individual options; wrap groups in `<fieldset>` and `<legend>`.
- Browsers auto-filling saved form inputs inject user-agent background styles that override custom design system theme colors. Override autofill styling using box-shadow inset or transition delay CSS rules.
- Reserve space for inline validation messages or validate after submit when blur-triggered errors could move the submit target; an error inserted between pointer down and click can make the click miss.
- Submitting web payment forms without immediate client-side submit button disabling allows rapid double-click submissions. Disable submit button on initial click and generate idempotent submission tokens.
- A silently disabled submit button leaves users guessing which field is invalid; either keep submission available and show focused inline errors, or explain the disabled state and how to resolve it.
- Use the appropriate `autocomplete` token for identity, address, and payment fields; missing semantic tokens prevents browsers and password managers from reliably filling known values.
- Omitting section tokens on checkout forms containing dual address groups causes browser autofill to overwrite billing with shipping data -> Scope address groups using autocomplete section-billing and section-shipping.
- Validate inputs on the "blur" event initially, and only validate on "change" after the first error is shown, to avoid yelling at users while they type.
- Submitting checkout forms without disabling submit button on initial click triggers duplicate payment requests -> Set pending state and disable button immediately on form submit handler.
- Implement the `beforeunload` event and a React Router block to warn users before they navigate away from a form with dirty, unsaved state.
- Catching form submission network errors without re enabling inputs locks form in permanent submitting state -> Reset submission state in finally block to allow user retry on network failure.
- Ensure HTML5 `<input pattern="...">` attributes are paired with clear `title` attributes, otherwise the browser will show a generic, unhelpful error message.
- Ensure secondary `<button>` elements inside a form have `type="button"` to prevent the browser from treating them as implicit submit buttons on Enter key press.
- Re formatting formatted input values on change without preserving selection range causes cursor to jump to end -> Calculate selection range offset before updating value and call setSelectionRange.
- Reserve absolute positioning or fixed min-height spaces for validation error messages to prevent layout shifting when errors appear.
- Use standard `autocomplete` attributes and avoid complex shadow DOM or obfuscated input fields to ensure compatibility with password managers and autofill.
- Display all password complexity rules upfront and visually check them off dynamically, rather than relying on ambiguous backend error responses.
- Avoid heavily nested quantifiers (e.g., `(a+)+$`) in client-side form validation Regex to prevent ReDoS (Regular Expression Denial of Service) browser lockups.
- Do not use regex lookbehinds (e.g., `(?<=a)b`) for critical client-side validation without a polyfill, as older browsers (like Safari 16) will throw a SyntaxError.
- Relying solely on client redirect return URLs to finalize 3D Secure payment authorizations leaves orders in pending states if users close the tab. Use asynchronous payment provider webhooks to confirm 3DS orders server-side.
- Validating Apple Pay merchant session URLs on backend servers without matching the exact origin domain registered in Apple Developer Console triggers silent payment sheet setup failures. Verify server merchant validation requests use the exact registered origin hostname.
- Link input fields to their respective error message containers using the aria-errormessage and aria-invalid attributes.
- Displaying inline form validation error messages visually without setting aria-invalid true and aria-describedby hides error context from screen reader users. Update aria-invalid attributes dynamically and link error text.
- Add explicit autocomplete attributes to inputs to support password managers and improve conversion.
- Omitting standard HTML autocomplete attributes on checkout shipping and payment inputs prevents browser autofill and increases form abandonment rates. Add explicit autocomplete tokens to form inputs.
- Style :-webkit-autofill pseudo-classes to ensure text contrast and background colors match the design system.
- Rapidly clicking checkout submit buttons before in-flight network requests resolve sends duplicate payment authorization requests to gateways. Disable submit buttons on click and bind a persistent idempotency key.
- Treat client-side form validation purely as a UX enhancement; always enforce strict data validation on the server boundary.
- Trusting client-submitted cart prices or discount amounts in checkout request payloads allows attackers to manipulate purchase totals. Calculate order totals exclusively on the backend from database product catalogs.
- Submitting invalid credit card numbers to payment gateways without client-side Luhn algorithm validation wastes API network calls and delays error feedback. Validate card numbers against the Luhn checksum before submitting.
- Logging form submission objects or analytics events on checkout payment forms leaks raw credit card Primary Account Numbers to browser console and telemetry logs. Exclude payment card fields from form logging objects.
- Storing or formatting currency values using floating-point numbers introduces fractional penny discrepancies in checkout subtotals. Store currency values exclusively as integer minor units like cents.
- Allowing users to navigate away from partially completed multi-step forms without confirmation prompts loses un-saved input data. Implement beforeunload listeners and dirty form state trackers to warn users before page exit.
- Keep submit buttons enabled but show inline validation errors on click to improve accessibility and user understanding.
- Listen to compositionstart and compositionend events to prevent premature form submission or search triggering during IME input.
- Capturing payment using initial cart prices without re-validating item stock and price changes prior to checkout finalization charges stale amounts. Re-quote cart items and verify inventory availability immediately before payment capture.
- Displaying currency amounts using hardcoded symbol characters without explicit ISO 4217 code formatting confuses international buyers. Format checkout prices using explicit ISO currency codes.
- Accepting negative or zero quantity inputs in shopping cart update forms allows malicious clients to manipulate cart subtotals into negative balances. Enforce strict quantity >= 1 integer boundary validation.

