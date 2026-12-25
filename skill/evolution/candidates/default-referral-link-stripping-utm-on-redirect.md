# Candidate: Shortened Invite Links Stripping Attribution Parameters

Target: playbooks/business-and-finance/growth-and-sales/referrals-and-viral-loops.md
Rule: When default redirect services shorten shareable invite links without preserving query parameters, referred signups arrive unattributed and rewards silently fail to issue. Test every redirect hop end-to-end and assert that referral identifiers persist through signup completion.
Source Context: customer invite funnel instrumentation check
Evidence: Attribution engineering audits frequently trace missing referral credits to intermediate redirects dropping query strings on mobile browsers.
