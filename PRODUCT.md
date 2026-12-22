# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 + Tailwind v4, static output, hosted on Cloudflare Workers static files, deployed from the public GitHub repo `facelessmgr-site` on push. Tailwind Plus HTML components may be used (Tailwind Plus Elements for menus and dialogs); no React islands. No client JavaScript unless something needs it. Tests: Playwright (smoke, axe accessibility, screenshot comparisons). Owner, 2026-12-21.

## Users

This site is the showcase for **Faceless Manager**, served on facelessmgr.com. The app itself is at app.facelessmgr.com and is not part of this repo. Two audiences, served by one site, product story first:

- **Possible customers:** people who run faceless YouTube and Facebook channels. They want to know what the app does and whether it would fit their own publishing. The job is to see it clearly. The e-mail waitlist is off since 2026-12-22 (owner).
- **Portfolio audience:** clients and LinkedIn contacts judging the owner as a builder. They want to see what the app does, how it is built and the judgment behind it. They are served by a "How it's built" page.

## Product Purpose

Show Faceless Manager as a product; measuring interest in a later version open to other users is paused while the waitlist is off. The site shows and explains; it does not sell sign-ups yet. Success: a visitor understands the approve-then-publish flow in a minute.

What the app does: it publishes finished episodes to YouTube and Facebook on their Google Calendar schedule, after a person approves them, so scheduled publishing needs little handwork without anything going public unseen.

## Positioning

Nothing goes public without a person's approval. An unapproved release is reported as missed at its time; it is never published anyway.

## Operating Context

Visitors arrive from LinkedIn, direct links and search, on desktop and phone. The links the site needs:
- Sign in: https://app.facelessmgr.com/login
- Privacy: `/privacy` on this site (owner, 2026-12-22), the app's policy word for word, plus a paragraph about this website. The app's own address, https://app.facelessmgr.com/privacy, redirects here (app repo PR #55, once deployed). The site itself has no forms; Cloudflare adds its Web Analytics (no cookies) and Bot Fight Mode (one cookie, `cf_clearance`), both kept on by the owner and named on the page. When the app's text changes, change `src/pages/privacy.astro` with it.
- Terms: `/terms` on this site, for the app and the website. YouTube requires the sentence that users agree to the YouTube Terms of Service; keep it. It replaces https://jcuervo.github.io/terms.html, which covers only that site.
- Contact: contact@facelessmgr.com (footer). The mailto waitlist is built but off since 2026-12-22 (owner); switch: `waitlistOpen` in `src/data/site.ts`.

Google will later want a home page on this domain that links to the privacy policy before the app leaves testing mode; this site is that page.

## Capabilities and Constraints

What the app does: **`~/Desktop/FacelessManager/FEATURES.md` is the source of truth**, with each feature marked **Seen** (used for real on a live channel, with a date) or **Built** (tested with simulated platform answers, not yet seen on the real platform). Seen features are stated plainly; Built ones are claimed only as built, or left off the Home page. The site's own mapping: `docs/content-inventory.md`. In short, as of 2026-12-21:
- Seen: the approval gate and missed reports; push from the owner's toolkit to Drive; re-approval after a changed push; Google Calendar as the schedule; the episode page before approving; "Approve all"; YouTube long-form and Shorts with their metadata; Facebook Reels and longer Page videos with captions and AI label; daily per-video figures; "Needs you", Done/Dismiss/Undo, red badge; e-mail notices; several channels; Operations page; light/dark and phone; live on free tiers.
- Built: hold during and after upload, YouTube captions and playlist, the hourly went-live check, resumable uploads, the Facebook first comment, the Numbers pages, regular users.
- By hand (the platforms offer no way): pinning comments, end screens, Test & Compare, a Short's related video, Posts; each raised as an item with a link.

Not built, never shown as if it were: the comment inbox, the MCP server for AI tools, public sign-up, a second account, billing. Instagram and TikTok were dropped (owner, 2026-12-14): not listed at all, not even as "coming soon".

The toolkit: mentioned as where episodes come from ("a push from the owner's own production toolkit"), not named as a product, not linked, not offered. Whether it is part of any future offer is undecided.

No promises about dates or prices.

Byline: Richard Gonzales, linking to https://www.linkedin.com/in/chardgonzales/ (owner, 2026-12-21).

## Brand Commitments

- Name: Faceless Manager. Logo for this site: `~/Desktop/faceless_manager_logo_1024.png` (owner, 2026-12-21; black faceless figure in a suit on a transparent ground, so on dark it needs a light disc). The app's own `app/logo.png` and `app/icon.png` are the earlier versions.
- Uses the app's brand: teal accent `#0f7d68` light / `#1abb9c` dark, Inter, colours from the app's DESIGN.md. The site may be moderately more expressive than the deliberately plain app (owner, 2026-12-21); the app itself stays plain.
- Copy is plain and specific, like the app's: it says what happens.
- A "Built by <owner>" byline in the footer only, linking out (owner, 2026-12-22).

## Evidence on Hand

- The live app, publishing the owner's real episodes since 11 Dec 2026 (two real channels).
- Screenshots and a recorded walkthrough will come from a demo mode with made-up channels, still to be built in the app repo. Until then: placeholders clearly marked as such, never real screens.
- No testimonials, customer counts, logos or usage figures. Do not invent any.
- No real channel data (no channel names, figures or e-mail addresses) unless the owner picks some.

## Product Principles

1. **Only real claims.** Every statement maps to a FEATURES.md row, worded as Seen or Built.
2. **Approval is the story.** Lead with the gate: nothing goes public unseen.
3. **Show the product, not adjectives.** Screens and concrete steps over marketing language.
4. **One site, two readers.** The product story first; the builder's judgment on its own page.
5. **Promise nothing about later.** Interest is invited, dates and prices are not given.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard use, visible focus, light and dark from the system setting, nothing told by colour alone.
