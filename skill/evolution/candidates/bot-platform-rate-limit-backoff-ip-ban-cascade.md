# Candidate: Platform API Rate Limit Exponential Backoff Failure

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Outbound API request dispatchers in bot frameworks must inspect HTTP 429 Too Many Requests responses and parse Retry-After header values to halt outbound traffic across all worker threads. Retrying immediately without exponential backoff or respecting platform headers triggers temporary IP subnet bans from platform APIs.
Source Context: High-throughput messaging bot event dispatch engine
Evidence: Bot worker threads retry failed HTTP POST requests immediately after receiving 429 status codes, leading platform API to issue 24-hour IP range ban.
