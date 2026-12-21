# Candidate: Analytics Funnels Drop Unidentified Pre-Login Events After Signup
Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Alias anonymous browser session IDs cleanly to the authenticated user ID at signup and verify retroactive funnel stitching on staging events. Broken identity stitching cuts acquisition-channel attribution off at the login boundary.
Source Context: Web analytics pipeline tracking marketing landing views separately from logged-in trials
Evidence: Organic channels looked weak while direct logins surged artificially; fixing anonymous-to-user aliasing restored true channel attribution.
