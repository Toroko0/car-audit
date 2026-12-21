# Candidate: Repeated Significance Peeking Inflates False Positive Rates
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: In online split experiments, stopping early when an unadjusted p-value crosses the threshold inflates the family-wise false positive rate well above nominal alpha. Pre-commit to a fixed sample size or use sequential testing boundaries such as alpha-spending functions.
Source Context: Product experimentation workflow monitoring conversion metrics daily without sequential corrections
Evidence: Daily peeking over a 14-day null simulation produced false rejections more than three times as often as the configured 0.05 threshold; switching to an O'Brien-Fleming spending schedule restored the target error rate.
