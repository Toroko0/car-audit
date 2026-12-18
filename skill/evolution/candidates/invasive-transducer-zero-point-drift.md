# Candidate: Invasive Transducer Zero Point Drift
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reading invasive arterial blood pressure (IBP) transducer signals without enforcing periodic hydrostatic zero-point re-calibration introduces measurement drift. Fix: Implement automated zero-point calibration prompts in clinical software prior to recording diagnostic blood pressure baselines.
Source Context: processing sensor signals from invasive blood pressure catheters in ICU software.
Evidence: Arterial blood pressure readings drift by +15mmHg over 8 hours because the physical transducer height shifted relative to the patient's phlebostatic axis.
