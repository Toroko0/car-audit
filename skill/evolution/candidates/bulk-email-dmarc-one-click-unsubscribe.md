# Candidate: Bulk Senders Require DMARC Alignment and One-Click Unsubscribe Headers
Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: Authenticate outbound domains with SPF, DKIM, and aligned DMARC, keep spam complaints below 0.1 percent, and include `List-Unsubscribe` plus `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers on marketing mail; missing headers trigger bulk rejection or spam-folder placement.
Source Context: High-volume outbound email and marketing sequence sender
Evidence: Sending 5,000+ messages per day without aligned DMARC or one-click POST unsubscribe causes permanent bulk-sender deliverability throttling.
