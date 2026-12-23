import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { waitlistOpen } from '../src/data/site';

/** Lazy images load before a full-page screenshot, and fonts are ready. */
async function loadImages(page: Page) {
  await page.evaluate(async () => {
    for (const img of document.images) img.loading = 'eager';
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    await document.fonts.ready;
  });
}

const pages = [
  { path: '/', h1: /Nothing goes public until you approve/ },
  { path: '/features', h1: /What Faceless Manager does today/ },
  { path: '/how-its-built', h1: /How it's built/ },
  { path: '/privacy', h1: /Privacy/ },
  { path: '/terms', h1: /Terms/ },
];

for (const p of pages) {
  test.describe(p.path, () => {
    test('loads with its heading, nav and footer', async ({ page }) => {
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.h1);
      await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
      const footer = page.getByRole('contentinfo');
      await expect(footer.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
      await expect(footer.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', 'https://app.facelessmgr.com/login');
      await expect(footer.getByRole('link', { name: 'This site on GitHub' })).toHaveAttribute('href', 'https://github.com/jcuervo/facelessmgr-site');
    });

    test('has no WCAG 2.2 AA violations', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(p.path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    });

    test('matches its screenshot', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(p.path);
      await loadImages(page);
      await expect(page).toHaveScreenshot({ fullPage: true });
    });
  });
}

test('internal links resolve', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of pages) {
    await page.goto(p.path);
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    for (const h of hrefs) seen.add(h.split('#')[0] || '/');
  }
  for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
});

test('no page mentions the waitlist while it is off', async ({ page }) => {
  test.skip(waitlistOpen, 'the waitlist is open');
  for (const p of pages) {
    await page.goto(p.path);
    expect(await page.content(), p.path).not.toMatch(/waitlist/i);
  }
});

test('waitlist button opens a pre-filled e-mail', async ({ page }) => {
  test.skip(!waitlistOpen, 'the waitlist is off (src/data/site.ts)');
  await page.goto('/');
  const href = await page.getByRole('link', { name: 'Join the waitlist' }).first().getAttribute('href');
  expect(href).toMatch(/^mailto:contact@facelessmgr\.com\?subject=Faceless%20Manager%20waitlist&body=/);
  expect(decodeURIComponent(href!.split('body=')[1])).toContain('Roughly how many videos a month:');
});

test('the running order ends on Published, Scheduled and Missed', async ({ page }) => {
  await page.goto('/');
  const rundown = page.getByRole('figure', { name: /Sample running order/ });
  await expect(rundown.getByText('Missed', { exact: true })).toBeVisible();
  await expect(rundown.getByText('Scheduled', { exact: true }).first()).toBeVisible();
  await expect(rundown.getByText('Published', { exact: true })).toBeVisible({ timeout: 8000 });
});

