# Candidate: Inter-Sample Clipping During Lossy Audio Transcoding
Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Mastering audio to 0.0 dBFS without true-peak headroom causes inter-sample clipping and audible distortion after AAC or MP3 transcoding. Set a true-peak limiter ceiling at -1.0 dBTP or lower before exporting masters.
Source Context: Digital audio mastering and streaming delivery
Evidence: Masters peaking at 0.0 dBFS clip above 0 dBTP when decoded from lossy streaming codecs
