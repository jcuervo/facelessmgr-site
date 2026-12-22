# Plan: facelessmgr.com showcase site — skills, milestones, sprints

## Skills in the inventory that fit this work
- **impeccable** (main design skill): `init` (site PRODUCT.md), `shape` (plan UX before code), new-work in *Persuade* mode for Home and *Read* mode for "How it's built", then `critique`, `audit` (a11y/perf/responsive), `clarify` (copy), `typeset`, `layout`, `adapt`, `polish`, `document` (DESIGN.md). Subagents: finish-reviewer, motion-reviewer, documenter, asset-producer.
- **claude-in-chrome / run**: look at rendered pages, light and dark, phone sizes.
- **firecrawl** or **deep-research**: optional look at comparable product/portfolio sites for reference.
- **code-review / security-review**: before deploy (light, since v1 stores no data).
- **e2e-plan / test-plan + Playwright**: see the Playwright section below.
- **Artifacts (claude-artifacts)**: share wireframes or comps for your review before building.
- Not useful here: faceless-* (video pipeline), rn-*, rails-audit, ticket-* kit (Jira-shaped; optional).

## Decided (owner, 2026-12-21)
- Stack: Astro 6 + Tailwind v4, static output on Cloudflare. App tokens from DESIGN.md go in Tailwind `@theme`, with the app's breakpoints. Use Tailwind Plus HTML components (Elements for menus and dialogs); avoid React islands such as Catalyst. Check the latest Astro version on npm at setup.
- Look: moderate. Same brand as the app (teal, type, logo) with larger type, more space, well-framed screenshots and a little purposeful motion.
- Waitlist: mailto to contact@facelessmgr.com for v1. No storage, so no site privacy note yet; a form + Worker + D1 can come later.
- Demo: screenshots and the recorded walkthrough only; no live demo login.
- Owner's name: "Built by <name>" byline in the footer and on How it's built, linking out. Still needed: the name as shown and the link (LinkedIn or personal site).
- Repo: `facelessmgr-site`, public, under the owner's GitHub (so Actions is free).
- Pages (owner, 2026-12-21): three. **Home** (Seen features only: hero, how it works in 4 steps, Needs you, what it publishes, what stays by hand, waitlist). **Features** (FEATURES.md as a page, each feature tagged "In use" with its date or "Built", plus "Not built"). **How it's built** (portfolio).
- Claims: the app's FEATURES.md is the source of truth (Seen vs Built); mapping in docs/content-inventory.md.

## Playwright integration (to explore)
- Fit: e2e-plan already writes Playwright plans, but it expects a ticket folder and tasks.md (ticket-init kit). Spike in Sprint 1: use it as is, or write the plan by hand from its structure.
- Scope for a static site: page loads, nav and footer links (sign in, privacy, byline), the waitlist mailto, light/dark via `colorScheme`, phone and desktop viewports.
- Accessibility: `@axe-core/playwright` scan per page, matching the WCAG 2.2 AA rule.
- Visual: screenshot comparisons per page × theme × viewport, to catch design drift.
- Runs against the local Astro/HTML preview; later against Cloudflare Pages preview URLs.
- CI: GitHub Actions on push/PR, gating deploy (needs the repo, so Milestone 5).
- test-plan skill: optional stakeholder-readable report with screenshots.
- Purpose: mainly to show testing practice to the portfolio audience; can be named in "How it's built" with a passing-tests badge.
- Cost note: Playwright is free. GitHub Actions is free on a public repo; a private repo uses the Free plan allowance (long listed as 2,000 min/month; check the billing page, it may now be a ~$12 dollar pool). Estimate is 2–4 min a run, about 300 min/month at 100 pushes. Keep the spending limit at $0 so runs stop rather than bill.
- To keep it cheap: Chromium only, cache browsers, run only on PRs and pushes to main; local runs cost nothing.
- Also adds Node dev dependencies even if the site is plain HTML.

## Milestone 1 — Foundations (Sprint 1)
- [x] Read app PRODUCT.md, DESIGN.md, README, logo/icon (read-only).
- [x] impeccable `init`: PRODUCT.md written at the repo root.
- [x] Content inventory: docs/content-inventory.md (can say / never say / sources).
- [x] Byline: Richard Gonzales, LinkedIn https://www.linkedin.com/in/chardgonzales/ (owner, 2026-12-21).
- [ ] Playwright spike: the e2e-plan skill's files aren't on this machine and it expects a ticket folder, so plan: write the Playwright test plan by hand in Milestone 4.