// WCAG 1.4.10 Reflow: no sideways scrolling at any width, nor with a larger default text size (125%, 150%).
test('no page scrolls sideways', async ({ page, isMobile }) => {
  test.skip(isMobile, 'widths are set here; one desktop run per scheme is enough');
  const widths = [320, 390, 768, 1024, 1100, 1280, 1440];
  for (const p of pages) {
    for (const rootSize of ['100%', '125%', '150%']) {
      for (const width of widths) {
        if (rootSize !== '100%' && width < 1024) continue;
        await page.setViewportSize({ width, height: 900 });
        await page.goto(p.path);
        await page.addStyleTag({ content: `html { font-size: ${rootSize} }` });
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${p.path} at ${width}px, root ${rootSize}`).toBeLessThanOrEqual(0);
      }
    }
  }
});

// The running order's chips stay inside its frame at the widths where it sits beside the headline.
test('running order chips are not clipped', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop widths only');
  for (const width of [1024, 1100, 1180, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const clipped = await page.evaluate(() => {
      const frame = document.querySelector('.rundown')!.getBoundingClientRect();
      return [...document.querySelectorAll('.rundown .status .chip:not(.from)')]
        .filter((c) => { const r = c.getBoundingClientRect(); return r.right > frame.right + 0.5 || r.left < frame.left - 0.5; }).length;
    });
    expect(clipped, `at ${width}px`).toBe(0);
  }
});

// With larger default text on a phone, every chip stays inside the frame, the passing "Approved by you" too.
test('running order chips are not clipped on phones with larger text', async ({ playwright, baseURL }, info) => {
  test.skip(info.project.name !== 'phone-light', 'one run is enough');
  for (const size of [16, 18, 20, 22, 24]) {
    const browser = await playwright.chromium.launch({ args: [`--blink-settings=defaultFontSize=${size}`] });
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      for (const width of [320, 360, 390, 412]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(`${baseURL}/`);
        const clipped = await page.evaluate(async () => {
          await document.fonts.ready;
          const frame = document.querySelector('.rundown')!.getBoundingClientRect();
          return [...document.querySelectorAll('.rundown .status .chip')]
            .filter((c) => { const r = c.getBoundingClientRect(); return r.width > 0 && (r.right > frame.right + 0.5 || r.left < frame.left - 0.5); })
            .map((c) => c.textContent!.trim());
        });
        expect(clipped, `${size}px text at ${width}px`).toEqual([]);
      }
    } finally {
      await browser.close();
    }
  }
});

test('app screens load, in the variant for this device and scheme, with alt text', async ({ page, isMobile }) => {
  await page.goto('/');
  await loadImages(page);
  const screens = page.locator('figure img[src^="/screens/"]');
  await expect(screens).toHaveCount(5);
  const scheme = await page.evaluate(() => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  for (const img of await screens.all()) {
    expect(await img.getAttribute('alt')).toMatch(/made-up/);
    const { src, width } = await img.evaluate((i: HTMLImageElement) => ({ src: i.currentSrc, width: i.naturalWidth }));
    expect(width, src).toBeGreaterThan(0);
    expect(src).toContain(`-${isMobile ? 'phone' : 'desktop'}-${scheme}`);
  }
});

test('byline is in the footer only, linked to LinkedIn; the terms also name who runs the app', async ({ page }) => {
  for (const p of pages) {
    await page.goto(p.path);
    const link = page.getByRole('contentinfo').getByRole('link', { name: 'Richard Gonzales' });
    await expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/chardgonzales/');
    await expect(page.getByRole('main').getByText('Richard Gonzales')).toHaveCount(p.path === '/terms' ? 1 : 0);
  }
});

// The section indexes: a list beside the text on desktop, a "Jump to section" bar on phones.
for (const p of [
  { path: '/features', label: 'Sections', to: 'Numbers' },
  { path: '/how-its-built', label: 'On this page', to: 'On free tiers' },
  { path: '/privacy', label: 'On this page', to: 'Deleting your data' },
  { path: '/terms', label: 'On this page', to: 'No guarantees' },
]) {
  test(`${p.path} index goes to a section and marks it`, async ({ page, isMobile }) => {
    await page.goto(p.path);
    const nav = page.getByRole('navigation', { name: p.label });
    const jump = nav.getByText('Jump to section');
    if (isMobile) await jump.click();
    else await expect(jump).toBeHidden();
    await nav.getByRole('link', { name: p.to }).click();

    const heading = page.getByRole('heading', { level: 2, name: p.to });
    await expect(heading).toBeInViewport();
    await expect(nav.locator(`a[aria-current]:has-text("${p.to}")`)).toHaveCount(2);
    if (isMobile) {
      await expect(nav.getByRole('link', { name: p.to })).toBeHidden();
      await expect(nav.locator('[data-current]')).toHaveText(p.to);
      const [bar, head] = [await nav.boundingBox(), await heading.boundingBox()];
      expect(bar!.y).toBeCloseTo(0, 0);
      expect(head!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
      // Opening it from the keyboard must not move the page.
      const before = await page.evaluate(() => scrollY);
      await nav.locator('summary').focus();
      await page.keyboard.press('Enter');
      await expect(nav.getByRole('link', { name: p.to })).toBeVisible();
      expect(await page.evaluate(() => scrollY)).toBe(before);
      await page.keyboard.press('Escape');
      await expect(nav.getByRole('link', { name: p.to })).toBeHidden();
    }
  });
}

// Meta's data deletion URL points at this heading: the id must stay.
/** The pages themselves use no outside service and no cookie. On the live domain Cloudflare adds the two the privacy page names. */
test('nothing beyond what the privacy page names: outside services and cookies', async ({ page, context, baseURL }) => {
  const elsewhere: string[] = [];
  page.on('request', (r) => { if (/^http/.test(r.url()) && new URL(r.url()).origin !== new URL(baseURL!).origin) elsewhere.push(r.url()); });
  for (const p of pages) { await page.goto(p.path); await loadImages(page); }
  expect(elsewhere.filter((u) => !u.startsWith('https://static.cloudflareinsights.com/beacon.min.js'))).toEqual([]);
  expect((await context.cookies()).map((c) => c.name).filter((n) => n !== 'cf_clearance')).toEqual([]);
  await page.goto('/privacy');
  await expect(page.getByText('Cloudflare Web Analytics counts visits')).toContainText('cf_clearance');
});

test('terms bind users to the YouTube Terms of Service, as YouTube requires of apps that use its API', async ({ page }) => {
  await page.goto('/terms');
  const line = page.getByText('you agree to be bound by the YouTube Terms of Service');
  await expect(line).toBeVisible();
  await expect(line.getByRole('link', { name: 'YouTube Terms of Service' })).toHaveAttribute('href', 'https://www.youtube.com/t/terms');
});

test('privacy page keeps its #delete section', async ({ page }) => {
  await page.goto('/privacy#delete');
  await expect(page.locator('h2#delete')).toHaveText('Deleting your data');
  await expect(page.locator('h2#delete')).toBeInViewport();
});

test('every page names its own address as canonical', async ({ page }) => {
  for (const p of pages) {
    await page.goto(p.path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://facelessmgr.com${p.path}`);
  }
});

test('titles say what each page is about, and Home names the site for search engines', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Faceless Manager: YouTube and Facebook publishing you approve');
  const markup = page.locator('script[type="application/ld+json"]');
  expect(JSON.parse((await markup.textContent())!)).toEqual({
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Faceless Manager', url: 'https://facelessmgr.com/', inLanguage: 'en',
  });
  await page.goto('/features');
  await expect(page).toHaveTitle('YouTube and Facebook publishing features · Faceless Manager');
  await expect(markup).toHaveCount(0);
  await page.goto('/how-its-built');
  await expect(page).toHaveTitle('How I built an approval-first publishing app · Faceless Manager');
});

