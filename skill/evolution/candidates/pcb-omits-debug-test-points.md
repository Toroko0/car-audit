# Candidate: PCB Designs Omit Test Points for Key Power Rails and Serial Buses
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: Route labeled, accessible copper test pads for every power rail, ground reference, reset line, and debug UART or I2C bus before finalizing PCB layout. Omitting test points turns routine board bring-up into fragile wire-soldering on tiny IC pins.
Source Context: Compact sensor PCB revision omitting exposed pads for secondary regulated voltage rails
Evidence: Technicians struggled to probe power-sequencing faults on fine-pitch packages; adding labeled perimeter test points sped up bring-up and automated fixture testing dramatically.
