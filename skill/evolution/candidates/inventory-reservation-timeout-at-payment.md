# Candidate: Inventory Reservation Timeout at Payment Submission
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: If inventory is reserved temporarily when users enter the checkout flow, the reservation may expire while the user is filling out payment details. Frontend systems must handle HTTP 409 Conflict or 410 Gone errors gracefully when submitting payment for a cart that has lost its inventory lock.
Source Context: Payment submission and inventory locking
Evidence: Users are charged for items that are no longer in stock because the frontend did not poll the lock status or handle the backend conflict gracefully.