test('an unknown address gets our own not-found page', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('main').getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
});

test('Home leads to How it\'s built from its hero and its end', async ({ page }) => {
  test.skip(waitlistOpen, 'the waitlist close takes its place');
  await page.goto('/');
  await expect(page.getByRole('main').getByRole('link', { name: /how it's built/i })).toHaveCount(2);
});

test('the 15:00 row waits to be seen before it changes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'on desktop the row is in view from the start');
  await page.goto('/');
  const rundown = page.locator('.rundown');
  await expect(rundown).toHaveAttribute('data-play', 'wait');
  await expect(rundown.locator('.from-1')).toHaveCSS('opacity', '1');
  await page.locator('.is-live').evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await expect(rundown).toHaveAttribute('data-play', 'run');
  await expect(rundown.locator('.from-2')).toHaveText('Approved by you');
  await expect(rundown.locator('.to')).toHaveCSS('opacity', '1', { timeout: 8000 });
  await expect(rundown.locator('.from-1')).toHaveCSS('opacity', '0');
});

test('the Features legend keeps a readable width', async ({ page, isMobile }) => {
  test.skip(isMobile, 'widths are set here');
  await page.goto('/features');
  for (const width of [1024, 1100, 1180, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const text = await page.locator('dl dd').first().evaluate((e) => e.clientWidth);
    expect(text, `at ${width}px`).toBeGreaterThan(300);
  }
});

// WCAG 1.4.4: the browser's own default text size doubled (what a visitor sets), on a phone-sized window.
test('nothing overflows or clips at 200% default text size', async ({ playwright, baseURL }, info) => {
  test.skip(info.project.name !== 'desktop-light', 'one run is enough');
  const browser = await playwright.chromium.launch({ args: ['--blink-settings=defaultFontSize=32'] });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const p of pages) {
    await page.goto(baseURL + p.path);
    const r = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      clipped: [...document.querySelectorAll('main *')].filter((e) => getComputedStyle(e).overflowX !== 'visible'
        && e.scrollWidth > e.clientWidth + 1 && !e.closest('.sr-only') && !e.classList.contains('truncate')).map((e) => e.className),
    }));
    expect(r, p.path).toEqual({ over: 0, clipped: [] });
  }
  await browser.close();
});

