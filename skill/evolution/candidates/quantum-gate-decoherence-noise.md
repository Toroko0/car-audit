# Candidate: Quantum Gate Decoherence Noise
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Executing deep quantum circuits with high gate counts without dynamical decoupling or error mitigation algorithms exceeds qubit T1/T2 coherence times, destroying quantum state information. Fix: Apply zero-noise extrapolation (ZNE) and dynamical decoupling pulse sequences to suppress environmental decoherence.
Source Context: executing quantum algorithms on noisy intermediate-scale quantum (NISQ) hardware.
Evidence: Quantum circuit execution results return pure uniform random noise because circuit execution depth exceeded the physical qubit T2 coherence time limit.
