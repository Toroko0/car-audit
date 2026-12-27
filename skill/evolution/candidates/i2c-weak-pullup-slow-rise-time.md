# Candidate: Weak I2C Pull-Up Resistors Causing Slow Rise Times
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When long I2C harnesses use oversized pull-up resistors, bus capacitance stretches rising edges past protocol timing limits; measure rise time on a scope and tune pull-up values for actual trace and cable capacitance.
Source Context: Sensor expansion board showing sporadic bus timeouts once cable length increased
Evidence: Lowering pull-ups from 10k to 2.2k restored clean square waves and stopped dropped sensor frames.
