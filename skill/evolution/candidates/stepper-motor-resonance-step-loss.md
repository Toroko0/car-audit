# Candidate: Stepper Motor Resonance Step Loss
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Driving stepper motors at their mid-band natural resonance frequencies without microstepping or dampeners causes violent rotor oscillations and step loss. Fix: Enable 1/16th or higher microstepping in motor drivers and install mechanical dampers or smooth acceleration curves.
Source Context: programming a CNC gantry positioning system using NEMA 17 stepper motors.
Evidence: The CNC gantry skips 5mm of positioning travel whenever the stepper motor accelerates through 150 RPM, ruining precision cuts.
