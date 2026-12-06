# Analytical Lenses

Load during **Step 4 (Synthesis)** only when a finding feels shallow, symptoms are not clustering cleanly into a root cause, or a seemingly solid subject needs deeper structural probing.

- **Pre-mortem:** Assume it failed; identify the 3 likeliest causes and test whether the subject guards against them.
- **Inversion:** What would guarantee failure? Check if those ingredients exist today.
- **Five whys:** Trace symptoms back to the underlying design decision or missing definition.
- **Constraint analysis:** Locate the single binding bottleneck; optimizing non-constraints yields zero system gain.
- **Second-order effects:** Predict how actors or downstream steps adapt *after* a fix is applied.
- **Counterfactual baseline:** Compare against doing nothing or a drastically simpler version.
- **Chesterton's fence:** Understand *why* an element exists before proposing removal.
- **Minimum viable version:** Strip to the smallest version that achieves the core goal; examine the remainder for bloat.
- **Margin of safety:** Measure slack between expected load and failure threshold (zero slack guarantees failure under variance).
- **Reversibility:** One-way doors deserve explicit guards (confirmations, checkpoints, backups); two-way doors need speed.
- **Cost of delay vs. cost of error:** Put checkpoints where errors are costlier than waiting, not everywhere.
- **Goodhart check:** Test how optimizing the stated metric could sabotage the true objective.
- **Bus-factor check:** Test what fails if the sole knowledgeable person disappears.
