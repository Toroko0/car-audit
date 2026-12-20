# Candidate: Web Crawler Robots.txt Stale Cache Disallow Violation

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Automated web crawlers must enforce strict Max-Age TTL expiration on cached robots.txt parse trees and validate HTTP 304 Not Modified headers on revalidation. Persisting stale cache representations causes crawlers to breach newly configured site owner URL disallow directives.
Source Context: Distributed URL crawling and index indexing bot worker
Evidence: Crawler continues fetching restricted subpath endpoints days after site administrator updated robots.txt rules because crawler worker uses unexpired cached directives.
