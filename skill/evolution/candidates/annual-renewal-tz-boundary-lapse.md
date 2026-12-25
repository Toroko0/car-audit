# Candidate: Timezone Boundary Offsets Expire Subscriptions Early

Target: playbooks/business-and-finance/growth-and-sales/retention-and-churn-prevention.md
Rule: Evaluating annual renewal deadlines in local server time rather than coordinated universal time cuts off customers up to twenty-four hours before their stated expiration date. Store renewal timestamps in UTC with an explicit grace window covering all global timezone offsets.
Source Context: Subscription billing renewal workflow serving international commercial accounts
Evidence: Global civil timezones span twenty-six hours from UTC minus twelve to UTC plus fourteen across the international date line.
