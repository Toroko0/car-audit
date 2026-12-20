# Candidate: High-Speed Trace Signal Reflection
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Routing high-frequency digital clock signals over long PCB traces without impedance matching or termination resistors causes signal reflection and false clock triggers. Fix: Match trace impedance to 50 ohms and place series termination resistors close to the driver pin.
Source Context: layout of a high-speed SPI bus trace connecting a microcontroller to external RAM.
Evidence: The memory bus registers double-clocking artifacts, causing random data corruption during high-speed reads.
