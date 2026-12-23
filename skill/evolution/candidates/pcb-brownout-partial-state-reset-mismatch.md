# Candidate: Slow power rail decay leaving peripherals in latched partial state

Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Relying on an internal microcontroller brownout flag without a shared supervisor reset allows slow rail droop to reset logic while leaving external sensors latched. Add a dedicated voltage supervisor with minimum reset pulse width and rail discharge path.
Source Context: Embedded board power-cycling verification during brownout and fast-restart tests
Evidence: Hardware reliability standards confirm mismatched reset thresholds across mixed rails cause partial initialization and bus lockups.
