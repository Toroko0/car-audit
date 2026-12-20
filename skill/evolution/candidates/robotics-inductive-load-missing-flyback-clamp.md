# Candidate: Robotics Actuator Power Rail Lacks Inductive Flyback Clamping
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Switching brushed motors, solenoids, or relays directly from MOSFET stages without flyback diodes or TVS clamping lets turn-off voltage spikes reset nearby microcontrollers or destroy driver stages. Fit appropriately rated flyback protection close to inductive loads.
Source Context: Mobile robot actuator driver board electrical review
Evidence: Emergency solenoid de-energization generates sharp inductive ringing that browns out logic regulators during rapid stop tests.
