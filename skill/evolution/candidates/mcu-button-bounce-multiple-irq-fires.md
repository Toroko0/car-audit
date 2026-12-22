# Candidate: Unfiltered Mechanical Button Bounce Fires Multiple Interrupt Triggers
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Reading tactile push-button edges directly inside raw pin interrupts counts rapid mechanical contact chatter as dozens of separate clicks per press. Apply hardware RC debouncing or software dead-time filtering of ten to fifty milliseconds before queuing input events.
Source Context: embedded hardware user-input firmware
Evidence: Raw GPIO edge interrupts on tactile switches generated multiple burst events per single physical press prior to debouncing.
