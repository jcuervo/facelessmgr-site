// The picture shown when a link to the site is shared: public/share.png, 1200x630.
// Run it after changing the headline or the running order: node scripts/make-share-image.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const data = (file, type) => `data:${type};base64,${readFileSync(`public/${file}`).toString('base64')}`;
const rows = [
  ['09:00', 'Why the Bridge Sang', 'Lantern Atlas · YouTube Short', 'Missed', 'miss'],
  ['15:00', 'The Lighthouse That Moved Inland', 'Lantern Atlas · YouTube', 'Published', 'on'],
  ['18:00', 'Salt Roads of the North', 'Tidewater Stories · YouTube', 'Scheduled', 'ok'],
];
const html = `<!doctype html><style>
@font-face{font-family:Inter;font-weight:400 700;src:url(${data('fonts/inter-latin.woff2', 'font/woff2')})}
@font-face{font-family:Schibsted;font-weight:700 900;src:url(${data('fonts/schibsted-grotesk-latin.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;padding:52px 60px;background:#f5f7fb;color:#1e2633;font-family:Inter;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px;font:900 30px Schibsted}
.brand span{width:56px;height:56px;border-radius:50%;background:#fff;border:1px solid #e2e5ea;overflow:hidden;display:grid;place-items:center}
.brand img{height:50px;margin-top:11px}
h1{font:900 82px/.98 Schibsted;letter-spacing:-.025em}
h1 b{color:#0f7d68;font-weight:900}
ol{list-style:none;padding:0;background:#fff;border:1px solid #e2e5ea;border-radius:10px;overflow:hidden}
li{display:grid;grid-template-columns:120px 1fr auto;align-items:center;padding:13px 26px;border-top:1px solid #e2e5ea}
li:first-child{border-top:0}
li.on{background:#e3f4f0}
time{font:700 32px Schibsted;font-variant-numeric:tabular-nums}
strong{display:block;font-size:22px;font-weight:600}
small{font-size:18px;color:#5d6878}
i{font:700 17px/1 Inter;letter-spacing:.08em;text-transform:uppercase;padding:9px 13px;border:1.5px solid;border-radius:5px}
.miss i{color:#bb2828;background:#fcecec}.ok i{color:#0f7d68}.on i{color:#fff;background:#0f7d68;border-color:#0f7d68}
</style>
<div class="brand"><span><img src="${data('logo.png', 'image/png')}"></span>Faceless Manager</div>
<h1>Nothing goes public<br>until you <b>approve it.</b></h1>
<ol>${rows.map(([t, title, where, word, cls]) => `<li class="${cls}"><time>${t}</time><div><strong>${title}</strong><small>${where}</small></div><i>${word}</i></li>`).join('')}</ol>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/share.png' });
await browser.close();
