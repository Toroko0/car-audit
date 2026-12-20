# Candidate: Retrofit Suspend Cancellation
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Catching CancellationException generically in a Retrofit suspend function call breaks Kotlin coroutine structured concurrency. Fix: Always rethrow CancellationException when catching generic Exception or Throwable in coroutine blocks.
Source Context: Catching all network exceptions in a ViewModel to show a generic error state to the user.
Evidence: The coroutine job is not properly cancelled when the user navigates away, wasting background resources.
