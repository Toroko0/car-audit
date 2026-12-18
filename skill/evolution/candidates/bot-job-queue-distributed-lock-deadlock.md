# Candidate: Bot Automated Job Queue Distributed Lock Starvation

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Distributed locks guarding background bot automation tasks must enforce mandatory lease expiration timeouts and heartbeat renewers. Unhandled worker node crashes during execution leave permanent lock keys in distributed memory stores, starving all subsequent scheduled bot iterations.
Source Context: Background job scheduler and distributed bot task worker
Evidence: Worker crash during bot execution leaves un-expired distributed lock key in Redis, preventing all future scheduled runs of the automation job.
