# Candidate: CoreData Multithread Context Crash
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Accessing or mutating an NSManagedObject across threads without using its associated NSManagedObjectContext block causes data corruption and fatal concurrency crashes. Fix: Execute all CoreData reads and writes strictly inside context.perform or context.performAndWait blocks.
Source Context: processing a batch import of JSON records into CoreData on a background queue.
Evidence: The app crashes randomly with EXC_BAD_ACCESS or CoreData multithreading assertions during heavy background database syncs.
