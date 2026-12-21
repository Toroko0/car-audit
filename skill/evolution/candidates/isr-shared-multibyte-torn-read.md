# Candidate: Embedded Firmware Shares Global Structs Between ISR and Main Loop
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Guard multi-byte variables shared between interrupt service routines and main-loop code with volatile qualifiers plus atomic snapshots or critical sections. Unprotected reads can observe torn half-updated values mid-interrupt.
Source Context: Microcontroller firmware reading a 32-bit timer counter updated inside a hardware interrupt
Evidence: Rare control glitches occurred when the timer rolled over between reading upper and lower bytes; wrapping reads in a brief interrupt-masked snapshot eliminated torn values.
