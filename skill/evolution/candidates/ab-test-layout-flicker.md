# Candidate: A/B Test Layout Flicker
Target: playbooks/business-and-finance/growth-and-sales/landing-pages-and-funnels.md
Rule: Injecting client-side A/B testing scripts (like Optimizely or VWO) at the bottom of the <head> or via Tag Manager causes a split-second Flash of Original Content (FOOC), ruining UX and tanking Core Web Vitals (CLS). Fix: Execute rendering-blocking test scripts synchronously at the very top of the <head>, or move experiment bucketing entirely to the server-side edge.
Source Context: deploying a new headline and hero image variant on a high-traffic SaaS pricing page.
Evidence: The conversion rate of the winning variant actually drops by 5% because the layout visibly shifts downwards halfway through the page load.
