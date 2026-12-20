# Candidate: Exact Alarm Security Exception
Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Calling setExact on AlarmManager in API 34+ without SCHEDULE_EXACT_ALARM permission throws SecurityException. Fix: Check canScheduleExactAlarms() before calling setExact and gracefully degrade to inexact alarms.
Source Context: Scheduling a precise local reminder notification for a user calendar event.
Evidence: java.lang.SecurityException: Caller needs to hold android.permission.SCHEDULE_EXACT_ALARM
