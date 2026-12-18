# Candidate: Responsive Image Srcset High-DPI Density Descriptor Missing

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Serving single-resolution images on retina displays results in blurry rendering or transfers unnecessarily large assets to standard displays. Provide responsive srcset image variants with pixel density or width descriptors.
Source Context: Responsive web image component primitive
Evidence: Mobile 3x retina display rendered blurry product image because responsive srcset descriptors were omitted.
