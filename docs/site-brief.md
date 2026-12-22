# Site brief (impeccable `shape`, Milestone 2)

_Update, 22 Dec 2026 (owner): the waitlist is off for now (`waitlistOpen` in `src/data/site.ts`) and the byline is in the footer only. Where the text below differs, this line wins._

_Confirmed by the owner, 2026-12-21. Product truth: `PRODUCT.md`. Claims: `docs/content-inventory.md` (source: the app's FEATURES.md). Copy: `docs/copy-draft.md`. The visual world is chosen in Milestone 3; this brief fixes structure, sequence and words only._

## 1. Job and audience
- **Possible customers** (people who run faceless YouTube/Facebook channels) arrive from links and search, wondering whether this would fit how they publish. Home is for them. Mode: **Persuade**.
- **Portfolio readers** (clients, LinkedIn contacts) arrive from the owner's profile, judging the builder. They read Home quickly, then How it's built. Mode: **Read**.
- **Both** use Features to check what is real. Mode: **Read**.

## 2. Outcome and proof
- Primary action: e-mail to join the waitlist (mailto to contact@facelessmgr.com, with a pre-filled subject and short prompts).
- Secondary: open Features; open How it's built; sign in (existing users only, kept quiet).
- Success: a visitor can retell the approve-then-publish flow after one scroll, and interested people e-mail.
- Proof: the app in real use since 11 Dec 2026 on the owner's own channels; screens of the product (from the app's demo mode, placeholders until then); the Seen/Built labels themselves. No testimonials, counts or logos exist and none are invented.
- The product truth no neighbour can claim: an unapproved release is reported as missed and never published anyway.

## 3. Direction (structure only; the visual world comes in Milestone 3)
- **Thesis:** the site follows an episode's path, in the order FEATURES.md is written: push → schedule → approve → publish → what needs you → what stays by hand.
- **Focal moment:** the approval gate. The hero states it, and the "Approve" step is the one that gets the most room and the clearest screen (the episode page).
- **Voice:** product voice on Home and Features ("Faceless Manager publishes…", "you approve…"); first person on How it's built ("I built it to…"). No "we".
- **Anti-goals (owner):** generic SaaS template (gradient hero, three icon cards, "supercharge"), AI hype, overclaiming, and too plain (reading like the app's settings page).
- **Expressiveness:** moderate: the app's brand, with larger type, more space, well-framed screens and a little purposeful motion.

## 4. Pages and sections

**Home** (`/`), Seen features only
1. Hero: the gate in one line, a two-sentence explanation, "Join the waitlist" (primary), "See every feature" (secondary), a quiet sign-in link, a line that it runs the owner's own channels and is not open yet. Screen: Needs you.
2. How it works: four numbered steps (Push, Schedule, Approve, Publish), each with a short paragraph and a screen; Approve is the largest.
3. What needs you comes first: Needs you, the red badge, Done/Dismiss/Undo, e-mail notices.
4. Where it publishes: YouTube and Facebook side by side, then one line on several channels per account.
5. What stays by hand: the steps the platforms do not allow, each raised as an item with a link.
6. Waitlist: honest status, the mailto button.

**Features** (`/features`)
- Intro with the date and the two labels explained ("In use", with the date first seen; "Built", tested with simulated platform answers).
- The FEATURES.md sections in order, each feature a row with its label. Internal names (`manager_push.py`, `publish.md`) reworded for visitors; the toolkit stays unnamed.
- "Stays by hand" at the end. No "Not built" section (owner). Instagram and TikTok appear nowhere.
- Content lives in one data file in this repo, copied from FEATURES.md by hand; the page shows its "as of" date.

**How it's built** (`/how-its-built`), first person
1. Why the gate is the product.
2. The shape of the system (a diagram: toolkit → Drive → app on Cloud Run, Neon, Cloud Scheduler and Tasks → YouTube, Facebook; Google Calendar beside it).
3. Running on free tiers.
4. Working with the platforms' limits (each worded as Seen or Built).
5. Saying only what is true: Seen/Built, "calculated by Faceless Manager", accessibility.
6. Testing, and this site's own stack.
7. Byline.

**Footer** on every page: Features, How it's built, Sign in, Privacy, Terms, This site on GitHub, contact@facelessmgr.com, "Built by [name]".

## 5. States and ranges
- Static pages; no loading or error states except the mailto (no mail app: the address is also shown as text to copy).
- Screens: about six (Needs you, episode page, calendar, YouTube/Facebook release, Operations or a by-hand item). Until demo mode exists, each is a clearly labelled placeholder of the right size.
- Features: about 45 rows in 8 sections; must scan on a phone.

## 6. Interaction and layout (intent)
- One column of story on phones; screens sit beside text on wide screens.
- The four steps read in order on every size; on phones they stack with their screens.
- Features rows: name, then the label; filtering by label is not needed for 45 rows (no client JS).
- Light and dark from the system; nothing told by colour alone (labels are words).

## 7. Constraints and open decisions
- Astro 6 + Tailwind v4, static; Tailwind Plus HTML components; WCAG 2.2 AA; Playwright tests.
- Settled (owner, 2026-12-21): no "Not built" section; the by-hand wording, the channel description, the test count and the internals on How it's built are approved.
- Open: real screens (app demo mode). Byline settled: Richard Gonzales, LinkedIn (owner, 2026-12-21).
