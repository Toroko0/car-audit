# Candidate: Image Color Profile ICC Conversion Gamut Shift

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Stripping embedded ICC color profiles without converting pixel data to standard sRGB color space produces muted, desaturated images on web browsers. Convert embedded CMYK color profiles to sRGB prior to metadata stripping.
Source Context: Web image optimization and color transformation worker
Evidence: Processed user product images appeared dull and desaturated due to un-converted CMYK profile stripping.
