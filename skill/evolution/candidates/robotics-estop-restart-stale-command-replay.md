# Candidate: Stale queued velocity commands replaying immediately after emergency stop reset

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Clearing a hardware emergency stop without flushing buffered actuator setpoints causes motors to lunge toward pre-fault targets silently on re-enable. Flush all motion queues, require zero-velocity confirmation, and enforce an explicit manual re-arm transition after every fault reset.
Source Context: Autonomous actuator control verification during emergency-stop recovery testing
Evidence: Safety and risk management guidance requires deterministic safe-state transitions and explicit re-authorization before resuming automated motion.
