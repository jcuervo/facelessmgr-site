# Copy draft v1

_Update, 22 Dec 2026 (owner): the waitlist is off for now (`waitlistOpen` in `src/data/site.ts`) and the byline is in the footer only. Home closes with PRODUCT.md's rule ("Nothing goes public without a person's approval") and links to How it's built and Features; the toolkit is "its owner's own production toolkit". Where the text below differs, this line wins._

_2026-12-21. For the owner's review. Every claim maps to the app's FEATURES.md (state in brackets, to be removed on the site). Structure: `docs/site-brief.md`._

---

## Home

### Hero
**Nothing goes public until you approve it.**

Faceless Manager publishes finished episodes to YouTube and Facebook on their Google Calendar schedule. A release you did not approve is reported as missed, never published anyway. [Seen, 11 Dec on]

[Join the waitlist] [See every feature]

In use on its owner's own channels since December 2026. Not open to other users yet. · Have an account? Sign in [Seen, 11 Dec]

_Screen: Needs you (placeholder)._

### How it works

**1. Push**
Episodes arrive in one push from the production toolkit. Videos, thumbnails, covers and captions go to the channel's Google Drive, with each release's title and description. [Seen, 8 Dec]

**2. Schedule**
Every release goes on the channel's Google Calendar. Move it there and Faceless Manager takes the new time; no later push overwrites it. [Seen, 8 and 20 Dec]

**3. Approve**
Ahead of each release you get an e-mail and an item to approve. The episode page shows the title, description, thumbnails, times and the video itself before you decide. Change something with a new push, and it asks you again: only the version you approved is published. [Seen, 12 and 20 Dec]

**4. Publish**
Approved releases are uploaded to YouTube and Facebook and scheduled for their time. [Seen, 11 and 12 Dec]

_Screens: calendar, episode page (largest), a scheduled release._

### What needs you comes first
Open it and the first thing you see is what is waiting on you: approvals, one row per episode; missed releases; failed uploads; steps to do by hand; connections that stopped working. When something is missed, failed or disconnected, the menu badge turns red. Mark an item done or dismiss it, and undo either. [Seen, 20 Dec]

Approvals, misses and failures also come by e-mail, with a weekly e-mail on top. [Seen, 14 Dec]

_Screen: Needs you with a red badge._

### Where it publishes
**YouTube**
Long-form videos and Shorts, uploaded from Drive and scheduled for their release time. Title, description, tags, category, language, made-for-kids and AI disclosure are set from the release. A Short's description gets the real link to its long-form video. [Seen, 11 and 16 Dec]

**Facebook Page**
Reels up to 90 seconds with a cover, and longer videos, uploaded and scheduled. Captions and the AI label are set for you. [Seen, 12, 14 and 16 Dec]

Several channels in one account, each with its own Calendar, Drive, YouTube and Facebook connections. [Seen, 20 Dec]

### What stays by hand
Some steps have no way in through the platforms: pinning a comment, end screens, YouTube's Test & Compare, a Short's related video, Posts. Faceless Manager raises each one as an item with a link, so it is not forgotten. When YouTube refuses a custom thumbnail, that becomes an item too. [FEATURES "Stays by hand"; thumbnail Seen, 20 Dec; wording approved by the owner, 2026-12-21.]

### Waitlist
**Want it for your channels?**
Faceless Manager runs its owner's channels today and is not open to other users yet. If you would use it, send a short note about your channels. It helps decide what comes next. No dates or prices are promised.

[Join the waitlist] · or write to contact@facelessmgr.com

Mailto: subject "Faceless Manager waitlist"; body:
```
Your channel(s):
Platforms (YouTube, Facebook):
Roughly how many videos a month:
What you would want it to do:
```

---

## Features

**What Faceless Manager does today**
As of 21 December 2026. Each feature is marked:
- **In use**: used for real on a live channel, with the date it was first seen.
- **Built**: built and tested against simulated platform answers, not yet seen on the real platform.

Sections, in order: Getting episodes in · Schedule · Approving · Publishing to YouTube · Publishing to Facebook · Numbers · Needs you and notices · Account, channels and connections · Stays by hand.

Rows: FEATURES.md, reworded for visitors. Examples:
- "Episodes arrive in one push from the production toolkit; files go to the channel's Google Drive." **In use** · 8 Dec
- "A push that changes a release asks for approval again; only the approved version is published." **In use** · 12 Dec
- "Hold works before, during and after the upload, until the video is public." **Built**
- "Captions added on YouTube." **Built** (FEATURES note: no error in real uploads, not yet checked in Studio)
- "Daily YouTube and Facebook figures per video." **In use** · 13 Dec, matched Studio and Business Suite

No "Not built" section (owner, 2026-12-21).

---

## How it's built (first person)

### Why the gate is the product
I make faceless video episodes, and I wanted their publishing to run on a schedule without anything going public that I had not seen. So approval is not a setting you can turn off. If I have not approved a release by its time, nothing is uploaded: Faceless Manager tells me it was missed and leaves it.

Before its release time a video stays private: first in my Google Drive, then, once I have approved it, on YouTube. YouTube makes it public when the time comes.

### The shape of it
_Diagram:_ production toolkit → Google Drive → Faceless Manager (Next.js on Google Cloud Run, Neon Postgres) → YouTube and Facebook. Google Calendar holds the schedule; Cloud Scheduler runs an hourly check; Cloud Tasks runs each upload.

Episodes come from my own toolkit, which pushes the files to Drive and the release details to the app. The app never takes video uploads in the browser.

### On free tiers
It runs inside free tiers: Cloud Run scales to zero, Neon's free Postgres, Cloud Scheduler and Cloud Tasks. Live at app.facelessmgr.com since 14 December 2026.

### Working with the platforms' limits
- YouTube can refuse a custom thumbnail (a channel not yet verified). The app turns that into an item to do by hand. [Seen]
- A long upload goes from Drive to YouTube in chunks, saving its place, so a run that is cut off carries on where it stopped. [Built]
- Meta has no way to move a scheduled Reel, so a Reel that is held or moved is deleted and uploaded again. [Built]
- YouTube publishes a scheduled video without telling anyone, so an hourly check asks, then raises the steps left to do by hand. [Built]

### Saying only what is true
Every feature is tracked as In use or Built, and the Features page shows which. Figures come from YouTube's and Facebook's own numbers; anything the app works out itself is marked "calculated by Faceless Manager" (Built, not yet In use). The app works by keyboard, in light and dark, and never tells a state by colour alone. _(The app's WCAG 2.2 AA target is still marked "proposed, not confirmed" in its PRODUCT.md, so the site does not claim it.)_

### Tests, and this site
The app has 849 automated tests as of 21 December 2026. This site is a separate Astro and Tailwind build on Cloudflare, checked with Playwright for links, accessibility and both colour modes.

Built by [name — placeholder].

---

## Footer
Features · How it's built · Sign in · Privacy · Terms · This site on GitHub · contact@facelessmgr.com · Built by [name]
