# Candidate: Quantum Readout Measurement Error
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reading quantum state measurement probabilities without applying calibration matrix error mitigation corrupts final probability distribution outputs. Fix: Construct a quantum measurement calibration matrix via state preparation experiments and invert it to calibrate raw readout counts.
Source Context: measuring qubit output states in a Qiskit quantum computing experiment.
Evidence: The measured ground state probability deviates by 12% from theoretical calculations due to physical measurement readout fidelity limits.
