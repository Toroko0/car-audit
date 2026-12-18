# Candidate: Python asyncio.create_task without strong reference gets garbage collected

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Calling `asyncio.create_task(coro())` without keeping a strong reference to the returned `Task` allows Python's garbage collector to destroy the task mid-execution because the event loop holds only a weak reference. Store tasks in a `set` with `add_done_callback(set.discard)`.
Source Context: Python async worker spawning fire-and-forget background tasks
Evidence: Python `asyncio` documentation explicitly warns that unreferenced tasks may disappear silently before completion.
