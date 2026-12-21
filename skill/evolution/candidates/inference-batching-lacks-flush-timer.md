# Candidate: Inference Batching Omits Max Queue Wait Timeout Under Low Traffic
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Pair dynamic request batching with a tight maximum queue wait timeout (such as 10 to 25 ms) so single off-peak requests flush promptly. Waiting solely until a full batch fills adds needless latency during quiet traffic windows.
Source Context: Dynamic GPU batching server waiting indefinitely for 16 concurrent prompts overnight
Evidence: Off-peak single queries stalled behind empty batch slots; adding a bounded flush timer kept tail latency crisp around the clock.
