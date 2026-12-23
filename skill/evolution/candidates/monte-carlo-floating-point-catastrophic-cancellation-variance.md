# Candidate: Naive One-Pass Variance Formula Overflows or Cancels at Large Means

Target: playbooks/technology/data-and-science/simulation-and-monte-carlo.md
Rule: Computing sample variance as mean of squares minus square of mean suffers catastrophic cancellation when trial values share a large offset. Use Welford online variance accumulation to preserve precision across large sample counts.
Source Context: Batch risk simulation accumulating millions of high-magnitude cost trials in double precision
Evidence: Python floating point documentation demonstrates rounding loss and cancellation from naive subtraction of nearly equal floats
