# Candidate: Robotics Safety Topics Require Finite Deadline, Liveliness, and Lifespan QoS
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Override the default infinite `deadline`, `liveliness_lease_duration`, and `lifespan` QoS policies on sensor and control topics so missed updates, hung publishers, or stale queued commands trigger fault handling instead of driving actuators with outdated data.
Source Context: Middleware pub-sub control loop connecting sensors to actuators
Evidence: With infinite default QoS durations, a silently frozen sensor publisher leaves subscribers waiting indefinitely or acting on buffered stale commands after congestion clears.
