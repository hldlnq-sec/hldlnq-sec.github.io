# HLDLNQ-SEC — Cybersecurity Portfolio

A static bilingual (Russian/English) portfolio for GitHub Pages. The site is built with HTML, CSS, and vanilla JavaScript; no bundler or application server is required.

## Visual direction

The visual system takes its cues from the supplied RyHar reference screenshots without copying its content or web-development portfolio theme:

- warm off-white surfaces and restrained graphite typography;
- a muted teal accent instead of neon gradients;
- condensed display headings, compact monospace labels, and clear text hierarchy;
- thin one-pixel dividers and asymmetrical domain/project layouts;
- a domain-based skills matrix and large project case rows with schematic previews;
- responsive layouts for desktop, tablet, and mobile;
- optional dark theme, bilingual content, and reduced-motion support.

## Sections

- Profile and academic background
- Skills grouped by domain: networking, security, systems/lab, information theory, and development/tools
- Four selected GitHub projects
- Interactive portfolio terminal (local allow-list; it does not execute shell commands)
- Education and certificates
- Contact channels

## Selected repositories

The project list is deliberately curated to the four links supplied by the owner. It does not enumerate every repository on the profile and does not include the portfolio repository itself:

1. `CTF-Hub`
2. `Information-source-entropy-calculation`
3. `Hamming-Code-Error-Correction-Verification`
4. `Applicant-Tracking-System`

Each card links to the repository and its README. At runtime, the page requests repository metadata from the public GitHub REST API to display the language, topics, description, last-updated date, default branch, and an optional demo link. If the API is unavailable or rate-limited, the four curated cards still render with source links and without fabricated metadata.

The visual panels for these projects are explanatory diagrams created for the portfolio. They are not screenshots of the applications and are labelled as schematic/visual summaries.

## Run locally

Use a local HTTP server so the browser can request GitHub metadata:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>.

Opening `index.html` directly with `file://` may prevent external API requests. The static project list still exists in `js/github-projects.js` and does not depend on the API.

## Dependencies

The page loads these libraries from jsDelivr:

- GSAP and ScrollTrigger for scroll-linked transitions
- Lenis for smooth scrolling

If those CDN resources are unavailable, the page retains its standard document flow and core content. No React build system is used; React Bits is not imported into this vanilla-JS site.

## Before publishing

1. Review the `PROFILE` object near the top of `js/script.js`.
2. Verify public email and social links; remove any channel you do not want to publish.
3. Confirm the study details, language levels, and certificate dates.
4. Check the four project descriptions against their current README files and update the curated copy if implementation details have changed.
5. Preview the site at desktop, tablet, and phone widths.
6. Do not add a resume PDF until all placeholder fields have been replaced and the final exported document has been checked.

## GitHub Pages

Upload the contents of this folder to the root of the portfolio repository. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. Test the resulting HTTPS URL after deployment.
