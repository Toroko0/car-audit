# Candidate: Robotics Encoder Index Pulse Unhomed Start
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Executing planned arm trajectories immediately after power-up using incremental encoders without running a homing sequence leaves joint offsets drifted after any manual bump while powered off; enforce a mandatory safe-home check before enabling motion.
Source Context: Multi-axis robotic arm startup sequence
Evidence: A powered-off elbow shift caused the first commanded move after reboot to collide with the fixture frame.
