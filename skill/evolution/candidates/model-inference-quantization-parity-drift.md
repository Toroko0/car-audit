# Candidate: Model Inference Quantization Precision Mismatch
Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Converting trained models to lower-precision serving formats without re-running golden-set parity tests lets subtle rounding errors erode ranking and classification accuracy. Gate quantized exports on offline delta checks.
Source Context: Production ML model quantization pipeline
Evidence: Click-through predictions skew low after switching serving runtime to int8 without recalibration.
