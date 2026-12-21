# Candidate: Android Vector Drawable Exceeding Render Complexity
Target: playbooks/technology/software/mobile/android-views-and-drawables.md
Rule: Converting intricate full-screen artwork into complex VectorDrawables inflates CPU rasterization time and stalls first-frame inflation on budget Android devices. Use WebP bitmaps for complex art and keep vectors simple.
Source Context: Android UI asset rendering optimization
Evidence: Onboarding screen drops frames visibly while decoding a dense multi-layered vector asset.
