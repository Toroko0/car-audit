# Candidate: Resumed Simulation Checkpoints Resetting Generator State

Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: When a long-running stochastic job resumes from a saved checkpoint that stores loop counters but omits the pseudorandom generator internal state, resumed iterations replay earlier random draws and bias variance estimates. Serialize the full generator state vector inside every checkpoint and restore it before continuing.
Source Context: Distributed batch simulation interrupted by scheduled node maintenance or preemption.
Evidence: Scientific numerical computing documentation highlights preserving full PRNG state across restarts to maintain statistical independence.
