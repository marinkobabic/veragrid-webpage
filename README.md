# veragrid-webpage

Landing page for VeraGrid, published with GitHub Pages at **https://www.veragrid.ch**.
Three languages, each with its own URL for search engines: German `/`, French `/fr/`, English `/en/`.

## Structure

| Path | What |
|---|---|
| `src/locales/{de,fr,en}.mjs` | All page text. French and English must have the same shape as German (the build fails otherwise). |
| `src/template.mjs` | HTML of the page, meta tags, `hreflang`, Open Graph and JSON-LD (Organization, SoftwareApplication, FAQPage). |
| `src/site.mjs` | Domain, contact address, languages. |
| `scripts/build.mjs` | Generates the HTML and Markdown page per language, `sitemap.xml`, `llms.txt` and `llms-full.txt`; fails if a title exceeds 60 or a description 160 characters. |
| `scripts/og-images.py` | Renders the 1200×630 social preview images `assets/og-{de,fr,en}.png` (Pillow; rerun when the hero texts change). |
| `src/markdown.mjs` | Markdown version of each page for AI assistants (`/index.md`, `/fr/index.md`, `/en/index.md`). |
| `assets/` | Stylesheet, logo, favicons and tile icons. The tile icons are Font Awesome Free 5 solid icons (CC BY 4.0, credited in the footer); `icons/sparkle.png` is our own. |
| `assets/fonts/` | Carlito and Caladea (SIL OFL 1.1, licence in `OFL.txt`), served from this site so no visitor data goes to Google. |
| `favicon.ico`, `site.webmanifest` | Root favicon for browsers that ask for `/favicon.ico`, and the web app manifest (name, colours, icons incl. maskable). |
| `robots.txt`, `CNAME`, `.nojekyll`, `404.html` | Static files for GitHub Pages; `robots.txt` explicitly allows search and AI crawlers. |

## Change text

1. Edit `src/locales/*.mjs` (all three languages).
2. `node scripts/build.mjs` (Node 20+, no dependencies).
3. Commit the sources **and** the generated files — GitHub Pages serves them as they are.

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.

## Publish on GitHub Pages

1. Repository → Settings → Pages: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Custom domain `www.veragrid.ch` (already in `CNAME`), then tick *Enforce HTTPS* once the certificate is issued.
3. DNS at the domain registrar:
   - `www` → `CNAME` → `<github-user-or-org>.github.io`
   - apex `veragrid.ch` → `A` 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (GitHub redirects it to `www`)
4. Recommended: verify the domain under the GitHub account's Pages settings, and register `https://www.veragrid.ch/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Content rules

- Only claim what the product does today; the facts come from the VeraGrid repository. Planned features stay off the page.
- The comparison describes traditional on-premise installations in general and names no competitor.
