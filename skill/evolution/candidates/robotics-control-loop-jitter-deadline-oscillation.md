# Candidate: Control Loop Jitter Crossing Period Deadlines Triggers Oscillation

Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Monitoring only average CPU load hides sporadic control-loop jitter that misses fixed sample-period deadlines, introducing phase lag and violent actuator oscillation on high-gain joints. Measure worst-case loop latency continuously and trigger a safe torque-limit fallback whenever consecutive deadlines slip.
Source Context: Autonomous mobile manipulator running real-time joint control alongside logging and telemetry tasks
Evidence: Real-time control theory confirms bounded worst-case execution time is required to preserve closed-loop stability margins.
