# Candidate: ImageMagick SVG SSRF URL Delegate
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Explicitly disable the `URL` delegate and network fetching in ImageMagick's `policy.xml` when processing user-uploaded SVGs to prevent Server-Side Request Forgery (SSRF) and local file read attacks.
Source Context: Image processing microservice accepting vector uploads
Evidence: An attacker uploaded an SVG containing an external image reference pointing to a cloud metadata endpoint, which ImageMagick rendered into the output raster image, exposing sensitive instance credentials.