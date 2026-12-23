# Candidate: Mobile Viewport Overflow in Wide Benchmark Tables

Target: playbooks/creative-and-media/publishing/technical-blogs-and-devrel.md
Rule: Multi-column benchmark comparison tables render past narrow mobile viewport widths and push page layouts horizontally off screen, breaking navigation and reading flow. Wrap data tables inside horizontally scrollable containers with sticky row-label columns and verify rendering at 320px CSS width.
Source Context: Responsive engineering blog article displaying wide multi-metric comparison tables on handheld screens.
Evidence: Tables exceeding 600px intrinsic width trigger horizontal document scrollbars on 320px viewports unless wrapped in an overflow container.
