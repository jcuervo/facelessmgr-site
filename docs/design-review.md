# Design review: critique and audit, 21 December 2026

Impeccable critique (design review plus detector and browser evidence, run separately) and technical audit of the
built site: Home, Features, How it's built. Read-only runs; the findings were checked in a browser before they were
listed here. Reports were not saved to Impeccable's storage.

- Critique: **19/28** (68%, Acceptable; heuristics 7, 9 and 10 not applicable to a static Persuade/Read site).
- Audit: **15/20** (Good). Accessibility 3, Performance 4, Theming 3, Responsive 2, Implementation integrity 3.
- Not covered: Safari (no WebKit in Playwright on this machine).

Decisions (owner, 21 Dec): fix the P1s and the layout bugs first; use the app's words for release states; make the
demo data fit the "follow the 15:00 release" story rather than dropping it.

Status: **Done**, **Partly done**, **In progress** (the current pass), **Pending** (not started), **Deferred** (waits on a feature that is off), **Won't do** (with the reason).
IDs: F = design review, A = audit (only where the design review had no matching finding).

## Findings

| ID | P | Where | What | Fix | Status |
|---|---|---|---|---|---|
| F1 | P1 | Home, Approve step (`index.astro` step `li`s, `Screen.astro` title bar) | Page scrolls sideways on phones (72px at 390, 142px at 320): fails WCAG 1.4.10 Reflow. The step grids have no shrinkable column, so the screen's one-line title sets the width | `grid-cols-[minmax(0,1fr)]` on each step; reflow test | Done |
| A2 | P1 | Home hero rundown, 1024–1180px (`index.astro` hero grid, `Rundown.astro` rows) | Title column shrinks to 0–30px, titles run under the chips, "Missed" chip clipped, tally dot squashed | Rundown rows sized by its own width (container query); two-column hero from xl; `shrink-0` on the dot | Done |
| F3 | P1 | Home, "How a release goes out" | "Follow the 15:00 release" is contradicted by the screens (different dates, states and channel) | Demo on a fixed week; the lighthouse 15:00 release in every screen; hero rows mirror the demo's day | Done |
| F4 | P2 | Hero rundown header | "Thu 18 Dec" is a Friday | Date follows F3 (Wed 23 Dec) | Done |
| F5 | P2 | Rundown chips, step slots vs the app screens | Two vocabularies: Needs you / Approved / Published vs To approve / Scheduled / Published | Use the app's words; keep the site's colours | Done |
| F2 | P2 | How it's built, architecture diagram (`lg:-mr-40`) | Overflows by 120px at 1024; the last node is cut off | Bound the overhang to the free gutter | Done |
| A5 | P2 | Home, Approve band | No side padding: text sits flush on the tinted band (phones and desktop) | Inline padding with a matching negative margin | Done |
| A4 | P2 | Rundown, Features legend, diagram | Break at a 125–150% default text size | `minmax(0,…)` tracks, container query; reflow test at 125% | Done |
| F27 | P3 | Header nav links | Tap areas about 19–24px tall (pass WCAG 2.5.8 by spacing, under 44px) | Vertical padding with negative margin | Done |
| F6 | P2 | App screens | Internal IDs show: `long-youtube`, `reel-1`, "(code 6000)" | Hide in capture, or human labels in the demo | Done: the capture script leaves the app's release keys and error code out of the screens; nothing else is changed |
| F9 | P2 | Home "Join the waitlist" buttons | Look like sign-up but open the mail app, without saying so | "Join the waitlist by e-mail" and/or the mail icon | Deferred: waitlist off (owner, 22 Dec); apply before turning it back on |
| F10 | P2 | Home hero actions | No plain address to copy if mailto does nothing | "or write to contact@facelessmgr.com" under the buttons | Deferred: waitlist off (owner, 22 Dec); the address stays in the footer |
| F11 | P2 | How it's built, end | No next step for either audience | Closing line: write in, LinkedIn, waitlist link | Done: ends with a link to Features; no byline or waitlist (owner, 22 Dec) |
| F13 | P2 | Features and How it's built section indexes | No sign of the current section; no way back on phones | Small script to set `aria-current`; "Sections" link on phones | Done: the index marks the section being read; on phones a "Jump to section" bar stays at the top |
| F14 | P2 | Features, In use rows | Legend promises a first-seen date; some rows have none | Add dates from FEATURES.md, or soften the legend | Done: legend softened; FEATURES.md has no date for those rows |
| F16 | P2 | Features legend on phones | Fixed 7.5rem column squeezes the Built definition to 5 lines | One column on phones | Done |
| F18 | P2 | Home closing waitlist panel | The quietest block at the peak-end moment | A final rundown row "Your channel · NEEDS YOU" with the action, or button under the text | Deferred: waitlist off; the panel is hidden |
| F20 | P2 | Home phone first viewport | 7-line lede pushes the proof below the fold | Smaller, shorter lede on phones | Done: shorter lede at every width, smaller with tighter spacing on phones; the first running order row shows at 390 x 844 |
| F26 | P2 | How it's built diagram | The approval gate, the thesis, is only a bold bullet | Draw the gate as its own node with the Approved / Missed fork | Done: the gate is its own step, forking to Approved and Missed |
| F7 | P3 | Episode screen | "Approve all 3…" label truncated | Capture wider or shorter label | Won't do: not truncated; it is the app's full label, and the "…" means it opens a dialog |
| F8 | P3 | Phone calendar capture | Cropped through a row | Crop at a row or day boundary | Done: phone captures of a list end on a row edge |
| F12 | P3 | How it's built end byline | Repeats the footer byline | Remove or replace with F11 | Done: byline is in the footer only (owner, 22 Dec) |
| F15 | P3 | Features rows | Ragged date column | Date on the chip's line | Done: chip and date on one line, in a left-aligned column |
| F16b | P3 | Features index on phones | Nine wrapping pills before content | `<details>` "Jump to section", or none on phones | Done: the pills are now the "Jump to section" bar |
| F17 | P3 | Home waitlist panel | `rounded-xl` (12px) is outside the 4/6/8px radii | `rounded-lg` | Done (the panel itself is hidden while the waitlist is off) |
| F19 | P3 | Hero status line | "…yet. · Have an account? Sign in" reads oddly | "…not open to other users yet. Already using it? Sign in." | Done |
| F21 | P3 | Rundown animation | The two chip words overlap mid-crossfade | Sequence the fade | Done: one chip leaves before the next arrives |
| F22 | P3 | Rundown animation | The 18:00 row flips state, not the 15:00 one the page follows | Animate the 15:00 row through its states | Done: the 15:00 row alone goes To approve → Scheduled → Published |
| F23 | P3 | Diagram, Calendar node | No connector to the app | Dashed connector on md+ | Done |
| F24 | P3 | Diagram on phones | Calendar reads as a step after publishing | Order it before the app on phones | Done: on phones Calendar sits beside Drive, both leading into the app |
| F25 | P3 | Diagram caption vs arrows | Caption says the toolkit sends details to the app; no arrow | Add the path or reword | Done: toolkit node and caption reworded |
| F28 | P3 | Home "Where it publishes" field tags | Look clickable; style not in DESIGN.md | Plain muted text or a row list | Done: plain sentences |
| A7 | P3 | DESIGN.md vs code | 0.9375rem and 0.875rem type steps and the 12px radius are undocumented (29 detector advisories) | Record them in DESIGN.md (see F17) | Done: type steps recorded; no 12px radius left |
| A8 | P3 | `Screen.astro` shadow | Literal colour; vanishes in dark | `--c-shadow` token, stronger in dark | Done: `--c-shadow` |
| A9 | P3 | Rundown caption | Describes five rows; phones show three | Count-neutral caption or visually-hidden rows | Done |

