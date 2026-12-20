# Candidate: Coroutine Exception Handler Crash
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Uncaught exceptions inside a coroutine launched via scope.launch without a CoroutineExceptionHandler will crash the application. Fix: Provide a CoroutineExceptionHandler to the context or handle exceptions appropriately.
Source Context: Making a background network request in a ViewModel without structured concurrency exception handling.
Evidence: Fatal crash due to unhandled network exception bubbling up to the default thread's UncaughtExceptionHandler.
