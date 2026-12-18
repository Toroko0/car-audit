# Candidate: Celery Worker Task Acknowledgment Loss on Abrupt Termination

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Acknowledging Celery background tasks prior to execution allows tasks to be lost if worker containers are abruptly terminated by SIGKILL. Enable late task acknowledgment task_acks_late True to re-queue uncompleted jobs.
Source Context: Celery background worker task processing queue
Evidence: Worker node spot instance termination lost 15 queued bot notification tasks without re-queuing.
