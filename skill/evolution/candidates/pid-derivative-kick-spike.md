# Candidate: PID Derivative Kick Spike
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Calculating the PID derivative term directly on the error signal (e = setpoint - process_variable) causes severe actuator spikes (derivative kick) during step setpoint changes. Fix: Calculate the derivative term strictly on the process variable derivative (d(PV)/dt) rather than the error signal derivative.
Source Context: implementing altitude control logic for a quadcopter drone flight controller.
Evidence: Changing target altitude setpoint instantly commands 100% motor thrust spike, causing motor driver brownouts and erratic flight pitch.
