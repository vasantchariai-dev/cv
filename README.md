# vchari.uk

Personal website for Vasant Chari: joyful innovation, delivery and strategy leader.

Made with AI, checked by me. It is a plain static site (HTML, CSS and a little JavaScript), with no build step and no framework.

## Look and feel

Modern Scandinavian rail (think Vy, SJ, DSB), option C: deep blue and orange.

| Role | Colour | Hex |
| --- | --- | --- |
| Structure, headings, route line | Deep blue | `#0F2A52` |
| Accent, current stop, status pills | Orange | `#E2622A` |
| Page background | Warm off-white | `#F7F4EF` |
| Supporting text | Muted blue-grey | `#4A5A72` |

Two darker or lighter oranges (`#B4461B` by day, `#F2926A` by night) are used only where orange text has to meet WCAG AA contrast at normal sizes. Night mode uses the same palette, flipped.

## Files

```
index.html                    the whole page, in page order
styles/main.css               all styles; colours are tokens at the top
scripts/main.js               day/night switch, board clock, the surprise
assets/images/favicon.svg     tab icon
assets/images/apple-touch-icon.png
assets/images/share.png       1200 x 630 preview for LinkedIn and others
llms.txt                      plain summary for AI tools
robots.txt, sitemap.xml       for search engines
```

The page works without JavaScript. The script only adds the day/night switch, the clock on the departures board and the surprise.

## Making common updates

All of these are edits to `index.html`. Each place is marked with a comment.

- **Currently**: edit the list between `<!-- CURRENTLY:START -->` and `<!-- CURRENTLY:END -->`.
- **Time counter**: edit the two `<dd>` values in the footer sign ("14 mins", "45 mins").
- **Last signal**: edit the `<time>` element at the bottom of the footer. Change both the `datetime` attribute and the visible date. Also update `lastmod` in `sitemap.xml`.
- **Departures**: each project is one `<li class="departure">`. Status pills are `pill--on-time` or `pill--in-progress`.
- **Writing**: newest first. There is a commented-out line ready for "Back to basics: leadership in the age of genAI".
- **lead2vibe**: there is a commented-out link ready for when the page is live.
- **Route line**: each stop is one `<li class="stop">`. The current stop has `stop--current` and `aria-current="step"`. If you add or remove a stop, change `repeat(7, ...)` in `.route` and the `650%` in the `service-run` animation in `main.css` (it is `(stops - 1) x 100% + 50%`).

**After changing `main.css` or `main.js`**, bump the `?v=` tag on both links in the `<head>` of `index.html` (for example `?v=2026-11-29-2` to `?v=2026-12-01-1`). GitHub Pages lets browsers keep these files for up to 10 minutes, so without a new tag, phones can show new page text with old styling.

If you change the header wording, also update the page title, the description and share tags in `<head>`, the structured data block, and `llms.txt`, so previews and AI tools stay accurate. If you change the header text or route, regenerate `share.png`.

## Accessibility

Aiming for WCAG 2.2 AA. Checked with axe-core at desktop and phone widths, by day and by night, with no violations.

- The route line is an ordered list that screen readers read in full. The current stop is marked with `aria-current`. On small screens it scrolls sideways and can be scrolled with the keyboard.
- The day/night switch is a real button with a pressed state, and it follows the system setting until a visitor chooses.
- Animation is switched off for people who ask for reduced motion.
- Every interactive target is at least 44 pixels tall.

## Hosting on GitHub Pages with vchari.uk

1. Merge this branch into `main`.
2. In the repository, go to **Settings → Pages**, set the source to **Deploy from a branch**, choose `main` and `/ (root)`.
3. Under **Custom domain**, enter `vchari.uk`, save, and tick **Enforce HTTPS** once the DNS check passes.
4. At your domain registrar, add four `A` records for `vchari.uk` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` pointing to `vasantchariai-dev.github.io`.

### Serving other projects at vchari.uk/project-name

GitHub only puts other repositories under your domain automatically when the domain belongs to your account's *user site*, which is a repository named exactly `vasantchariai-dev.github.io`. To get `vchari.uk/uk-intel-map`:

1. Rename this repository to `vasantchariai-dev.github.io` (Settings → General), then set the custom domain to `vchari.uk` as above.
2. Any other repository with Pages switched on and **no custom domain of its own** is then served at `vchari.uk/<repository-name>`. `uk-intel-map` would appear at `vchari.uk/uk-intel-map`, and the old `vasantchariai-dev.github.io/uk-intel-map` address redirects there.
3. Behind the beans currently has its own custom domain, `behindthebeans.vchari.uk`. A repository can only have one address, so to move it to `vchari.uk/behindthebeans` you would remove that custom domain and make sure the repository is named `behindthebeans`. The subdomain would then stop working unless you set up a redirect at your registrar.

Once that is done, the links in the departures board can point straight at the `vchari.uk/...` addresses.

## Later, not in this build

- A "For website" email gateway tag that updates Currently.
- A "how this was made" page.
