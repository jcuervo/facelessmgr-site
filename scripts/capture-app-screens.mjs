// Screens of the app for the site, taken from the app's local demo: made-up channels, run offline, on a fixed week.
// Two stages, one run each (the demo serves one at a time at http://localhost:3200; see its demo/README.md):
//   in the app repo: sh demo/run.sh before    then here: node scripts/capture-app-screens.mjs
//   in the app repo: sh demo/run.sh after     then here: node scripts/capture-app-screens.mjs
// Two things differ from what the app shows: its internal release keys (long-youtube, reel-1) and the platform's error
// code are left out, as they mean nothing to a visitor. Nothing else on the page is changed.
// Optional arguments: the app repo's path (default ~/Desktop/FacelessManager), then the names of the only screens to take.
// Writes public/screens/<name>-<desktop|phone>-<light|dark>[-1x].webp and src/data/screens.json (sizes in CSS px).
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const appRepo = path.resolve(process.argv[2] ?? path.join(os.homedir(), 'Desktop/FacelessManager'));
const base = 'http://localhost:3200';
const out = path.resolve('public/screens');
const tmp = path.join(os.tmpdir(), 'fm-screens');
mkdirSync(out, { recursive: true });
mkdirSync(tmp, { recursive: true });

const session = readFileSync(path.join(appRepo, 'demo/.session'), 'utf8').trim();
// The moment the demo runs at; the browser's clock is set to it too, so relative times agree with the server.
const now = readFileSync(path.join(appRepo, 'demo/.now'), 'utf8').trim();
const stage = { '2026-12-21T10:00:00Z': 'before', '2026-12-23T15:05:00Z': 'after' }[now];
if (!stage) throw new Error(`unknown demo moment ${now}: start the demo with demo/run.sh before|after`);
// asset id → made-up thumbnail in the app's demo kit, so the episode page shows thumbnails without Google Drive
const assets = new Map(execFileSync('psql', ['-h', 'localhost', '-d', 'faceless_manager_demo', '-Atc',
  "select a.id, e.video_id || '/' || regexp_replace(a.path, '^.*/', '') from assets a join episodes e on e.id = a.episode_id where a.mime like 'image/%'"],
  { encoding: 'utf8' }).trim().split('\n').map((l) => l.split('|')));

