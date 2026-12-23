# Candidate: Euler Angle Wrap-Around Causing Sudden Actuator Torque Spikes

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Computing rotational tracking error by subtracting raw wrapped angles across the negative-180 to positive-180 degree boundary injects a full-circle error spike that slams robotic actuators at maximum torque. Always compute shortest-path angular differences using unit quaternions or modular angle normalization before feeding the controller.
Source Context: Autonomous mobile robot orientation control and feedback loop firmware
Evidence: Control systems engineering guidance highlights avoiding angular wrap discontinuities at +/- 180 degree boundaries to maintain stable actuator commands.
