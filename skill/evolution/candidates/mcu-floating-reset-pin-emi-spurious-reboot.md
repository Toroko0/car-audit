# Candidate: Floating MCU Reset Pin Triggers Random Field Brownout Resets
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving an active-low hardware reset or interrupt input pin floating without an external pull-up or pull-down resistor lets EMI and humidity induce spurious resets in field deployments. Fit explicit pull resistors and verify clean edge behavior with an oscilloscope.
Source Context: Embedded microcontroller board bring-up and field reliability audit
Evidence: Prototype units behave reliably on a lab bench yet reboot erratically when installed near switching motors or high-voltage relays.
