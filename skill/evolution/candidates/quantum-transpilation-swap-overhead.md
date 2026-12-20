# Candidate: Quantum Transpilation SWAP Overhead
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Transpiling quantum circuits to target quantum processing units (QPUs) without optimizing qubit layout mapping introduces excessive SWAP gates that degrade circuit fidelity. Fix: Use layout optimization passes (like SABRE transpiler) to map high-interaction virtual qubits to adjacent physical QPU nodes.
Source Context: compiling a 20-qubit Variational Quantum Eigensolver (VQE) circuit for execution.
Evidence: Circuit depth quadruples during compilation because unoptimized virtual qubit mapping required inserting 150 extra SWAP gates to satisfy physical coupling constraints.
