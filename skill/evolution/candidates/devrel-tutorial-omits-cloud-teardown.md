# Candidate: Technical Tutorials Skip Clean Tear-Down Commands for Cloud Labs
Target: playbooks/creative-and-media/publishing/technical-blogs-and-devrel.md
Rule: End every cloud or paid-infrastructure tutorial with explicit cleanup commands removing provisioned clusters, buckets, and gateways. Omitting teardown instructions leaves readers absorbing surprise bills after completing a demo.
Source Context: Cloud walkthrough provisioning managed database instances with no cleanup section
Evidence: Readers reported unexpected charges days after testing; adding a clear destroy command block eliminated surprise bills.
