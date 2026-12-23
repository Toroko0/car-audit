# Candidate: Defaulting Shared Fine-Tuned Model Endpoints Across Separate Customer Tenants

Target: playbooks/business-and-finance/legal-and-risk/ip-and-ai-data-rights.md
Rule: Deploying a single fine-tuned model checkpoint trained on combined tenant prompts by default risks leaking proprietary phrasing or trade secrets between customers; isolate fine-tuned weights per customer account and require explicit written opt-in before pooling any data.
Source Context: Enterprise software platforms offering customizable generative model adapters to business clients
Evidence: AI risk management guidance recommends isolating tenant training data and model artifacts to prevent unauthorized data leakage and provenance conflicts.
