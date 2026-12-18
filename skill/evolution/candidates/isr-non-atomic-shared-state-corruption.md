# Candidate: ISR Non Atomic Shared State Corruption
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Mutating multi-byte global variables inside an Interrupt Service Routine (ISR) while main thread code reads them without atomic guards causes data corruption. Fix: Enforce atomic operations (std::atomic) or enter a critical section by temporarily disabling interrupts (__disable_irq()) during multi-byte reads.
Source Context: reading a 64-bit microsecond system tick counter updated inside a timer ISR.
Evidence: System time periodically jumps by 4.2 billion microseconds due to reading a half-updated 64-bit integer during an ISR interrupt.