test('sitemap lists every page, and robots.txt names it', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
  expect(listed).toEqual(pages.map((p) => `https://facelessmgr.com${p.path}`).sort());
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://facelessmgr.com/sitemap.xml');
});

test('every page has a share image that exists', async ({ page, request }) => {
  for (const p of pages) {
    await page.goto(p.path);
    const url = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(url).toBe('https://facelessmgr.com/share.png');
  }
  const png = await (await request.get('/share.png')).body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test('no word is broken across lines', async ({ page }) => {
  for (const width of [page.viewportSize()!.width, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const p of pages) {
      await page.goto(p.path);
      const broken = await page.evaluate(async () => {
        await document.fonts.ready;
        const out: string[] = [];
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n = walk.nextNode(); n; n = walk.nextNode()) {
          if (!n.parentElement?.checkVisibility()) continue;
          // Letters only: addresses may break, and a hyphen or slash is a fair place to.
          for (const m of n.textContent!.matchAll(/(?<![^\s"(])\p{L}{2,}(?![^\s.,;:"')])/gu)) {
            const r = document.createRange();
            r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            if (new Set([...r.getClientRects()].map((b) => Math.round(b.top))).size > 1) out.push(m[0]);
          }
        }
        return out;
      });
      expect(broken, `${p.path} at ${width}px`).toEqual([]);
    }
  }
});

test('dates in the running order header and the footer stay on one line', async ({ page }) => {
  for (const width of [360, 390, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    for (const date of [page.getByText('Wed 23 Dec', { exact: true }), page.locator('footer time')]) {
      expect(await date.evaluate((e) => e.getClientRects().length), `at ${width}px`).toBe(1);
    }
  }
});

test('the running order is wide enough for its status column from 768px', async ({ page }) => {
  for (const width of [768, 1024, 1180, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect((await page.locator('.rundown').boundingBox())!.width, `at ${width}px`).toBeGreaterThanOrEqual(480);
  }
});

test('the footer marks the page you are on', async ({ page }) => {
  for (const path of ['/features', '/how-its-built', '/privacy', '/terms']) {
    await page.goto(path);
    const current = page.locator('footer [aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute('href', path);
  }
});

test('no chip of the 15:00 row, passing ones included, covers its title', async ({ page }) => {
  for (const width of [390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const over = await page.locator('.is-live').evaluate((row) => {
      const text = document.createRange();
      text.selectNodeContents(row.querySelector('.font-semibold')!);
      const lines = [...text.getClientRects()];
      return [...row.querySelectorAll('.chip')].filter((c) => {
        const b = c.getBoundingClientRect();
        return lines.some((l) => b.left < l.right && b.right > l.left && b.top < l.bottom && b.bottom > l.top);
      }).map((c) => c.textContent);
    });
    expect(over, `at ${width}px`).toEqual([]);
  }
});
