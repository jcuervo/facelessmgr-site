---
name: Faceless Manager (site)
description: Showcase site for Faceless Manager, set as a broadcast running order where nothing airs until it is cleared.
colors:
  canvas: "#f5f7fb"
  surface: "#ffffff"
  sunken: "#f5f6f9"
  line: "#e2e5ea"
  line-strong: "#858e9c"
  ink: "#1e2633"
  body: "#3b4554"
  muted: "#5d6878"
  accent: "#0f7d68"
  accent-hover: "#0b6655"
  on-accent: "#ffffff"
  accent-soft: "#e3f4f0"
  amber: "#a14a08"
  amber-soft: "#fdf3e1"
  red: "#bb2828"
  red-soft: "#fcecec"
  blue: "#0560b6"
  blue-soft: "#e8f1fb"
  disc: "#ffffff"
  canvas-dark: "#0f1623"
  surface-dark: "#1a2332"
  sunken-dark: "#141d2b"
  line-dark: "#2b3545"
  line-strong-dark: "#6c788b"
  ink-dark: "#e6ebf2"
  body-dark: "#c9d2de"
  muted-dark: "#a3adbc"
  accent-dark: "#1abb9c"
  accent-hover-dark: "#3fd0b4"
  on-accent-dark: "#0f1623"
  accent-soft-dark: "#1a3a41"
  amber-dark: "#f5b544"
  amber-soft-dark: "#3a3223"
  red-dark: "#f98a8a"
  red-soft-dark: "#3d2833"
  blue-dark: "#6cb4f0"
  blue-soft-dark: "#1b3350"
  disc-dark: "#e6ebf2"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 4.6vw, 4.625rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Schibsted Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 3.25rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  timecode:
    fontFamily: "Schibsted Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  lede:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
  sample-tag:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  chip: "4px"
  control: "6px"
  frame: "8px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  section: "80px"
  section-wide: "112px"
  container: "1328px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
  chip-published:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  chip-approved:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  chip-needs-you:
    backgroundColor: "{colors.amber-soft}"
    textColor: "{colors.amber}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  chip-missed:
    backgroundColor: "{colors.red-soft}"
    textColor: "{colors.red}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  chip-by-hand:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  chip-neutral:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "6.4px 10.4px"
  frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.frame}"
  rundown-row-live:
    backgroundColor: "{colors.accent-soft}"
    padding: "16px 24px"
---

# Design System: Faceless Manager (site)

## Overview

**Creative North Star: "The Running Order"**

The site is set like a broadcast rundown: every release has a slot, a time and a status, and nothing airs until it is cleared. Pages are built from rows, not cards: thin rules between items, a tabular timecode at the left, a status chip that always says its state in a word at the right. The app's slate is the studio ground, brand teal is the on-air tally, and amber and red are kept for what waits on a person and what was missed.

Home persuades; Features and How it's built read. They share one system and differ only in volume: Home gives a signature step (Approve) a teal-ruled band and shows captured app screens, while the Read pages are lists of rows with a sticky section index. Product screens are captures of the app's local demo with made-up channels and carry a "Made-up data" tag.

The world refuses the category's split hero with a screenshot in a browser frame, icon cards, gradients and glow. Light and dark follow the system setting; there is no toggle.

**Key Characteristics:**
- Rows divided by 1px rules inside an 8px-radius frame, not floating cards.
- Tabular timecodes in Schibsted Grotesk Bold as the left column of every schedule.
- Uppercase status chips with a 1px border in their own colour, always carrying a word.
- One teal tally: the solid fill belongs to the primary action and the Published state.
- Flat surfaces; the only shadow sits under app screens.

## Colors

A cool slate studio with one teal tally light and two warning lamps; every hue except teal means a state.

