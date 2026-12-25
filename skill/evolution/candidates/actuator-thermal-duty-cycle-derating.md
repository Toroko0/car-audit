# Candidate: Sustained Stall Torque Overheats Servo Windings Past Duty Limit

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Commanding robotic actuators near peak holding torque beyond their rated intermittent duty cycle drives coil temperatures past insulation limits and triggers silent demagnetization. Enforce software current derating windows and thermal cutoffs based on continuous torque ratings.
Source Context: Autonomous robotic arm joint controller calibration and thermal safety limits
Evidence: Peak servo torque ratings typically permit only brief bursts under several seconds before coil thermal rise exceeds rated continuous limits.
