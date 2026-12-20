# Candidate: Double Charge Webhook Retry
Target: playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md
Rule: Executing order fulfillment logic directly inside payment gateway webhook receivers without checking if the event id was already processed leads to duplicate orders on webhook retries. Fix: Record incoming webhook event IDs in an idempotent storage table and drop duplicate event deliveries immediately.
Source Context: processing Stripe payment_intent.succeeded webhooks to grant digital access.
Evidence: A transient 504 gateway timeout causes Stripe to retry the webhook 3 times, granting 3 duplicate annual subscriptions to a single user.
