# Candidate: Simpsons Paradox in Unstratified Experiment Aggregation
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Aggregating conversion rates across unequal traffic segments without stratification can reverse the apparent winning variant due to Simpson's paradox. Compute stratified or segment-weighted treatment effects before declaring experiment lift.
Source Context: Multi-segment online experimentation analysis
Evidence: Variant outperforms control in every device segment yet loses in the pooled aggregate when traffic weights differ
