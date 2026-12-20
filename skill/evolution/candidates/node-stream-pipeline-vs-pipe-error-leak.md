# Candidate: Node.js stream .pipe() leaks file descriptors on error

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Chaining Node.js streams with `src.pipe(transform).pipe(dest)` does not forward errors or destroy upstream streams when a downstream stream fails, leaking file descriptors. Use `stream.pipeline()` or `stream/promises.pipeline()` for automatic cleanup.
Source Context: Backend file streaming or media transcoding pipeline in Node.js
Evidence: Node.js stream documentation warns that `.pipe()` leaves streams open on error, whereas `pipeline()` destroys all streams and propagates the error.