## Checked and not issues

- "Overused font: Inter" on every page: Inter is the pinned brand font.
- "Cramped padding" on the row frames, chip "black border", Tailwind's default `.shadow` colour, `border-t-2` on a
  rounded element: false positives (verified in the browser).
- Contrast passes in light and dark, including on the tinted bands; the one 4.45:1 case is the outgoing chip during
  the hero animation, hidden from screen readers.
- Focus, tab order, landmarks, headings and alt text are sound; no layout shift; phones download about 300 KB of
  screens over a full scroll, and only their own variant.

## What worked well (keep)

- The running order as evidence, not decoration: a word on every chip, a Missed row that stays missed.
- Real screens handled honestly: "Made-up data" tag and alt text; phones get the app's phone layout.
- The claims discipline made visible: In use with dates vs Built, "Stays by hand", nothing promised.

## What was done (21 December 2026)

- **Layout (F1, A2, F2, A4, A5, F27):** every grid track that held content got a `minmax(0, …)` floor; the running
  order lays out by its own width (container query at 30rem) instead of the window's; the How it's built diagram
  overhangs only into free space; the Approve band has side padding with a matching negative margin; nav links have a
  44px tap area. New tests: no sideways scrolling on any page at 320–1440px and at 125% and 150% text size, and no
  running-order chip outside its frame at 1024–1280px.