const section = (heading) => (p) => p.locator('main section').filter({ has: p.getByRole('heading', { name: heading, level: 2 }) }).first();
/** name: stage, route, region ('window', a locator, or {from, to}), and the most CSS px of height to keep on a phone */
const lighthouse = '/channels/lantern-atlas/episodes/012-the-lighthouse-that-moved-inland';
const episodeTop = (p) => ({ from: p.locator('main h1').first(), to: p.locator('section#long-youtube') });
const all = {
  // The whole window, menu included: the one screen that shows the app as a whole.
  overview: { stage: 'before', route: '/', region: 'window', phoneMax: 800 },
  episodes: { stage: 'before', route: '/channels/lantern-atlas/episodes', region: section('In progress'), phoneMax: 760 },
  calendar: { stage: 'before', route: '/calendar?view=week', region: section(/20\d\d/), phoneMax: 740 },
  episode: { stage: 'before', route: lighthouse, region: episodeTop, open: 'section#long-youtube details', // shows the text it asks you to check
    end: (p) => p.locator('section#long-youtube').getByRole('link', { name: /\.srt$/ }) }, // and the files, not the settings below
  published: { stage: 'after', route: lighthouse, region: episodeTop },
};
const shots = Object.fromEntries(Object.entries(all).filter(([name, s]) => s.stage === stage && (process.argv.length < 4 || process.argv.slice(3).includes(name))));
const devices = {
  desktop: { viewport: { width: 1360, height: 1000 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

const sizesFile = 'src/data/screens.json';
const sizes = existsSync(sizesFile) ? JSON.parse(readFileSync(sizesFile, 'utf8')) : {};
for (const name of Object.keys(sizes)) if (!(name in all)) delete sizes[name];
const webp = (src, dest, width) => execFileSync('python3', ['-c',
  'import sys;from PIL import Image;i=Image.open(sys.argv[1]);w=int(sys.argv[3])\nif w and i.width>w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)\ni.save(sys.argv[2],quality=86,method=6)',
  src, dest, String(width)]);

const INTERNAL = '(?:long-youtube|(?:reel|short)-\\d+|code \\d+)';
/** Leaves the internal keys and codes out of the page's text; stops if one is still showing. */
async function dropInternals(page) {
  const left = await page.evaluate((src) => {
    // The key or code as a word, with its brackets; not a file name that starts with one.
    const word = `\\s*\\(?(?<![\\w/-])${src}(?![\\w.-])\\)?`;
    document.body.normalize();
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode;
      if (n.parentElement.closest('script, style')) continue;
      const text = n.data.replace(new RegExp(word, 'g'), '');
      if (text !== n.data) n.data = text;
    }
    return document.body.innerText.match(new RegExp(word, 'g'));
  }, INTERNAL);
  if (left) throw new Error(`internal text still showing on ${page.url()}: ${left.join(', ')}`);
}

const browser = await chromium.launch();
for (const [device, opts] of Object.entries(devices)) {
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ ...opts, deviceScaleFactor: 2, colorScheme: scheme, reducedMotion: 'reduce' });
    await ctx.addCookies([{ name: 'fm_session', value: session, url: base }]);
    await ctx.route('**/api/assets/**', (route) => {
      const id = new URL(route.request().url()).pathname.split('/').pop();
      const file = assets.get(id) && path.join(appRepo, 'demo/thumbs', assets.get(id));
      return file && existsSync(file) ? route.fulfill({ path: file, contentType: 'image/jpeg' }) : route.fulfill({ status: 404 });
    });
    // Shift the page's clock to the demo's moment, as demo/clock.cjs does on the server; timers run as usual.
    await ctx.addInitScript((iso) => {
      const Real = Date, offset = Real.parse(iso) - Real.now();
      class DemoDate extends Real {
        constructor(...a) { if (a.length === 0) super(Real.now() + offset); else super(...a); }
        static now() { return Real.now() + offset; }
        static parse(s) { return Real.parse(s); }
        static UTC(...a) { return Real.UTC(...a); }
      }
      globalThis.Date = DemoDate;
    }, now);
    const page = await ctx.newPage();
    for (const [name, { route, region, phoneMax, open, end }] of Object.entries(shots)) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }); // the dev server's badge
      await page.evaluate(() => document.fonts.ready);
      if (open) await page.locator(open).first().evaluate((d) => { d.open = true; });
      await dropInternals(page);
      let clip;
      const r = region === 'window' ? null : region(page);
      if (!r) {
        // Grow the window to the page's height, so the menu runs the full length as it does on screen.
        const height = device === 'phone' ? opts.viewport.height : await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ width: opts.viewport.width, height });
        clip = { x: 0, y: 0, width: opts.viewport.width, height };
      } else if ('from' in r) {
        const a = await r.from.boundingBox(), b = await r.to.boundingBox();
        const top = a.y - 16;
        clip = { x: b.x - 16, y: top, width: b.width + 32, height: b.y + b.height - top + 6 };
        if (end) { const e = await end(page).last().boundingBox(); clip.height = e.y + e.height - top + (device === 'phone' ? 8 : 20); }
      } else {
        const b = await r.boundingBox();
        clip = { x: b.x + 1, y: b.y + 1, width: b.width - 2, height: b.height - 2 }; // inside the card's own border: the site's frame is the border
      }
      if (device === 'phone' && phoneMax && clip.height >= Math.min(phoneMax, opts.viewport.height)) {
        // End on a row's edge, not through one.
        const edges = await (r ?? page.locator('main')).locator('li:not(li li), tr').evaluateAll((els, min) => els.map((e) => e.getBoundingClientRect()).filter((b) => b.width >= min).map((b) => b.bottom), clip.width * 0.85);
        const fits = edges.filter((y) => y <= clip.y + phoneMax);
        clip.height = fits.length ? Math.max(...fits) - clip.y : phoneMax;
      } else if (device === 'phone' && phoneMax) clip.height = Math.min(clip.height, phoneMax);
      for (const k of Object.keys(clip)) clip[k] = Math.round(clip[k]);
      const png = path.join(tmp, `${name}.png`);
      await page.screenshot({ path: png, fullPage: true, clip });
      await page.setViewportSize(opts.viewport);
      const stem = `${name}-${device}-${scheme}`;
      webp(png, path.join(out, `${stem}.webp`), 0);
      webp(png, path.join(out, `${stem}-1x.webp`), clip.width);
      sizes[name] ??= {};
      sizes[name][device] = { width: clip.width, height: clip.height };
      console.log(stem, clip.width, 'x', clip.height);
    }
    await ctx.close();
  }
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
writeFileSync(sizesFile, JSON.stringify(sizes, null, 2) + '\n');
console.log(`${stage} stage captured`);
