/**
 * Copied by hand from the app's FEATURES.md (as of 21 Dec 2026), reworded for visitors.
 * In use = "Seen" there (used for real on a live channel); Built = built and tested with
 * simulated platform answers. No "Not built" section (owner, 2026-12-21).
 */
export type State = { kind: 'in-use'; since?: string } | { kind: 'built' };
export interface Feature { text: string; state: State; note?: string }
export interface Section { id: string; title: string; rows: Feature[] }

const used = (since?: string): State => ({ kind: 'in-use', since });
const built: State = { kind: 'built' };

export const sections: Section[] = [
  { id: 'getting-episodes-in', title: 'Getting episodes in', rows: [
    { text: "Finished episodes arrive from its owner's own production tools, not an upload form: videos, thumbnails, covers and captions go to the channel's Google Drive, with each release's title and description.", state: used('8 Dec 2026') },
    { text: 'A push that changes a release asks for approval again; only the approved version is ever published.', state: used('12 Dec 2026'), note: 'Seen with a real upload.' },
    { text: 'The toolkit reads the live links back once a release is published.', state: built },
  ]},
  { id: 'schedule', title: 'Schedule', rows: [
    { text: "Google Calendar holds the schedule: one calendar per channel, chosen in Settings, and that setting wins over a push.", state: used('20 Dec 2026') },
    { text: 'A release moved in the calendar takes the new time, and no push overwrites it.', state: used('8 Dec 2026') },
    { text: 'Deleting a calendar event puts its release on hold.', state: built },
    { text: 'A release moved after its upload is moved on YouTube or Facebook too.', state: built },
    { text: 'A calendar of all channels, and one per channel.', state: used() },
  ]},
  { id: 'approving', title: 'Approving', rows: [
    { text: "Nothing is uploaded without a person's approval; an unapproved release is reported as missed at its time and never published.", state: used('11 Dec 2026') },
    { text: 'Approval is requested ahead of time (a lead time per channel), by item and e-mail.', state: used() },
    { text: 'The episode page shows the title, description, thumbnails, files and times, and the video itself from Drive, before you approve.', state: used('20 Dec 2026') },
    { text: '"Approve all" names the releases that would fail and leaves them out.', state: used('20 Dec 2026') },
    { text: 'Hold works before, during and after the upload, until the video is public.', state: built },
  ]},
  { id: 'youtube', title: 'Publishing to YouTube', rows: [
    { text: 'Long-form videos and Shorts uploaded from Drive and scheduled for their release time; YouTube publishes them.', state: used('11 Dec 2026') },
    { text: 'Title, description, tags, category, language, made-for-kids and AI disclosure set from the release.', state: used('11 Dec 2026') },
    { text: 'Captions added.', state: built, note: 'No error in real uploads; not yet checked in YouTube Studio.' },
    { text: 'Custom thumbnail set; when YouTube refuses it (a channel not yet verified), an item says to set it by hand.', state: used('20 Dec 2026'), note: 'The refusal and its item were seen.' },
    { text: "Added to the channel's playlist.", state: built },
    { text: "A Short's description gets the real link to its long-form video.", state: used('16 Dec 2026') },
    { text: "An hourly check marks videos published, then raises the steps to do by hand (Test & Compare, end screen, pinned comment, a Short's related video).", state: built },
    { text: 'Long uploads resume after an interruption; failures are retried, then reported by item and e-mail.', state: built },
    { text: "Counters of the day's YouTube allowance.", state: built },
  ]},
  { id: 'facebook', title: 'Publishing to Facebook (a Page)', rows: [
    { text: 'Reels (up to 90 seconds) uploaded and scheduled, with a cover.', state: used('12 Dec 2026') },
    { text: 'Longer videos uploaded and scheduled.', state: used('14 Dec 2026') },
    { text: 'Captions and the AI label set by the app.', state: used('16 Dec 2026') },
    { text: 'A first comment from the Page two minutes after the video goes public (pinning it is by hand).', state: built },
    { text: 'A scheduled Reel that is held or moved is deleted and uploaded again, as Meta has no way to move one.', state: built, note: 'The delete is not seen yet.' },
    { text: 'Watches the Reel limit (30 a day) and a Page connection that stopped working.', state: built },
  ]},
  { id: 'numbers', title: 'Numbers', rows: [
    { text: 'Daily YouTube and Facebook figures per video: views, watch time, likes, comments, shares, subscribers, traffic sources.', state: used('13 Dec 2026'), note: 'Matched YouTube Studio and Meta Business Suite.' },
    { text: 'Channel figures per day: views, watch hours by kind of video, subscribers, Page followers.', state: built },
    { text: 'YouTube impressions and click rate.', state: built },
    { text: 'Pages for Performance, By episode, Analysis and Monetization, with results at day 7, 14 and 28.', state: built, note: 'Not yet looked at with real figures.' },
    { text: "\"Against usual\": a video against the channel's own median. Facebook only; hidden for YouTube until YouTube permits it.", state: built },
    { text: 'An estimate of progress towards the YouTube Partner Program, marked "calculated by Faceless Manager".', state: built },
    { text: "Figures removed after 14 days when a video can no longer be found, with an e-mail a week before (YouTube's rules).", state: built },
  ]},
  { id: 'needs-you', title: 'Needs you and notices', rows: [
    { text: '"Needs you" comes first: approvals (one row per episode), misses, failures, steps to do by hand, broken connections.', state: used() },
    { text: 'Done, Dismiss, and Undo after either.', state: used('20 Dec 2026') },
    { text: 'The menu badge turns red when something is missed, failed or disconnected.', state: used('20 Dec 2026') },
    { text: 'E-mail for approvals, misses and failures, and a weekly e-mail.', state: used('14 Dec 2026') },
  ]},
  { id: 'account', title: 'Account, channels and connections', rows: [
    { text: 'Several channels in one account, each with its own Calendar, Drive, YouTube and Facebook connections.', state: used('20 Dec 2026') },
    { text: 'Users: admins manage users, channels and connections; regular users see everything, approve, hold and mark done.', state: built },
    { text: 'Reconnecting YouTube asks which account; a different channel changes nothing until an admin confirms it.', state: built },
    { text: 'An Operations page: limits, the last runs, and "try now".', state: used() },
    { text: "A privacy page with data deletion, linked from Google's and Meta's consent screens.", state: used('14 Dec 2026') },
    { text: 'Light and dark, and usable on a phone for checking and approving.', state: used() },
    { text: 'Live at app.facelessmgr.com, on free tiers (Cloud Run, Neon, Cloud Scheduler, Cloud Tasks).', state: used('14 Dec 2026') },
  ]},
];

/** The platforms offer no way to do these; the app raises each as an item with a link. */
export const byHand = [
  { what: 'Pinning a comment', where: 'YouTube and Facebook' },
  { what: 'End screens', where: 'YouTube' },
  { what: 'Test & Compare for thumbnails', where: 'YouTube' },
  { what: "A Short's related video", where: 'YouTube' },
  { what: 'Posts', where: 'YouTube' },
];

/** How many features there are, and how many are in use; shown on Features and at the end of Home. */
const rows = sections.flatMap((s) => s.rows);
export const total = rows.length;
export const inUse = rows.filter((r) => r.state.kind === 'in-use').length;
