# Candidate: Round-Robin Lead Routing Ignoring Representative Leave

Target: playbooks/business-and-finance/growth-and-sales/sales-playbooks-and-pipelines.md
Rule: When CRM assignment rules distribute inbound prospects via a static round-robin list without checking out-of-office status, high-intent leads sit untouched for days. Sync active leave calendars with lead-routing queues and escalate unanswered leads automatically after a short SLA window.
Source Context: inbound revenue operations routing audit
Evidence: Service-level management principles show that routing work to unavailable queues silently breaks response-time objectives unless health checks exclude inactive nodes.
