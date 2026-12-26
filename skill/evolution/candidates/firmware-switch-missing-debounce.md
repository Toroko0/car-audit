# Candidate: Mechanical Switch Read Without Debounce Window
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When reading physical pushbuttons directly inside edge interrupts, contact chatter generates bursts of false triggers; apply a 15 to 30ms software debounce timer or hardware RC filter before registering a press.
Source Context: Embedded control panel advancing multiple menu items from a single tactile button click
Evidence: Adding a 20ms timer-gated debounce check eliminated phantom double-trigger events.
