# Candidate: PID Controller Integral Windup on Actuator Saturation
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Accumulating PID integral error while an actuator is saturated against a mechanical limit or torque ceiling causes severe overshoot once the target reverses. Clamp the integral term and enable conditional integration anti-windup.
Source Context: Robotic actuator closed-loop control
Evidence: Robot arms violently overshoot setpoints after hitting temporary physical obstructions without anti-windup
