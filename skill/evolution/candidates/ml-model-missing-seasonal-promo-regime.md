# Candidate: ML Model Training on Pre-Outage Stationary Season
Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Training forecasting models exclusively on quiet baseline months fails dramatically when promotions, holidays, or price shifts arrive. Include explicit calendar and promo indicator features across full annual cycles.
Source Context: Time-series ML demand forecasting pipeline
Evidence: Inventory model under-orders flagship items during annual holiday sale spikes.
