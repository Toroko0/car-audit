# Candidate: Railway Axle Counter Manual Reset Race

Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Axle counter clearing protocols must require physical interlocking sweep confirmation before supervisor reset logic executes.
Source Context: Railway interlocking system managing wheel-counting track section boundaries.
Evidence: Manual axle counter reset executed while maintenance shunting vehicle crossed section boundary created phantom clear signal into occupied block.
