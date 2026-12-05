# HLDLNQ-SEC — Cinematic Cybersecurity Portfolio

A static, bilingual (RU/EN) cybersecurity portfolio for GitHub Pages.

## Visual concept

Dark Cybersecurity Editorial + Ambient Network. The site uses a scroll-driven visual storyboard: the atmosphere crossfades between chapter backgrounds while the content is revealed in coordinated groups. Interactive sections use a shared two-pane pattern — a compact terminal navigator on one side and a focused information window on the other.

## Features

- Optional intro sequence with skip control
- Lenis smooth scrolling with native-scroll fallback
- GSAP + ScrollTrigger chapter transitions
- Side-by-side terminal/detail modules for profile, skills, projects, education, and contact channels
- Project showcase: a sticky terminal index, one selected project window, previous/next controls, swipe navigation, and active-project highlighting tied to page scroll
- Project selection from the terminal opens the corresponding project in the adjacent detail window
- Skills and education use the same command-index / detail-window pattern; the selected topic fills the companion panel
- Contact workbench presents validated GitHub, Telegram, Instagram, and email channels as selectable terminal entries with direct links
- Network-topology SVG uses explicit no-fill strokes to avoid black filled-path artifacts
- Ambient network canvas and layered cinematic background
- Compact interactive portfolio terminal with a fixed local command allow-list
- RU/EN language switch
- Five project descriptions, education, certificates, three PDF resumes, and contact links
- Reduced-motion support and viewport-aware layout: large desktop workbenches expand beyond the reading-width container; on phones, terminal entries become horizontally scrollable touch tabs above a vertically stacked detail window
- No React build step required; the page remains a static GitHub Pages site

## Animation dependencies

GSAP 3.15.0, ScrollTrigger 3.15.0, and Lenis 1.3.17 are loaded from jsDelivr in `index.html`. React Bits is a React/Next.js component library, so this static build does not import React or add a React build pipeline; its visual patterns can be adapted selectively if a specific component is needed.

## Not included

The former fictional Cyber Range / network simulation has been removed intentionally. The small network topology is an explanatory graphic inside the networking project, not a simulated network. A real laboratory section should be added only after the actual lab project, its topology, components, screenshots, and technical description are ready.

## Publish on GitHub Pages

1. Replace the repository files with this project while preserving the folder structure.
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the deployment and test the site on desktop and mobile.

## Personal details

Review the `PROFILE` object at the top of `js/script.js` before publishing. It contains the name, study information, and public contact links. Verify every PDF and external link.

## Local preview

Open `index.html` directly for a basic preview, or run a local static server from this folder (for example `python -m http.server 8000`) and visit `http://localhost:8000`.
