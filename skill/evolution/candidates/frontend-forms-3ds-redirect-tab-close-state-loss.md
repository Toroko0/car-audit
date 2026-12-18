# Candidate: 3D Secure Redirect Browser Tab Close State Loss

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Relying solely on client redirect return URLs to finalize 3D Secure payment authorizations leaves orders in pending states if users close the tab. Use asynchronous payment provider webhooks to confirm 3DS orders server-side.
Source Context: E-commerce 3D Secure payment authorization handler
Evidence: Customer card was charged by bank but order was not fulfilled because user closed browser before redirect completed.
