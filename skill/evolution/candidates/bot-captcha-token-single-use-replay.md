# Candidate: CAPTCHA Verification Solution Token Replay Vulnerability

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Server-side verification of CAPTCHA solution tokens must enforce atomic single-use invalidation by caching consumed token hashes with mandatory TTL expiration. Failing to invalidate tokens upon first verification allows automated bots to replay a single valid CAPTCHA token across multiple API requests.
Source Context: Automated form submit and bot prevention API handler
Evidence: Automated bot replays single solved CAPTCHA token across hundreds of account registration requests because backend server lacks consumed token tracking.
