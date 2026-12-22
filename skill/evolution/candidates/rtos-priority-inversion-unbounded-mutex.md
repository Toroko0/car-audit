# Candidate: RTOS Priority Inversion Without Inheritance
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Using plain binary semaphores or non-inheriting mutexes to share resources across task priorities allows medium-priority jobs to starve real-time tasks waiting on a low-priority lock holder; enable priority inheritance mutexes and bound critical section duration.
Source Context: Real-time microcontroller firmware scheduler
Evidence: A medium-priority telemetry logger preempted a low-priority bus owner holding a lock needed by the motor loop, triggering repeated watchdog deadlines misses.
