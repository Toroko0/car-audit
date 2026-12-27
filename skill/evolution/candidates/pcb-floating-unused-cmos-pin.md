# Candidate: Unconnected CMOS Input Pins Left Floating
Target: playbooks/technology/hardware-and-robotics/pcb-power-and-thermal.md
Rule: When unused CMOS or interrupt pins float unattached, ambient noise toggles input buffers erratically and inflates sleep current; enable internal pull-ups or tie unused inputs cleanly to a defined rail.
Source Context: Low-power sensor node showing unexpected wake-ups and elevated sleep current on bench tests
Evidence: Configuring internal pull-downs on spare GPIOs dropped sleep draw back to datasheet levels.
