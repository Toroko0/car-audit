# Candidate: Embedded Firmware Floating Input Pin Leakage
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving unused microcontroller GPIO pins floating as high-impedance inputs causes erratic interrupt storms and excess sleep-mode current draw; configure unused pins with internal pull-downs or analog-input mode during boot initialization.
Source Context: Low-power battery microcontroller firmware review
Evidence: Sleep current dropped significantly on battery nodes once unrouted header pins switched from floating inputs to analog disable mode.
