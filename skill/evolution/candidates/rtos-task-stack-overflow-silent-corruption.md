# Candidate: RTOS Stack Overflow From Undersized Task Allocation
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Sizing RTOS task stacks by guessing without measuring high-water mark usage causes silent memory corruption of neighboring task control blocks when printf formatting or nested interrupts fire. Enable hardware stack-overflow detection hooks and measure worst-case high-water marks under peak load before freezing firmware.
Source Context: embedded microcontroller firmware testing
Evidence: Intermittent hard faults appear only during rare logging paths when task stacks run a few bytes below peak call depth.
