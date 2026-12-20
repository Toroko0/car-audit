# Candidate: Localization Pipeline Skipping RTL Layout Mirroring
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: When a publication translates content into Arabic or Hebrew using hardcoded left-right margins and directional icons, navigation arrows and alignment break; use CSS logical properties and test RTL screenshots before release.
Source Context: Internationalization QA review
Evidence: Translated RTL pages shipped with reversed chevron icons and clipped right-edge padding.
