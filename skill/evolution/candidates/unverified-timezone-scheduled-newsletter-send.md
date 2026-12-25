# Candidate: Timezone drift fires scheduled issues before final sponsor sign-off

Target: playbooks/creative-and-media/publishing/newsletters-and-editorial-calendars.md
Rule: When a newsletter campaign is queued across daylight-saving changes or remote editors without locking an explicit UTC send time, the issue dispatches hours early before final link checks complete. Pin every scheduled send to UTC with a two-hour pre-send freeze and confirm subscriber-timezone delivery previews.
Source Context: Recurring email newsletter team coordinating scheduled dispatches across multiple time zones
Evidence: Reliability engineering standards confirm that implicit local time conversions during scheduling cause premature or delayed automated dispatches around offset transitions.
