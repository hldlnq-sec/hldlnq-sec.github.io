# Portfolio refresh — reference-aligned pass

## Visual changes

- Reworked the portfolio toward the supplied RyHar Skills and Projects screenshots: warm light surface, graphite typography, narrow display headings, muted teal accents, and fine dividers.
- Skills use domain rows with a descriptive left column and a compact multi-column technology grid on the right.
- Added an Information Theory domain to connect the skills section with the entropy and Hamming-code coursework projects.
- Projects use large asymmetrical case rows, alternating media/content proportions, and explanatory diagrams explicitly labelled as schematic rather than product screenshots.
- Added dark-theme toggle styling and retained responsive treatment for tablet and mobile layouts.
- Placed the terminal/playground after Projects, matching the navigation order.

## Project data

The project list is explicitly limited to the four repository URLs supplied by the owner:

- `CTF-Hub`
- `Information-source-entropy-calculation`
- `Hamming-Code-Error-Correction-Verification`
- `Applicant-Tracking-System`

The portfolio repository is not included. The CTF Hub copy reflects the previously approved product scope. The other descriptions are intentionally restrained and avoid claiming specific functionality that could not be verified from source contents in this environment. When the GitHub REST API is reachable in a visitor's browser, repository metadata (language, topics, description, updated date, default branch, optional homepage) enriches the cards. Static cards and links remain available if the API fails.

## Checks

- JavaScript syntax checks: `script.js`, `github-projects.js`, `storyboard.js`.
- HTML parsed and checked for duplicate IDs and section/project structure.
- Visual diagrams are locally generated DOM/CSS elements, not falsely presented as screenshots of running projects.

## Still requires owner verification

The GitHub repository pages and raw README endpoints were inaccessible from the authoring environment. The cards link to the supplied repositories, but the three additional repositories have not been manually audited file-by-file here. Confirm their exact features and technology stack against the live README/source before publishing detailed claims.
