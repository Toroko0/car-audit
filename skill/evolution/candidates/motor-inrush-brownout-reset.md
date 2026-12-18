# Candidate: Motor Inrush Brownout Reset
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Activating a high-draw DC motor or relay without adequate decoupling capacitors drops the system voltage below the MCU's minimum operating threshold, causing a brownout reset (BOR). Fix: Isolate the motor power supply from the logic supply using an optoisolator, or add massive bulk capacitance near the motor driver.
Source Context: triggering a 12V solenoid valve from the same rail powering a 3.3V logic board.
Evidence: The microcontroller restarts abruptly exactly at the moment the digitalWrite(HIGH) command activates the solenoid.
