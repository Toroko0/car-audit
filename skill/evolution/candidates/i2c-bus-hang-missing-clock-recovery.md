# Candidate: I2C Bus Recovery Missing Nine-Clock Reset
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Rebooting an embedded controller mid-transaction leaves slave peripherals pulling SDA low indefinitely so future reads time out. Bit-bang up to nine SCL pulses with a stop condition during driver init recovery.
Source Context: Embedded microcontroller I2C driver resilience
Evidence: Sensor bus stays unresponsive after watchdog resets until battery power is physically pulled.
