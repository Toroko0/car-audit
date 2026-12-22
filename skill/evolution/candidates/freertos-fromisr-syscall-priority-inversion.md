# Candidate: FreeRTOS FromISR Priority Threshold on ARM Cortex-M
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Ensure every Cortex-M interrupt calling a `FromISR` API has a hardware priority numerically greater than or equal to `configMAX_SYSCALL_INTERRUPT_PRIORITY`, and never set that macro to `0`; higher-urgency interrupts bypass `BASEPRI` masking and can corrupt kernel state.
Source Context: Real-time firmware ISR posting events to an RTOS queue
Evidence: Keeping `configASSERT()` enabled catches ISRs assigned numerically lower priorities than `configMAX_SYSCALL_INTERRUPT_PRIORITY` before silent scheduler corruption occurs.
