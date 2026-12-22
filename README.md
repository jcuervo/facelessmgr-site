# facelessmgr.com

The showcase site for **Faceless Manager**, an app that publishes finished episodes to YouTube and Facebook on their Google Calendar schedule, after a person has seen and approved each one. A release nobody approved is reported as missed, never published anyway.

The app itself lives at [app.facelessmgr.com](https://app.facelessmgr.com) and is not part of this repo.

## Pages

| Page | Path | For |
|---|---|---|
| Home | `/` | People who run faceless YouTube and Facebook channels: what it does (the e-mail waitlist is off for now) |
| Features | `/features` | Every feature, marked **In use** (used for real on a live channel, with the date where recorded) or **Built** (tested against simulated platform answers) |
| How it's built | `/how-its-built` | How the app is put together and why, in the builder's own words |
| Privacy | `/privacy` | The privacy policy of the app and this website; the app's own `/privacy` redirects here; `#delete` is the data deletion section |
| Terms | `/terms` | The terms for the app and this website, with the sentence on YouTube's terms that YouTube requires |

## Stack

- [Astro](https://astro.build) 7, static output
- [Tailwind CSS](https://tailwindcss.com) 4
- Inter and Schibsted Grotesk, self-hosted in `public/fonts`
- [Playwright](https://playwright.dev) with axe for tests
- Live at [facelessmgr.com](https://facelessmgr.com): Cloudflare Workers static files, set in `wrangler.jsonc`; a merge to `main` deploys

Two small scripts, no framework: one marks the section being read, the other starts Home's running order when it comes into view. The pages work without them, and the running order stays still when the visitor asks for reduced motion.

## Run it

Needs Node 22.23.4 or later (`nvm use` picks the version in `.nvmrc`) and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve dist/
```

## Test

```sh
pnpm exec playwright install chromium   # once
pnpm test                               # build, serve and test
pnpm test:update                        # refresh screenshot baselines
```

The tests cover page loads, internal links, the waitlist switch, the running order's final state, WCAG 2.2 AA (axe) and full-page screenshots. Each runs on desktop and phone, in light and dark. GitHub Actions runs them on every pull request and on `main`. Screenshot baselines are per system: macOS for local runs, Linux for CI. Use `--update-snapshots=all` when a change is too small for the tolerance to catch.

## Packages

- Versions are exact in `package.json`, and `pnpm-workspace.yaml` accepts a release only 5 days after it was published.
- pnpm does not run packages' install scripts; none of them is needed.
- CI fails on a known high or critical vulnerability (`pnpm audit --audit-level high`).

## Where things are

```
src/pages/        the four pages and the not-found page
src/layouts/      shared head, header and footer
src/components/   running order, step slots, icons
src/components/Screen.astro  an app screen: phone or desktop capture, light or dark
src/data/screens.json     sizes of the captures (written by the capture script)
public/screens/           the captures (WebP, 1x and 2x)
scripts/capture-app-screens.mjs  takes them from the app's local demo
scripts/make-share-image.mjs     draws public/share.png, the picture for shared links
src/data/         links, waitlist switch (`waitlistOpen`) and e-mail, byline, and the feature list
src/styles/       design tokens (light and dark) and fonts
tests/            Playwright tests and screenshot baselines
```

## What the site may say

Every claim maps to a row in the app's feature list. `src/data/features.ts` is a hand copy of that list, and its date shows on the site. A feature that is only **Built** is never worded as proven, and it stays off the Home page.

- The app screens are real captures of the app running on this computer with made-up channels (its `demo/` kit: a local database, offline, nothing sent anywhere). Each is marked "Made-up data" and says so in its alt text. The demo runs on a fixed week, so the screens tell one story: the lighthouse release at 15:00 on Wednesday 23 December, which the hero's running order also shows. To retake them, in the app repo run `sh demo/run.sh before`, then here `node scripts/capture-app-screens.mjs`; then `sh demo/run.sh after` there and the capture again here (it takes each stage's screens); then `pnpm test:update`.
- The site shows no testimonials, customer counts, prices or dates of future releases.

More detail:
- `PRODUCT.md`: audiences, purpose, rules and brand.
- `DESIGN.md`: the visual system.
- `docs/`: the plan, site brief, copy draft and content inventory.

## Contact

[contact@facelessmgr.com](mailto:contact@facelessmgr.com)
