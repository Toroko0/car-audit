# Candidate: Cherry-Picking Baseline Benchmarks Overstates Real System Gains
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Comparing a newly tuned system against an untuned out-of-the-box baseline running mismatched hardware or compiler flags attributes configuration effort to architecture superiority. Tune every competing baseline fairly on identical hardware, publish exact run commands, and report variance across repeated trials.
Source Context: comparative performance benchmarking methodology
Evidence: Re-running a published comparison with matched default thread pools erased most of the claimed speedup advantage.
