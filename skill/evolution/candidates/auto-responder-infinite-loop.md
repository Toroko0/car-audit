# Candidate: Auto Responder Infinite Loop
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Configuring automated ticket creation rules to immediately issue auto-reply confirmation emails to incoming messages causes infinite loop floods when emailing another auto-responder. Fix: Check incoming email headers for Precedence: bulk, Auto-Submitted: auto-generated, or X-Autoreply and suppress auto-confirmations.
Source Context: setting up an automated Zendesk support desk email receiver.
Evidence: Two automated support desks get locked in a ping-pong loop, generating 50,000 auto-reply tickets within 20 minutes and crashing the email queue server.
