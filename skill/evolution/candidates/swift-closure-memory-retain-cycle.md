# Candidate: Swift Closure Memory Retain Cycle
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Capturing self strongly inside an asynchronous completion handler or escaping closure creates a strong reference cycle that leaks the parent UIViewController. Fix: Explicitly capture [weak self] or [unowned self] in the closure parameter list and guard unwrap self before accessing properties.
Source Context: fetching user profile data inside a view controller using Swift concurrency or escaping closures.
Evidence: The view controller is never deallocated from memory when popped from the navigation stack, causing a growing memory footprint.
