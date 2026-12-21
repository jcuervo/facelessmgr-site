---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/features.astro","src/pages/how-its-built.astro"]
---

# Home (`/`) surface brief

Scope: Home page of facelessmgr.com; its world also carries Features and How it's built (Read mode, same system, quieter).
Mode: Persuade. Audience, job, proof and copy: `docs/site-brief.md`, `docs/copy-draft.md`, `PRODUCT.md`.
Constraints: Inter for text, buttons and labels; a display face for large headings (owner, 2026-12-21). Product screens are code-drawn samples with made-up channels, marked "Sample", until the app's demo mode exists (owner, 2026-12-21). Logo: `faceless_manager_logo_1024.png` (black figure, transparent ground; on dark it sits on a light disc). Light and dark from the system setting; WCAG 2.2 AA; nothing told by colour alone.
Open decisions: byline name and link; real screens.

## Direction contract

THESIS: The site reads like a broadcast running order: every release has a slot, a time and a status, and nothing airs until it is cleared. It refuses the category's split hero with a screenshot in a browser frame and icon cards.

OWN-WORLD: The app's slate (dark #0f1623 / #1a2332, light #f5f7fb / white) as the studio ground, brand teal as the on-air tally, the app's amber and red for Needs you and Missed. Rundown tables with tabular timecodes, status chips that always carry a word, thin rules, 4–8px radii, no gradients or glow. Schibsted Grotesk Black for headings, Inter for everything else.

STORY: In one viewport the visitor sees the rule (nothing goes public until approved) and the sample rundown that proves it, including a Missed row that was never sent. Scrolling, the four steps read as the rundown's columns in order (Push, Schedule, Approve, Publish), Approve given the most room with the episode page. They then see Needs you, where it publishes and what stays by hand, and end at the waitlist mailto.

FIRST VIEWPORT: Desktop: nav (logo disc, name; Features, How it's built, Sign in). Left 600px: headline ~74px over three lines (the on-air tally dot lives in the rundown header, not above the headline), lede, Join the waitlist (solid teal, the only solid teal fill) and See every feature (outline), the status line. Right: the sample running order card, five rows, labelled Sample. Phone: headline, lede and actions first, rundown below at full width with three rows.

FORM: Running order, my grounded candidate 1 of 7 (IMPECCABLE'S PICK, chosen over the assigned "Registered post"). seed:8249ff4381d709f2. Signature interaction: on load the rundown plays once; the Needs you row turns Approved, then the top row's tally goes Published, while the Missed row stays unsent. Static under reduced motion.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