### Primary
- **Tally Teal** (accent, #0f7d68 light / #1abb9c dark): the primary button, links inside running text, the Published chip fill, Scheduled and In use chip outlines, the tally dot in the rundown header, the accented words of the hero headline, focus rings and text selection. Hover deepens in light (#0b6655) and brightens in dark (#3fd0b4).
- **On-Air Wash** (accent-soft, #e3f4f0 / #1a3a41): the ground of the live rundown row, the Approve step band (at 50%), and the live rundown row.

### Tertiary
- **Waiting Amber** (amber, #a14a08 / #f5b544, on amber-soft): To approve only.
- **Missed Red** (red, #bb2828 / #f98a8a, on red-soft): Missed, failed or disconnected; the Missed chip beside the Approve step.
- **Hand Blue** (blue, #0560b6 / #6cb4f0, on blue-soft): By hand items, steps the platforms give no way into. This differs from the app, where blue means approved; on the site, approved is teal.

### Neutral
- **Studio Slate** (canvas, #f5f7fb / #0f1623): the page ground.
- **Card White** (surface, #ffffff / #1a2332): frames, alternating full-width section bands, the waitlist panel.
- **Recess** (sunken, #f5f6f9 / #141d2b): screen title bars and neutral field tags.
- **Rule** (line, #e2e5ea / #2b3545): every divider, frame border and section rule.
- **Control Edge** (line-strong, #858e9c / #6c788b): the outline button, the step slot's top rule, diagram arrows.
- **Ink** (ink, #1e2633 / #e6ebf2): headings, titles, timecodes.
- **Body** (body, #3b4554 / #c9d2de): running text.
- **Muted** (muted, #5d6878 / #a3adbc): metadata, nav links at rest, labels, the Sample tag.
- **Logo Disc** (disc, #ffffff / #e6ebf2): the circle behind the black logo figure, so it reads in dark.

### Named Rules
**The Tally Rule.** Teal is the on-air light, not decoration: it marks the one action to take, a state that is cleared, or the item that is live. A solid teal fill appears only on the primary button and the Published chip (the app's own teal inside captured screens is the app's, not the site's).

**The Lamp Rule.** Amber means a person is needed; red means it was missed or broke; blue means it stays by hand. None of them appears without that meaning and a word beside it.

## Typography

**Display Font:** Schibsted Grotesk (Black 900 and ExtraBold 800 for headings, Bold 700 for timecodes), self-hosted, falling back to Inter. Heavy, tight and newsroom-plain: the voice of a slate on a studio wall.
**Body Font:** Inter (400 to 700), self-hosted, the app's own face, for text, buttons, navigation, labels and chips.

### Hierarchy
- **Display** (Schibsted 900, clamp 2.75rem to 4.625rem on Home, clamp 2.5rem to 4rem on Read pages, 2.25rem below 320px so words stay whole at large text sizes, line-height 0.98, -0.025em): one h1 per page, balanced wrap.
- **Headline** (Schibsted 900, clamp 2rem to 3.25rem, 1.02, -0.02em): section h2 on Home and the waitlist close.
- **Title** (Schibsted 800, 1.375rem, 1.15, -0.01em; 1.625rem to 1.75rem where it heads a Read-page section or the Approve step): h3.
- **Timecode** (Schibsted 700, 1.375rem to 1.5rem, tabular figures): rundown and step-slot times.
- **Lede** (Inter 400, 1.125rem to 1.1875rem, 1.6, body colour): the paragraph under a display heading.
- **Body** (Inter 400, 1rem, 1.6; 1.0625rem at 1.7 on How it's built and the policy pages, held to 64ch): running text, pretty wrap.
- **Small** (Inter 400 to 600, 0.9375rem): notes, captions, section indexes, header and footer links, the diagram.
- **Fine** (Inter 400, 0.875rem): a rundown row's channel line and the dates beside In use chips.
- **Label** (Inter 700, 0.8125rem, +0.08em, uppercase): status chips and the rundown header line (+0.12em).
- **Sample tag** (Inter 700, 0.75rem, +0.14em, uppercase, muted): the "Sample" mark on the rundown and "Made-up data" on app screens.

**The Two Voices Rule.** Schibsted Grotesk speaks only in headings, the wordmark and timecodes; everything a visitor reads or clicks is Inter.

## Layout

A centred container of 1328px with 20px gutters on phones and 40px from 640px. Sections run 80px top and bottom, 112px from 1024px, and alternate between the canvas and full-width surface bands bounded by 1px rules. The Home hero is a two-column grid from 1280px (a column of at most 600px for the text, the rundown filling the rest) that stacks below with the rundown at full width under the text (at most 46rem wide), so its rows keep their status column from 768px. Steps are two columns from 1280px (a 9rem step slot, then the text at most 40rem wide over the app screen at most 1072px, so captures show close to 1:1); from 1024px the slot sits above and the capture runs the full width; from 768px the text sits beside a phone-sized capture (22rem), which every width below 1024px gets; Approve keeps the same columns on its teal-ruled band. Needs you sets its heading beside its text and, below, the whole Overview window (menu included) across the container: the one screen that shows the app whole. Read pages pair a 14rem sticky section index with the content. Breakpoints are Tailwind's defaults (640, 768, 1024px). Rows use 16px vertical and 20 to 24px horizontal padding. Every grid track that holds content has a `minmax(0, …)` floor, so nowrap content (chips, truncated titles) never sets a page's width; tests check that no page scrolls sideways at 320–1440px or at 125% and 150% text size. The Approve band bleeds into the page gutter with matching padding. Nav links carry a 44px tap area through vertical padding and an equal negative margin.

## Elevation & Depth

Flat. Depth comes from tonal layering (canvas, surface, sunken) and 1px rules, never from shadow, with one exception.

**Shadow Vocabulary**
- **sample-lift** (`0 18px 40px -24px var(--c-shadow)`; `rgb(15 22 35 / 0.35)` in light, `rgb(0 0 0 / 0.8)` in dark): under app screens only, so they read as screens placed on the page.

**The No Glow Rule.** No gradients, glows or blurred backgrounds anywhere; the tally dot blinks, it does not glow.

## Shapes

Small, even radii: 4px for chips and calendar events; 6px for buttons and nav links; 8px for frames and the architecture diagram's nodes. Full circles only for the logo disc, and the tally dot. Borders are 1px in line colour; emphasis uses 2px (the step slot's top rule in line-strong, the Approve band and the diagram's gate node in teal). A dashed border marks something absent or outside the app: the byline placeholder and the Calendar node.

## Components

### Buttons
Plain and tall, Inter Semibold 1.0625rem, 52px minimum height, 24px side padding, 6px radius, 8px gap to an optional trailing arrow icon.
- **Primary:** tally teal fill, on-accent text; hover deepens. One per group: in the hero, See every feature while the waitlist is off, Join the waitlist when it is on; in Home's close, See every feature again.
- **Secondary:** transparent with a 1px line-strong border and ink text; hover turns the border ink and fills with surface.
- **Pressed:** the button moves down 1px. Both carry a 1px border (transparent on the primary), so the primary keeps its shape in high-contrast mode.
- **Focus:** a 3px teal outline offset 3px (global). Transitions run 0.2s on the expo-out curve.

### Status chips
The signature of the world. Inline-flex, Inter Bold 0.8125rem uppercase at +0.08em, 6.4px by 10.4px padding, 4px radius, a 1px border in currentColor, never wrapping. Words for a release's state are the app's own: To approve, Scheduled, Published, Missed. Variants: Published (solid teal, on-accent text), Scheduled / In use (teal outline), To approve (amber on amber-soft), Missed / Connection (red on red-soft), By hand (blue on blue-soft), Received / On calendar / Built (muted outline).

### Running order (signature)
A frame with a header line (tally dot, "Running order · day" label, Sample tag) over an ordered list of rows: timecode column (4.25rem, 5.5rem when the rundown is 30rem wide or more), title over muted "Channel · Platform", status chip right-aligned at that width and under the title below it. The rows lay out by the rundown's own width (container query), not the window's. It shows the app demo's day, Wednesday 23 December, just after 15:00, so it matches the screens further down. The live 15:00 row sits on the on-air wash. It plays once, when the 15:00 row comes into view: the 15:00 row goes To approve, Approved by you, Scheduled, Published, so a person is seen to act, each chip leaving before the next arrives, and its wash fades in on Published; every other row stays as it is; the tally dot blinks four times. Under reduced motion the final state shows at once. Phones show three of the five rows (Missed, the live row and a scheduled one).

### Step slot
The rundown slot carried through the steps: a 2px line-strong top rule (a 1px top and bottom rule on phones), the 15:00 timecode, and the chips the release passes through, joined by the muted SVG arrow (turned downward on desktop, where the chips stack). The visual slot is hidden from assistive tech and replaced by one spoken sentence ("The 15:00 release: to approve, then scheduled.").

### Frame and row lists
The default container: surface, 1px line border, 8px radius, clipped, rows divided by 1px rules. Features, By hand lists, the platform limits list and the chip legend all use it.

### App screens
A frame with sample-lift and a sunken title bar (screen name in muted Inter Semibold 0.8125rem, truncated; "Made-up data" tag right) over a capture of the app: the whole Overview window, or one region cropped inside the app's own card border so the frame is the only border. Below 768px the page serves the app's own phone layout; above, the desktop capture; light or dark follows the visitor. Captures come from the app's local demo (made-up channels, offline) through scripts/capture-app-screens.mjs, and each alt text says the data is made up.

### Navigation
A header row bounded below by a rule: the logo on a 40px disc with the wordmark in Schibsted 900 at 1.375rem, then Inter links in muted that turn ink and underline on hover; the current page is Semibold ink with `aria-current`. The footer repeats the wordmark, the byline and the as-of date, with links in the same states as the header, the current page included.

### Architecture diagram
On How it's built: toolkit, Drive and the app in a row with Calendar (dashed) leading in from the other side, then the approval gate across the full width (2px teal border, on-air wash), forking into an Approved and a Missed outcome, each with its chip. On phones Drive and Calendar sit side by side above the app. Arrows are hidden from assistive tech; the list order and the chips carry the meaning.

### Home's close
A frame-radius panel with the 2px teal border and on-air wash of the gate, saying how many features are in use and how many are only built (counted from `src/data/features.ts`), with two buttons (Features, How it's built). Shown while the waitlist is off.

### Section index
On the Read pages (`SectionIndex.astro`). From 1024px, a sticky list beside the text; below, a 48px canvas bar with 1px rules that sticks to the top, reads "Jump to section" with the current section (the first one at the top of the page) in muted at the right, and opens a surface panel over the page. The section being read is Semibold ink with `aria-current`, on surface in the desktop list.

## Do's and Don'ts

### Do:
- **Do** set every schedule as rows with a tabular timecode at the left and a worded status chip at the right.
- **Do** keep the solid teal fill (#0f7d68 / #1abb9c) for the primary button and the Published state.
- **Do** give every chip a word; colour is a second signal, never the only one.
- **Do** take every product screen from the app's demo with made-up channels, mark it "Made-up data", and say so in its alt text.
- **Do** use Schibsted Grotesk only for headings, the wordmark and timecodes; Inter for everything else.
- **Do** keep radii to 4px (chips), 6px (controls) and 8px (frames).
- **Do** ship light and dark together from the system setting, and a static final state under reduced motion.

### Don't:
- **Don't** use a split hero with a screenshot in a browser frame, or rows of icon cards.
- **Don't** use gradients, glows or shadows beyond sample-lift.
- **Don't** use amber, red or blue without their meanings (needs you, missed or broken, by hand).
- **Don't** put uppercase labels or eyebrows above headings; uppercase labels belong only to chips, the Sample tag and the rundown header line.
- **Don't** use text glyphs as icons; icons are stroked 24px SVGs at 1.75 weight.
- **Don't** show real channel names, figures or screens.
