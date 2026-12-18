# Candidate: Unregistered BroadcastReceiver
Target: playbooks/technology/software/push-notifications-and-lifecycle.md
Rule: Failing to unregister a dynamically registered BroadcastReceiver in the corresponding lifecycle teardown method (e.g., onStop or onDestroy) causes memory leaks and duplicate triggers. Fix: Always balance egisterReceiver with unregisterReceiver in the matching lifecycle pair.
Source Context: Registering a receiver for connectivity changes in onStart but forgetting to unregister it.
Evidence: android.app.IntentReceiverLeaked: Activity has leaked IntentReceiver that was originally registered here.
