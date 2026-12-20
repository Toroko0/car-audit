# Candidate: Physics Projectile Tunneling
Target: playbooks/technology/games-and-interactive/_index.md
Rule: Simulating high-velocity projectiles using standard discrete collision detection causes them to pass through thin geometry entirely between two physics frames. Fix: Enable Continuous Collision Detection (CCD) or use raycasting from the previous frame's position for fast-moving objects.
Source Context: implementing a sniper rifle bullet mechanic in a 3D first-person shooter.
Evidence: The bullet completely ignores a thin glass window, passing right through without triggering a shatter event.
