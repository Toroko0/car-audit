# Candidate: MLOps Feature Data Drift
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Deploying machine learning models to production without continuous feature distribution monitoring allows data drift to silently degrade prediction accuracy over time. Fix: Implement automated Kolmogorov-Smirnov (KS) statistical tests comparing real-time inference inputs against baseline training distributions.
Source Context: monitoring a machine learning credit risk scoring model in production.
Evidence: Model prediction accuracy drops by 30% over 6 months because incoming user income distributions shifted post-inflation without triggering model retraining.
