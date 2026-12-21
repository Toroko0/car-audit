# Candidate: Monte Carlo Simulators Ignore Correlated Input Risk Factors
Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Model empirically observed correlations across interdependent simulation inputs using copulas or multivariate sampling rather than assuming independent draws. Independent sampling severely underestimates joint tail crashes when stress factors move together.
Source Context: Financial portfolio simulator sampling equity and credit drawdowns independently
Evidence: Historical crisis periods showed strong simultaneous drawdowns missed by naive independent runs; adding correlation matrices brought tail projections into realistic alignment.
