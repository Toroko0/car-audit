# Candidate: Vector Asset Rasterization Blur
Target: playbooks/creative-and-media/visual-and-design/ui-ux-and-web-design.md
Rule: Scaling a complex SVG containing drop shadows or blur effects in a web browser can cause pixelation if the effects are not hardware-accelerated. Fix: Pre-rasterize complex shadow/blur layers into high-res PNGs or replace them with native CSS filters (ilter: drop-shadow).
Source Context: designing a hero section with a scalable vector illustration containing glowing elements.
Evidence: The vector shape scales infinitely, but the inner glow effect becomes visibly pixelated on Retina displays.
