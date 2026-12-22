# Launch plan: facelessmgr.com

_Written 22 December 2026. Started the same day; decisions at the end._

**Now (22 December):** the site is live at https://facelessmgr.com. Step 5 is done; what is left is in `docs/design-review.md`.

**Owner** marks a step only the owner can do. Ask the owner before every push, PR and Cloudflare or DNS change.

## 1. Get the code ready (one PR)
_Done 22 December, PR #3._
- Install Node 24 LTS with nvm beside the other versions, and pin it for this repo only. Astro 7 needs 22.23.4 or later; the owner's machine has 22.13.1.
- Upgrade to Astro 7, which clears the Astro 6 security advisories. Compare all pages with today's screenshots, watching for lost spaces between words, since Astro 7 changes how HTML is compressed.
- Add the share image, `sitemap.xml` and `robots.txt`, with tests.
- Add the Cloudflare settings file: static files only, clean addresses, our own 404 page.

## 2. Automatic checks on GitHub (same PR)
_Done 22 December. `main` takes changes only by PR with `test` and `audit` passing, the owner's included._
- GitHub Actions runs the build and all Playwright tests on each PR and on `main`. Free, as the repo is public.
- Create Linux screenshot baselines in CI; today's are macOS only. Look at them before they are committed.
- After the first green run, protect `main`: changes only by PR, with tests passing.

## 3. Cloudflare, on a test address first
_Done 22 December: https://facelessmgr-site.richard-gonzales.workers.dev passed every check. Merges to `main` deploy by themselves._
- **Owner:** in Cloudflare, create a Worker from this GitHub repo. Claude gives the exact settings. It then deploys whenever `main` changes, and no Cloudflare key is stored in GitHub.
- Cloudflare's GitHub app needs access to this repo (GitHub > Settings > Applications > Cloudflare Workers and Pages > Repository access). Without it the first deploy works, but merges are not deployed: that happened to PR #4.
- Check the test address: every page, light and dark, 404 status, `/privacy#delete`, and that `/features.html` leads to `/features`.

## 4. Put the domain live
_Done 22 December: https://facelessmgr.com passed every check, `www` and `http://` forward to it, the other DNS records are unchanged and the owner's test e-mail arrived._
- **Owner:** look for an old redirect rule from `facelessmgr.com` to the app and remove it. It would do nothing today, but would start working once the domain has an address.
- **Owner:** export the DNS records as a backup, then attach `facelessmgr.com` to the Worker and forward `www` to it.
- Compare DNS before and after: `app` (grey cloud), MX, SPF, DKIM, DMARC and the Google verification record must be identical.
- **Owner:** send a test e-mail to contact@, and check that an app notice still arrives.
- **Owner:** turn on Always Use HTTPS for the domain, first checking that nothing on it needs plain `http://`.
- Then switch off the test address, so search engines see one site: `workers_dev` to `false` in `wrangler.jsonc`, by PR. A switch in the dashboard alone would be undone by the next deploy.
- **To undo:** detach the domain from the Worker. The app and e-mail don't depend on it.

## 5. After the site answers
- App repo, its own PR: redirect the app's `/privacy` to the site's. Never before step 4, or the policy link breaks. _Done 22 December (PR #55 in the app repo), checked live._
- **Owner:** update the home page and privacy addresses in Google's consent screen, and the privacy and data deletion addresses in Meta's settings. The terms address, `/terms`, goes in both. _Done 22 December._
- **Owner:** add the site to Search Console and submit the sitemap. _Done 22 December._
- **Owner:** test in Safari and on a real phone, and check the LinkedIn preview. _Done 22 December, all good._
- Polish pass, then rescore the design. _Both done 22 December: critique 25/36, audit 18/20; findings J1-J31 in `docs/design-review.md`._

## Decisions (owner, 22 December 2026)
1. **Hosting:** Cloudflare Workers static files, deploying from `main`.
2. **Privacy page:** add one line about the website itself, worded after checking the live site (done, 22 December). Changed the same day: Cloudflare Web Analytics and Bot Fight Mode stay on, and the page says so. Cloudflare adds both only on the real domain, not on the test address.
3. **App repo:** open the PR for `feat/demo-data` before the privacy redirect in step 5.

Sources: [Workers static sites and 404 pages](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/), [Upgrade to Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/)
