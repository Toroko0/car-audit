---
id: technology/software/security/appsec-and-threat-modeling-part-2
pillar: technology
subdomain: security
tags: [appsec, threat-modeling, owasp, ssrf, injection]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.cs", "*.rb", "*.php"]
---
# Domain Playbook: Appsec And Threat Modeling (Part 2)

*Covers: Additional edge cases overflowed from `appsec-and-threat-modeling.md`.*

## Map
- Identify modules, entry points, and configuration relevant to appsec and threat modeling (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Resolving a webhook hostname to check for private IPs and then passing the hostname string to an HTTP client enables DNS-rebinding SSRF attacks. Resolve the IP once, block private CIDR ranges, and connect directly to the validated IP.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Interpolating user-controlled sort column names or directions (`ORDER BY ${sortBy} ${dir}`) because SQL parameters cannot bind identifiers enables blind SQL injection. Map sort keys through a strict server-side allowlist dictionary.
- Validate the resolved destination IP address at socket-connect time (and disable automatic redirects) rather than checking only the initial hostname before DNS lookup, because DNS rebinding or HTTP redirects can bypass pre-flight URL checks and hit internal metadata endpoints.
- Explicitly disable Document Type Definition (DTD) parsing and external entity resolution on all XML document parsers to prevent XML External Entity (XXE) local file read vulnerabilities.
- Parsing untrusted XML, SVG, or DOCX uploads with default XML parser settings that allow DTDs and external entities enables XXE file disclosure and SSRF. Explicitly disable DTDs and external entity resolution (`disallow-doctype-decl`).

