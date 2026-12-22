# Candidate: Floating Unused Microcontroller Input Pins Cause Phantom Wakeups
Target: playbooks/technology/hardware-and-robotics/embedded-firmware-and-rtos.md
Rule: Leaving unpopulated GPIO inputs floating without internal pull-up or pull-down resistors lets ambient electromagnetic noise oscillate voltage across logic thresholds, spiking sleep current and triggering spurious interrupts. Configure every unused pin as pulled input or driven low output during initialization.
Source Context: low-power embedded firmware design
Evidence: Enabling internal pull-downs on unconnected headers eliminated erratic deep-sleep current spikes on battery-powered boards.
