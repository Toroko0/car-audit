# Candidate: QA Checklists Skip Verifying Error Logging and Alert Firing in Staging
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Trigger one synthetic test error inside staging before major releases to confirm logs, stack traces, and paging alerts route to the right team channel. Broken alerting pipelines leave real production incidents completely silent.
Source Context: Major service release shipping with a misconfigured alert webhook URL
Evidence: A synthetic alert smoke check caught routing typos prior to launch and kept monitoring reliable.
