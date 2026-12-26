# Analytical Lenses *(Conditional)*

Load during **Step 3 / Step 4** of `modes/audit-pipeline.md` **only** when an observable trigger fires:
1. `>= 2` symptoms cluster in one file/module/step without an identified root cause, OR
2. `0` findings emerge on a complex target (`> 150 LOC` or `>= 4` workflow steps), OR
3. Checking second-order effects of a proposed `C`/`A` fix.

- **Pre-mortem:** Assume failure occurred; identify the 3 likeliest causes and verify guards.
- **Inversion:** What guarantees failure? Check if those exact ingredients exist.
- **Five whys:** Trace symptoms back to the root design decision or missing invariant.
- **Constraint analysis:** Isolate the single binding bottleneck; optimizing non-constraints yields zero gain.
- **Second-order effects:** Predict how actors or downstream steps adapt *after* a fix ships.
- **Counterfactual baseline:** Compare against doing nothing or a drastically simpler design.
- **Chesterton's fence:** Confirm *why* a component exists before proposing removal.
- **Minimum viable version:** Strip to the smallest version meeting the contract; audit the remainder for bloat.
- **Margin of safety:** Measure slack between expected load and failure threshold.
- **Reversibility:** One-way doors require hard guards/backups; two-way doors favor speed.
- **Cost of delay vs. cost of error:** Gate only where error cost exceeds wait cost.
- **Goodhart check:** Test how optimizing the tracked metric undermines the real goal.
- **Bus-factor check:** Identify what fails if the sole knowledgeable owner vanishes.
