# Candidate: Nginx proxy_set_header in location drops parent headers

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Defining any `proxy_set_header` directive inside an Nginx `location` block silently drops all `proxy_set_header` directives inherited from `http` or `server` blocks. Repeat all required `proxy_set_header` directives in that `location` block or use a shared `include` file.
Source Context: Reverse proxy configuration overriding a single header per route
Evidence: Nginx `ngx_http_proxy_module` documentation specifies that `proxy_set_header` directives are inherited from the previous level only when there are no `proxy_set_header` directives defined on the current level.
