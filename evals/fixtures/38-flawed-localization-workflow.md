---
expected_pillar: knowledge-and-communication
expected_leaf: knowledge-and-communication/writing-and-comms/localization-and-translation-workflows.md
expected_file: locales/ar-checkout-i18n-review.md
expected_blocker: true
expected_categories: [concatenated-sentence-fragments, placeholder-token-drift, rtl-bidi-corruption, silent-english-fallback]
---
# Draft: Checkout Localization & Translation Rollout Plan

## Source Strings & Imports
- Build the confirmation banner by concatenating `"Removed " + count + " " + itemWord` across three translation keys with binary singular/plural logic only.
- Import translated `.po` and `.xliff` files directly from the vendor without automated checks confirming `{user_name}` and HTML tags match source strings.

## Layout & Fallback QA
- Skip pseudo-localization expansion and RTL mirroring checks on fixed-width checkout buttons before launching Arabic and German locales.
- Let missing legal consent translations fall back silently to English without alerting telemetry or blocking release.
