# Candidate: Localization Missing Right-To-Left Layout Mirror
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Translating English content into Arabic or Hebrew without switching document direction to RTL leaves directional icons, progress bars, and margin padding reversed; use logical CSS properties like margin-inline-start and test RTL mirrors visually.
Source Context: Multilingual publishing layout QA pass
Evidence: Translated RTL editions displayed misaligned bullet indents and backward back-arrows until logical properties replaced left-right rules.