## Milestone 2 — Shape and copy (Sprint 2)
- [x] impeccable `shape`: docs/site-brief.md, confirmed by the owner.
- [x] Copy draft v1: docs/copy-draft.md, approved (no "Not built" section).
- [x] Low-fi wireframes: private canvas "facelessmgr.com wireframes" (Home, Features, How it's built). Approved by the owner, 2026-12-21; to be adjusted in the browser during Milestone 4.
- [x] Screenshot placeholders: six screens listed in site-brief.md §5, drawn as labelled grey boxes.

## Milestone 3 — Visual direction (Sprint 3)
- Brand tokens from app DESIGN.md (teal #0f7d68 / #1abb9c, type).
- One or two comps; you pick one. Light + dark.
- [x] Done 2026-12-21: owner chose **Running order** (a broadcast rundown: each release a timed row with a worded status; nothing airs until cleared) over Registered post, Darkroom and the usual split hero. Schibsted Grotesk for large headings, Inter for the rest; product screens as code-drawn samples marked "Sample". Sketches checked in dark and light: `.impeccable/mocks/decision/model-pick.html`, `model-pick-light.html`. Direction contract: `.impeccable/surfaces/src-pages-index-astro.md`.

## Milestone 4 — Build v1 (Sprint 4)
- Scaffold Astro + Tailwind v4 locally (`astro add tailwind`); Home, Features, How it's built, footer links.
- Waitlist mailto button; no client JS unless needed.
- Set up Playwright: smoke, axe and visual tests.
- Verify in browser; `critique`, `audit` (WCAG 2.2 AA), `polish`.
- [x] Built 2026-12-21: Astro 6.4.8 (7.x needs Node ≥22.23; machine has 22.13.1) + Tailwind 4.3.5; Home, Features (46 rows, `src/data/features.ts`), How it's built; fonts self-hosted; new logo. Playwright: 48 checks (smoke, links, mailto, rundown, axe WCAG 2.2 AA, screenshots) in desktop/phone × light/dark, all pass. Impeccable finish review: **ship** after two fix rounds (scope: the fixes, not a second whole-site review). DESIGN.md written from the build. Open: Linux screenshot baselines for CI (M5).
- [x] Real app screens 2026-12-21: five screens (episodes, the all-channels calendar week, episode, schedule, and the whole Overview window with its menu) captured from the app's local demo kit (`FacelessManager` branch `feat/demo-data`, `demo/`: made-up Lantern Atlas and Tidewater Stories, local `faceless_manager_demo` database, offline, fresh secrets) by `scripts/capture-app-screens.mjs`, desktop and phone × light and dark. Home's steps now stack text over a full-width screen. Drawn samples removed.
- [x] Critique and audit 2026-12-21 (critique 19/28, audit 15/20): all findings and their status in `docs/design-review.md`. Done: the layout bugs (sideways scrolling on phones and at 1024px, the hero running order at 1024–1180px, larger text sizes), and one true 15:00 story across the hero and the screens (demo on a fixed week, two stages; the app's state words). 60 checks pass. Pending: the rest of the list.
- [x] Copy pass 2026-12-22: waitlist off (`waitlistOpen` in `src/data/site.ts`), byline in the footer only, hero status line, In use legend, an ending for How it's built. Before turning the waitlist back on: F9, F10, F17, F18 in `docs/design-review.md`.
- [x] Layout pass 2026-12-22: section index marks the current section and is a sticky "Jump to section" bar on phones (`SectionIndex.astro`), Features legend in one column on phones, shorter Home lede, less empty space above Home's footer.
- [x] Diagram and polish 2026-12-22: the approval gate drawn as its own step with the Approved / Missed fork, Calendar connected; the hero's 15:00 row plays all three states; tidier Features dates; type steps and shadow token recorded. Screens retaken without the app's internal keys, phone lists ending on a row edge (F6, F8). Only the waitlist items (F9, F10, F18) are left in `docs/design-review.md`. Critique and audit run again: 25/36 and 17/20, findings G1-G17 fixed the same day, except G10 and G13 below.

## Milestone 5 — Launch (Sprint 5, each step needs your OK)
Step-by-step plan and open decisions: `docs/launch-plan.md`. Where the two differ, that file wins.
- [x] GitHub repo `jcuervo/facelessmgr-site` (public), `main` pushed 2026-12-21; BRIEF.md kept out of git.
- Connect Cloudflare Pages; Playwright in GitHub Actions before deploy; branch protection once CI runs.
- DNS: apex to site, www → apex, remove any apex→app redirect; leave `app` CNAME grey and MX/SPF/DKIM/DMARC untouched; verify after.
- Check e-mail still routes.
- Privacy page (`/privacy`, built 2026-12-22 from the app's text). In this order, after the site answers at facelessmgr.com and any apex → app redirect is gone (else a loop):
  1. App repo: permanent redirect from `/privacy` to `https://facelessmgr.com/privacy`, so search engines see one copy; README, FEATURES.md and the audit notes updated.
  2. Owner: change the privacy URL in Google's consent screen, and the privacy and data deletion (`#delete`) URLs in Meta's app settings and any pending YouTube audit form.
- Upgrade to Astro 7 (G10: published advisories in Astro 6; needs Node 22.23 or later).
- Check that an unknown address gets our `404.html` with status 404 (Cloudflare Workers static assets need `not_found_handling: "404-page"`).
- SEO at launch: sitemap.xml and robots.txt, a share image (G13), Search Console.

## Milestone 6 — Later
- Recorded walkthrough (the app's demo kit can drive it); `document` DESIGN.md.
