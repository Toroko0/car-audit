# Candidate: Robotics Odometry Drift From Uncalibrated Wheel Encoders
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Integrating raw wheel-encoder ticks alone to track mobile robot pose accumulates unbounded heading drift whenever tires slip, wear, or carry shifting payloads. Fuse wheel odometry with an IMU and periodic absolute localization updates such as lidar or fiducial markers.
Source Context: autonomous mobile robot localization
Evidence: Pure dead-reckoning paths diverge steadily from actual floor coordinates across long turns and slick surfaces.
