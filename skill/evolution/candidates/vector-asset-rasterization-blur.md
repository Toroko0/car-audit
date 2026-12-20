# Candidate: Vector Asset Rasterization Blur
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Scaling a complex SVG containing drop shadows or blur effects in a web browser can cause pixelation if the effects are not hardware-accelerated. Fix: Pre-rasterize complex shadow/blur layers into high-res PNGs or replace them with native CSS filters (
Source Context: designing a hero section with a scalable vector illustration containing glowing elements.
Evidence: The vector shape scales infinitely, but the inner glow effect becomes visibly pixelated on Retina displays.
