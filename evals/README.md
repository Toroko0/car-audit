# C.A.R. Audit Eval Fixtures

Golden test subjects used to verify that edits to `skill/` increase true-positive catch rates without inflating false-positive noise.

## Fixtures

- `fixtures/01-flawed-study-plan.md` — Contains planted arithmetic errors, zero active recall until Week 3, zero catch-up buffer, and an unaddressed failing-mock dead end.
- `fixtures/02-clean-sop.md` — An intentionally tight, well-specified 5-step SOP. A healthy audit should avoid manufacturing flaws and output `None identified` for empty categories.
