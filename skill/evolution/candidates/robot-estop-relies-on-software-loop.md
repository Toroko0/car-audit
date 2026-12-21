# Candidate: Software-Only Emergency Stop Fails During Controller Freeze
Target: playbooks/technology/hardware-and-robotics/robotics-control-and-safety.md
Rule: Wire every physical emergency stop button through a hardwired safety relay or power-cut circuit independent of the main microcontroller or control loop. Software-polled stops cannot halt actuators when the compute node hangs, crashes, or saturates its bus.
Source Context: Automated benchtop actuator rig where an emergency stop button wired only to a GPIO pin
Evidence: During a control-loop bus lockup, pressing the GPIO-connected stop button produced no response; routing the switch through a dual-channel hardwired safety relay immediately cut actuator drive power under fault conditions.
