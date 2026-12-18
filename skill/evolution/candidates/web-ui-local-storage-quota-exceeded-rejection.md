# Candidate: Local Storage Quota Exceeded Unhandled Rejection

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When writing large JSON objects or caching offline data to localStorage or sessionStorage, wrap the setItem call in a try-catch block; otherwise, exceeding the browser domain quota throws a QuotaExceededError that can crash the application or break the state update cycle.
Source Context: Web application local caching service
Evidence: Application crashed entirely when a user attempted to cache a large dataset that exceeded the 5MB browser quota for the origin.
