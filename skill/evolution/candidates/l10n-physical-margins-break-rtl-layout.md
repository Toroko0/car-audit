# Candidate: Hardcoding Left-to-Right Margins Breaks Right-to-Left Localization
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Styling layouts with physical margin-left or text-align left properties leaves icons, bullets, and navigation arrows reversed awkwardly when translated into Arabic or Hebrew. Use logical CSS properties such as margin-inline-start and test every layout with dir="rtl" previews before publishing.
Source Context: multilingual web publishing pipelines
Evidence: Migrating physical left-right styles to CSS logical properties eliminated mirroring glitches across right-to-left locales.
