# Candidate: Zero-buffer just-in-time ordering colliding with variable customs clearance

Target: playbooks/operations-and-logistics/supply-and-delivery/supplier-and-lead-time-risk.md
Rule: Pairing tight just-in-time replenishment with cross-border shipments subject to random customs holds turns routine inspection delays into full production line stoppages. Maintain a decoupled customs-dwell buffer proportional to historical clearance variance for imported critical parts.
Source Context: Import supply chain review reconciling domestic replenishment cadence with border clearance times
Evidence: Reliability and capacity guidance demonstrates that unbuffered sequential dependencies amplify tail latency into cascading outages.
