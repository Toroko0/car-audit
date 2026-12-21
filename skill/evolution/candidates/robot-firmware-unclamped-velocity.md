# Candidate: Robotics Firmware Allows Unbounded Actuator Velocity Commands
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Clamp commanded joint velocity, acceleration, and torque limits inside low-level motor firmware independent of higher-level planning software. Bugs or NaN values in path planners can otherwise slam actuators into mechanical hard stops.
Source Context: Research actuator rig forwarding raw float velocity commands straight to motor controllers
Evidence: A planner edge case emitted an extreme command spike; enforcing hardware-side rate and torque clamps kept mechanical joints safe.
