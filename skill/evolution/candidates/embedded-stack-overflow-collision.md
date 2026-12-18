# Candidate: Embedded Stack Overflow Collision
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Allocating large array buffers on the call stack inside microcontroller functions causes stack-heap collision and memory corruption. Fix: Allocate large buffers statically or in dedicated heap space, and enable static stack usage analysis in compiler flags (-Wstack-usage).
Source Context: writing C firmware for an ARM Cortex-M microcontroller sensor node.
Evidence: The microcontroller crashes with a HardFault exception whenever a function processing a 2KB buffer is called deep within a nested call stack.
