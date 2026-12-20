# Candidate: Embedded ISR Calling Blocking Heap Allocation
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: When an interrupt service routine invokes dynamic heap allocation or blocking mutexes, priority inversion and heap corruption crash the RTOS deterministically; keep ISRs minimal and defer work to pre-allocated static queues.
Source Context: Embedded firmware safety review
Evidence: Calling malloc inside a UART interrupt triggered intermittent hard faults under burst traffic.
