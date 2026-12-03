# Security Policy

## Scope & Guarantees

The skills in `explain-this-thing` are static Markdown instructions, HTML/CSS templates, and a read-only local HTML verifier:

- **No external network calls** in `scripts/` or templates (optional Google Fonts `<link>` tags degrade cleanly to system fonts offline).
- **No dynamic code execution (`eval` / `new Function`)** in `scripts/verify-blueprint.mjs`.
- **No environment, credential, or `~/.ssh` / `~/.aws` reads**.
- **Local-only file writes**: skills only create or update documentation files (`index.html`, `domain-concepts.html`) in the user's active workspace when invoked.

## Reporting a Vulnerability

If you discover a security issue, prompt-injection vector, or unsafe pattern in any skill or script, please open a private security advisory on GitHub or email `yixbinfo@gmail.com`.