- **Story (F3, F4, F5, A9):** the app's demo runs on a fixed week (Monday 21 and Wednesday 23 December 2026, both
  channels in London) in two stages, before approval and after the release went public. Every screen on Home shows
  the lighthouse release at 15:00 on Wednesday 23 December; the Publish step shows the same episode page Published.
  The hero running order is that Wednesday, in the app's words (To approve, Scheduled, Published, Missed), and its
  caption no longer counts rows.

# Second review, 22 December 2026

Critique (design review and detector run separately) and technical audit of Home, Features, How it's built and Privacy,
after the first round's fixes. Not saved to Impeccable's storage. IDs: G, so they don't clash with the first round's F and A.

- Critique: **25/36** (69%, Acceptable; Good starts at 70%). First round 19/28 (68%): a different set of heuristics was scored, so compare
  the percentages with care. Scores: status 3, real-world match 3, control 3, consistency 3, error prevention n/a,
  recognition 3, flexibility 3, minimalist 3, error recovery 1 (no 404 page), help 3.
- Audit: **17/20** (Good; was 15/20). Accessibility 3, Performance 4, Theming 4, Responsive 3, Implementation integrity 3.
- Not covered: Safari, Firefox, screen readers, real phones, and what Cloudflare serves.

| ID | P | Where | What | Fix | Status |
|---|---|---|---|---|---|
| G1 | P1 | /features header, `features.astro` | From 1024 to about 1180px the legend squeezes to a sliver (86px of text at 1024) and pushes the heading to y=512 | Keep the header stacked until xl; align to the top | Done: stacked until 1280px |
| G2 | P2 | Home, end of page | With the waitlist off the page stops on the by-hand list: no closing line, no next step | A short close from approved copy, linking to Features and How it's built | Done: a closing band with the rule and both links, while the waitlist is off |
| G3 | P2 | Home hero | Nothing in the page's body leads to How it's built, the page meant for the portfolio audience | Secondary hero button "How it's built" | Done |
| G4 | P2 | Whole site | No 404 page of our own | `404.astro` with links to Home and Features | Done: `404.astro`; check that Cloudflare serves it (M5) |
| G5 | P2 | Home screens, 768 to about 1100px | Desktop captures shrink to 50-64% at 768, too small to read | Phone or tighter captures up to about 1024 | Done: phone captures beside the text below 1024px; full-width captures from 1024 to 1280px |
| G6 | P2 | Home hero on phones | The 15:00 row changes state around the fold and finishes in about 3 seconds, so most phone visitors miss it | Start it when the row comes into view; final state as the fallback | Done |
| G7 | P2 | Home step 1; Features | "The production toolkit" is not explained | "the owner's own production toolkit" (PRODUCT.md's phrase) | Done: "its owner's own production toolkit" |
| G8 | P2 | How it's built on phones, platform limits | In use / Built chips stretch across the row (308px) and look like empty fields | `justify-self-start` | Done |
| G9 | P2 | All pages on phones, text size 200% | Home scrolls sideways by 109px, the others by 28px; some Features rows and diagram boxes clip text. At 150% only one diagram box is affected (21px) | Let the header and rows wrap; `overflow-wrap`; diagram in one column at large text | Done: test at a 200% default text size on every page |
| G10 | P2 | Dependencies | Astro 6.4.8 and its image library have published advisories (1 critical, 3 high). The affected parts (image optimizer, server rendering) are not used by this static site, but the fixes are only in Astro 7 | Upgrade to Astro 7 with M5; needs Node 22.23 or later | Done 22 Dec: Astro 7.5.2; 3 moderate advisories left, in a build-time SVG tool |
| G11 | P3 | /features intro | Does not say how many are In use (26) and Built (20) | Print the counts in the legend | Done |
| G12 | P3 | Hero vs screens; Home vs Features | Titles in two letter cases; the by-hand list worded two ways | Match the app's title case; share one list | Done |
| G13 | P3 (P2 at launch) | Shared head | No share image, so a LinkedIn link has no picture of ours | One 1200x630 image; already in PLAN.md M5 | Done 22 Dec: `public/share.png` |
| G14 | P3 | Home Overview screen on phones | Cut mid-row | End on a row edge, as the other lists do | Done |
| G15 | P3 | How it's built diagram | Text says release details go straight to the app; the only arrow goes to Drive | Label the arrow "files", or draw the second path | Done: the Drive arrows say "files" |
| G16 | P3 | Footer links on phones | 19px tall (pass WCAG 2.5.8 by spacing) | Same padding as the header links | Done |
| G17 | P3 | Lists and definitions | Single-word last lines: `text-wrap: pretty` covers only `p` | Add `li, dd` | Done |

Checked and fine: no layout shift; largest text painted within about 0.15 s locally; a phone downloads about 155-170 KB on the inner
pages and 360 KB on Home over a full scroll (uncompressed); lowest text contrast 4.71:1 light, 5.2:1 dark; no axe violations; focus never hidden by the
phone bar; WCAG text spacing causes no loss except shortened screen titles. Detector: Inter "overused" is a false
positive (brand font); its type-size advisories read only DESIGN.md's front matter, and the text documents the sizes.

# Polish pass, 22 December 2026

Impeccable `polish` over all six pages (Home, Features, How it's built, Privacy, Terms, 404) in light and dark at 320 to 1440px,
plus keyboard focus, high-contrast mode and print. Not a rescore. The owner checked Safari, a real phone and the LinkedIn preview the same day.

| ID | P | Where | What | Fix | Status |
|---|---|---|---|---|---|
| H1 | P2 | Home hero, 1024 to 1279px | The running order squeezed to 288px at 1024: a tall strip beside an empty area | Stack the hero until 1280px, text at most 46rem wide | Done, with a test |
| H2 | P2 | Primary button, high-contrast mode | Loses its shape, so the secondary button looks more important | A transparent border, which that mode draws | Done |
| H3 | P3 | Running order header on phones | The date breaks mid-way ("Wed / 23 Dec") | The date stays whole; tighter letter spacing in a narrow frame | Done, with a test |
| H4 | P3 | Footer | The date breaks mid-way; links lack the header's hover underline and current-page mark | Same states as the header | Done, with a test |
| H5 | P3 | Episode screens on phones and tablets | Title bar cut off ("Episode · The Lighthouse T…") | "Episode · Lantern Atlas"; the episode's title shows just below | Done |
| H6 | P3 | Section index, desktop | Text sits 10px off the page's left edge | Aligned to the edge | Done |
| H7 | P3 | Buttons | No pressed state | Move down 1px | Done |
| H8 | P3 | Read pages, print | The "Jump to section" bar prints | Hidden in print | Done |

# Third review, 22 December 2026 (rescore after launch)

Critique (design review and detector run separately, neither seeing the other) and technical audit of the live site, all six pages,
after the polish pass. Not saved to Impeccable's storage. IDs: J. The review was read-only; fixes followed the same day, with the wording approved by the owner.

- Critique: **25/36** (69%, Acceptable; Good starts at 70%). Second round: 25/36. Scores: status 3, real-world match 2, control 3,
  consistency 3, error prevention 3, recognition 3, flexibility n/a, minimalist 3, error recovery 3, help 2.
- Audit: **18/20** (Excellent; was 17/20). Accessibility 3, Performance 4, Theming 4, Responsive 4, Implementation integrity 3.
- Not covered: Firefox, screen readers, slow connections. The owner checked Safari and a real phone before the polish pass.

| ID | P | Where | What | Fix | Status |
|---|---|---|---|---|---|
| J1 | P1 | Home, Push step; Features, first row | Does not say in plain words how episodes get in; "Push" and "its owner's own production toolkit" are the builder's words, and that there is no upload form is only on How it's built | Name the step plainly and state the limit there | Done: the step is "Arrive", and says there is no upload form |
| J2 | P2 | Home, Approve step | "Never uploaded" against the Overview screen's "Approve it to publish now" and the terms (a late approval publishes at once) | "Stays unpublished until you act"; late approval has no row in FEATURES.md, so confirm it first | Partly done; late approval handed to the app's session (22 Dec). Until it is Seen, Home says only that nothing is published until you act |
| J3 | P2 | Home hero animation | The release goes from To approve to Published with no sign of a person | Show the approval between the states | Done: "Approved by you" between To approve and Scheduled, with a test that no chip covers the title |
| J4 | P2 | Home, Approve screen | The text promises the description and the video; the screen shows the description collapsed and a Watch on Drive button | Retake with that section open, or reword | Done: reworded, and the screen shows the description and files |
| J5 | P2 | Home | Nothing about the daily YouTube and Facebook figures, which are Seen and cleared for Home | One sentence | Done: one sentence under Where it publishes |
| J6 | P2 | How it's built | Promises "what I learned" but gives facts, not decisions | Two or three short decisions with their cost; the owner supplies the reasons | Done: "What I chose, and what I learned" |
| J7 | P2 | Home, close | Repeats the hero and its two links, with primary and secondary swapped | End on something new, one next step | Done: ends on what is proven and what is not yet; the same primary button as the hero |
| J8 | P2 | How it's built, end | No invitation to write, for a client who is interested | "Questions? Write to contact@facelessmgr.com" | Done |
| J9 | P3 | Features, end | Stops with no link onward | Link to How it's built | Pending |
| J10 | P3 | Home, Approve and Publish screens | Show the Hold and Numbers buttons, which are Built only | Accept, or crop | Pending; in the hand-off to the app's session |
| J11 | P3 | Home, Features | "Item" is never defined | "A task in Needs you", once | Pending |
| J12 | P3 | Features notes | "Seen" is the internal label | "Tried with a real upload" and the like | Pending |
| J13 | P3 | Features legend | Scrolls away on a long page | One-line key per section, or a clearer chip | Pending |
| J14 | P3 | Home, 768 to 1023px | Short text beside tall screens leaves empty columns | Shorter captures, or text that sticks | Pending |
| J15 | P3 | Home, Publish screen | Nearly the same as the Approve one | Crop to the changed row | Pending |
| J16 | P3 | Section index | Blank until the first heading passes | Default to the first section | Done |
| J17 | P3 | By hand chips | Blue on the site, grey in the app's screens | Align, or accept | Pending; in the hand-off to the app's session |
| J18 | P3 | How it's built diagram | "Approved" is not a state used elsewhere | "Scheduled", or plain text | Pending |
| J19 | P3 | 404 | The red Missed chip breaks DESIGN.md's Lamp Rule (found by both the review and the detector) | Remove it | Done: removed |
| J20 | P3 | Privacy intro | "No analytics scripts" (the app) sits right above "Web Analytics counts visits" (the site) | Give the website part its own heading and index entry | Pending |
| J21 | P3 | Privacy, YouTube access | Lists reading and answering comments; FEATURES.md has the comment inbox as not built | Not built (owner, 22 Dec): take the use out of the policy | Done: taken out of the policy; the app's session checks what Google was told |
| J22 | P3 | Privacy, YouTube numbers | One very long bullet | Split it | Pending |
| J23 | P3 | How it's built diagram | The release details' path from toolkit to app has no arrow | Draw it | Pending |
| J24 | P3 | How it's built, free tiers | Sentence mixes a clause with nouns | Rewrite | Pending |
| J25 | P3 | How it's built, this site | Does not link the public code | Link it | Pending |
| J26 | P3 | Overview screen's alt text | Says two approvals; the screen shows three | Correct it | Done |
| J27 | P3 | Overview screen on phones | Shows no approval, and the alt text describes parts that are not there | New crop, and alt text true of both | Partly done: the alt text is true of both; the crop is unchanged |
| J28 | P3 | Hero against the screens | The screens are from two days earlier, and nothing says so | A few words in the steps' introduction | Pending |
| J29 | P3 | Byline link; hero Sign in, phones | 19px tall (allowed: links in text) | More padding | Pending |
| J30 | P3 | Privacy intro, desktop | Second paragraph runs about 90 characters a line (detector) | Limit its width | Done |
| J31 | P3 | DESIGN.md | The 2.25rem small-phone heading and the policy pages' 17px text are not listed | List them | Done |

Checked and fine: no WCAG A or AA violations; lowest contrast 4.71:1 light, 5.0:1 dark; no layout shift; no sideways scrolling at 320px or
with WCAG text spacing; largest content painted in about 0.1 to 0.5 s from the owner's machine. Detector: Inter "overused" is the brand font, and 50 of its
51 type-size notes are sizes DESIGN.md lists in its text.
