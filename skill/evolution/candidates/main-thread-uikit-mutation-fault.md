# Candidate: Main Thread UIKit Mutation Fault
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Mutating UIKit or SwiftUI state variables on a background DispatchDispatchQueue triggers unpredictable visual corruption or main thread assertions. Fix: Dispatch all UI updating logic explicitly onto the main queue using DispatchQueue.main.async or annotate async functions with @MainActor.
Source Context: updating an image view after completing a network download on a background thread.
Evidence: Xcode Main Thread Checker triggers a critical runtime assertion and the app crashes with a UIKit threading violation.
