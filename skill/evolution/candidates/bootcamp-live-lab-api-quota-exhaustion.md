# Candidate: Bootcamp Live Lab API Quota Exhaustion

Target: playbooks/knowledge-and-communication/education-and-academia/workshops-and-bootcamps.md
Rule: When an entire cohort runs lab exercises simultaneously through a shared classroom API key, per-minute rate limits block later participants mid-exercise. Issue isolated per-attendee sandbox keys or request a temporary quota bump with a local mock fallback before class starts.
Source Context: Full-day hands-on software training lab using external sandbox APIs
Evidence: Web architecture standards note explicit rate-limiting and retry signaling when concurrent clients saturate a shared upstream quota.
