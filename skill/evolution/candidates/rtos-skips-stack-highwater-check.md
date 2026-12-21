# Candidate: Embedded RTOS Tasks Allocate Fixed Stacks Without High-Water Checks
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Enable RTOS stack-overflow detection hooks and log stack high-water marks during stress tests across every real-time task. Silent stack overflows corrupt adjacent task memory and trigger elusive intermittent crashes.
Source Context: Microcontroller firmware running TLS handshakes inside an undersized 2 KB task stack
Evidence: Enabling high-water mark diagnostics caught near-overflow usage during worst-case paths before field release.
