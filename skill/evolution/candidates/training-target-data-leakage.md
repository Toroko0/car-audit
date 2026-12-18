# Candidate: Training Target Data Leakage
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Including features in training datasets that contain implicit information about the target variable inflates offline validation scores but causes total model failure in production. Fix: Audit feature engineering pipelines to strictly exclude any metrics calculated after the prediction event horizon.
Source Context: training a predictive model to forecast customer churn 30 days in advance.
Evidence: Model scores 99% accuracy in training because 'Account Cancellation Date' was accidentally included as an input feature, but fails completely on real-time data.
