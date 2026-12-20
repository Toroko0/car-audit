# Candidate: Interaction to Next Paint Long Task Main Thread Blocking

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Executing heavy synchronous data transformations in event handlers blocks the browser main thread and degrades Interaction to Next Paint. Break long tasks into microtasks using scheduler.yield or web workers.
Source Context: High-frequency data table search and filter handler
Evidence: Typing into table filter executed a 250ms synchronous loop that degraded INP metric above 200ms.
