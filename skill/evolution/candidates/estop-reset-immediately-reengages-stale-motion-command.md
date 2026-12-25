# Candidate: Emergency Stop Reset Re-Engages Buffered Pre-Fault Motion Command

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Clearing a hardware safety stop without flushing queued velocity or trajectory setpoints causes actuators to lurch violently toward the last commanded target on resume. Require explicit queue purge and operator re-arming before returning controllers to active motion.
Source Context: Industrial and autonomous robotics safety interlock and recovery sequencing
Evidence: Safety engineering frameworks require deliberate zero-state verification and manual re-arm after fault clears
