# Candidate: Cross-Domain UTM Parameter Drop
Target: playbooks/business-and-finance/growth-and-sales/landing-pages-and-funnels.md
Rule: Redirecting a user from a marketing landing page to a separate checkout subdomain without persisting URL parameters drops all attribution data. Fix: Persist UTM parameters in a root-level cookie or dynamically append them to all cross-domain checkout links.
Source Context: tracking conversion rates for a paid social media campaign.
Evidence: Google Analytics shows 90% of conversions originating from "Direct/None" because the referral string was lost at the subdomain boundary.
