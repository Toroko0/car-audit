# Candidate: Robotics Motion Planners Ignore Self-Collision Sweeps Near Limits
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Validate every commanded trajectory against updated 3D self-collision geometry including attached end-effectors and cable harnesses. Tool-flange swaps expand swept volumes past bare-arm simulation bounds.
Source Context: Articulated robot arm fitted with a wider gripper colliding with its own mounting mast
Evidence: Updating URDF collision meshes to match real tool envelopes caught interference cleanly in simulation first.
