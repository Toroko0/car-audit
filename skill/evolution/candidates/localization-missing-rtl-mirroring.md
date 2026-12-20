# Candidate: Translation Pipelines Missing Right-to-Left Layout Mirroring
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Translating English publications or web layouts into Arabic or Hebrew without applying bidirectional mirroring leaves icons, directional arrows, and reading margins inverted against eye flow. Use CSS logical properties and test full RTL renders with native readers before shipping.
Source Context: multilingual rtl publishing layout qa
Evidence: Physical margin rules break alignment and confuse directional cues across right-to-left localized editions.
