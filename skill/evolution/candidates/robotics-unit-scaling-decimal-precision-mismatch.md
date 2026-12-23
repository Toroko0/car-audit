# Candidate: Robotics Torque Limit Conversion Drift Across Regional Measurement Units

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Converting actuator safety envelopes between metric and imperial specs with unrounded binary floats can push commanded torque past hardware limits on alternate deployments. Keep internal control loops strictly in SI units and validate converted limit tables at startup.
Source Context: industrial manipulator firmware deployment across international factory cell environments
Evidence: Consistent with IEEE 754 binary floating-point representation behavior documented for numerical control calculations
