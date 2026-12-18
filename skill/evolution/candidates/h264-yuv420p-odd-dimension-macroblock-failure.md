# Candidate: H.264 YUV420p Encoding Fails on Odd Pixel Dimensions

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Video transcoding pipelines encoding H.264 YUV420p video must apply scaling filters that truncate width and height to even numbers to satisfy chroma subsampling macroblock alignment requirements.
Source Context: Video cropping and mobile upload transcoding pipeline
Evidence: Video transcode jobs crash with width not divisible by 2 error when processing cropped mobile uploads with odd resolutions like 1081x1920.
