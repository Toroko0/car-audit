# Candidate: DC Fast Charge Cable Thermal Derating
Target: playbooks/technology/hardware-and-robotics/_index.md
Rule: Operating high-current DC fast chargers (>350A) without active liquid cooling on the charging cable triggers rapid thermal throttling that drops charging speed. Fix: Implement active liquid-glycol cooling loops inside CCS/NACS charging cables and monitor connector temperature sensors in real time.
Source Context: managing high-power public DC fast charging station infrastructure.
Evidence: EV charging speed drops from 250kW to 50kW after 5 minutes of charging because cable temperature exceeds safety thresholds.
