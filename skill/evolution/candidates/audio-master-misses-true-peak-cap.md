# Candidate: Music Mixes Clip Master Bus Peaks Without True-Peak Ceiling
Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Leave at least -1.0 dBTP of true-peak headroom on final audio masters to prevent inter-sample clipping during lossy AAC or MP3 streaming transcoding. Hot 0 dBFS masters distort audibly once encoded for platforms.
Source Context: Independent single uploaded right at zero decibels digital peak without true-peak limiting
Evidence: Transcoded streaming previews crackled on loud drum hits; engaging a -1.0 dBTP limiter eliminated distortion cleanly.
