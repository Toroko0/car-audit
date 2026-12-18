# Candidate: Volatile Register Cache Omission
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Accessing memory-mapped hardware peripheral registers without declaring pointers as olatile allows compiler optimizations to cache stale register values in CPU registers. Fix: Always annotate hardware memory-mapped register pointers and shared ISR flags with the olatile keyword.
Source Context: polling a hardware UART status register in an embedded C driver loop.
Evidence: The firmware enters an infinite loop waiting for a serial byte because the compiler optimized away repeated memory reads of the status register.
