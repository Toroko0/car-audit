# Candidate: Android Camera Apps Skip Releasing Hardware Handles on Pause Lifecycle
Target: playbooks/technology/software/mobile/android-media-and-camera.md
Rule: Bind CameraX lifecycles cleanly to the owning Fragment or Activity lifecycle owner and release raw camera sessions inside onPause or onDestroy. Leaked camera handles lock hardware out for other apps and drain batteries silently.
Source Context: Custom scanner screen keeping camera preview streams active when backgrounded
Evidence: Switching to lifecycle-aware CameraX bindings eliminated background camera lock errors completely.
