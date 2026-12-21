# Candidate: RTOS Task Stack Overflow Hook Left Disabled
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Disabling RTOS stack-overflow detection hooks leaves rare logging or TLS call chains silently overwriting neighboring task control blocks. Enable overflow hooks in production and audit high-water marks in QA.
Source Context: Embedded RTOS firmware safety configuration
Evidence: Rare error-logging path corrupts unrelated sensor queues without triggering a fault handler.
