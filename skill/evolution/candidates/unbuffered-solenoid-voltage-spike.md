# Candidate: Unbuffered Solenoid Voltage Spike
Target: playbooks/physical-world/home-and-maintenance/home-renovation-and-contractor-plans.md
Rule: Wiring inductive door strike solenoids to access control relays without a parallel flyback diode causes high-voltage inductive kickback spikes that fry controller electronics. Fix: Install a reverse-biased flyback diode across the DC door strike solenoid terminals to absorb voltage spikes during relay opening.
Source Context: wiring an RFID access control relay board to an electric door strike.
Evidence: The main access control board unexpectedly resets or burns out its output relay contacts every time the door strike lock de-energizes.
