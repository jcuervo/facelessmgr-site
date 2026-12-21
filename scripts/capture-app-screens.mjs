// Screens of the app for the site, taken from the app's local demo: made-up channels, run offline.
//   1. In the app repo: sh demo/run.sh        (see its demo/README.md; serves http://localhost:3200)
//   2. Here: node scripts/capture-app-screens.mjs [path to the app repo, default ~/Desktop/FacelessManager]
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
// asset id → made-up thumbnail in the app's demo kit, so the episode page shows thumbnails without Google Drive
const assets = new Map(execFileSync('psql', ['-h', 'localhost', '-d', 'faceless_manager_demo', '-Atc',
  "select a.id, e.video_id || '/' || regexp_replace(a.path, '^.*/', '') from assets a join episodes e on e.id = a.episode_id where a.mime like 'image/%'"],
  { encoding: 'utf8' }).trim().split('\n').map((l) => l.split('|')));

const section = (heading) => (p) => p.locator('main section').filter({ has: p.getByRole('heading', { name: heading, level: 2 }) }).first();
/** name: route, region ('window', a locator, or {from, to}), and the most CSS px of height to keep on a phone */
const shots = {
  // The whole window, menu included: the one screen that shows the app as a whole.
  overview: { route: '/', region: 'window', phoneMax: 900 },
  episodes: { route: '/channels/lantern-atlas/episodes', region: section('In progress'), phoneMax: 760 },
  calendar: { route: '/calendar?view=week', region: section(/20\d\d/), phoneMax: 760 },
  episode: { route: '/channels/lantern-atlas/episodes/012-the-lighthouse-that-moved-inland', region: (p) => ({ from: p.locator('main h1').first(), to: p.locator('section#long-youtube') }) },
  schedule: { route: '/channels/tidewater-stories/releases', region: section('Schedule'), phoneMax: 700 },
};
const devices = {
  desktop: { viewport: { width: 1360, height: 1000 } },
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};

const sizes = {};
const webp = (src, dest, width) => execFileSync('python3', ['-c',
  'import sys;from PIL import Image;i=Image.open(sys.argv[1]);w=int(sys.argv[3])\nif w and i.width>w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)\ni.save(sys.argv[2],quality=86,method=6)',
  src, dest, String(width)]);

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
    const page = await ctx.newPage();
    for (const [name, { route, region, phoneMax }] of Object.entries(shots)) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }); // the dev server's badge
      await page.evaluate(() => document.fonts.ready);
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
      } else {
        const b = await r.boundingBox();
        clip = { x: b.x + 1, y: b.y + 1, width: b.width - 2, height: b.height - 2 }; // inside the card's own border: the site's frame is the border
      }
      if (device === 'phone' && phoneMax) clip.height = Math.min(clip.height, phoneMax);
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
writeFileSync('src/data/screens.json', JSON.stringify(sizes, null, 2) + '\n');
