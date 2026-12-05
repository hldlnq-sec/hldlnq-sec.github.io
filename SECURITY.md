# Security notes

## Static-site security

- The site is static and runs on GitHub Pages.
- The Content Security Policy is defined in a meta tag in `index.html`.
- External links use `rel="noopener noreferrer"` when opened in a new tab.
- Public social links are validated against HTTPS and allow-listed hostnames.
- Email addresses are checked before a `mailto:` link is rendered.
- Terminal commands are restricted to a fixed local allow-list.
- Terminal input length is limited; output is written with DOM text nodes and `textContent`.
- No `eval`, `Function`, shell execution, external network scanning, or remote command execution is used.
- The networking-project topology is an explanatory SVG illustration only; it does not perform network discovery, route tracing, or device communication.
- The ambient network canvas is decorative and does not connect to a network.
- The intro screen is a visual transition only; it does not authenticate users or protect content.
- Animations respect `prefers-reduced-motion`.

## GitHub Pages limitations

GitHub Pages serves static files and does not provide a repository-level configuration for arbitrary HTTP response headers. A meta-delivered CSP cannot provide every header-level directive. In particular, directives such as `frame-ancestors` require an HTTP response header.

Headers such as `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, and `Permissions-Policy` cannot be reliably configured from this repository alone. Use a CDN/reverse proxy or a hosting provider that supports response-header rules if these are required.

## Operational guidance

- Enable HTTPS in GitHub Pages settings.
- Do not commit passwords, tokens, API keys, private documents, or third-party personal data.
- Review PDF contents and metadata before publication.
- Review external image sources, licenses, and CSP origins when changing media.
- If a contact form is added later, use a reputable form provider or backend with server-side validation, rate limiting, spam protection, and secure secret storage. Never place provider API keys in public JavaScript.

## Scope

These measures reduce common risks for a static portfolio. They are not a penetration test, formal security audit, or guarantee that the hosted site is vulnerability-free.
