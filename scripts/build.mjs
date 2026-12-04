// Generates the static site for GitHub Pages: one HTML and one Markdown page per language, sitemap.xml,
// llms.txt and llms-full.txt. Run with `node scripts/build.mjs` after changing anything in src/.
// The generated files are committed. Social images: `python3 scripts/og-images.py` (only when texts change).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, LOCALES } from '../src/site.mjs';
import { renderPage, markdownPath } from '../src/template.mjs';
import { renderMarkdown } from '../src/markdown.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const locales = Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l.lang, (await import(`../src/locales/${l.lang}.mjs`)).default])));

// Every language must have exactly the same shape as German, so no section silently goes missing.
function shape(v) {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
}
const reference = JSON.stringify(shape(locales.de));
for (const l of LOCALES) {
  const t = locales[l.lang];
  if (JSON.stringify(shape(t)) !== reference) throw new Error(`Locale "${l.lang}" does not match the shape of "de".`);
  // Search engines cut longer titles and descriptions off in the results.
  if (t.meta.title.length > 60) throw new Error(`Title of "${l.lang}" has ${t.meta.title.length} characters (max 60).`);
  if (t.meta.description.length > 160) throw new Error(`Description of "${l.lang}" has ${t.meta.description.length} characters (max 160).`);
}

const write = (file, content) => {
  const path = join(root, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`wrote ${file}`);
};

const markdown = {};
for (const l of LOCALES) {
  write(l.file, renderPage(locales[l.lang]));
  markdown[l.lang] = renderMarkdown(locales[l.lang]);
  write(markdownPath(l.path).slice(1), markdown[l.lang]);
}

const today = new Date().toISOString().slice(0, 10);
const links = LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${SITE.origin}${a.path}"/>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${LOCALES.map((l) => `  <url>
    <loc>${SITE.origin}${l.path}</loc>
    <lastmod>${today}</lastmod>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}/"/>
    <image:image><image:loc>${SITE.origin}/assets/og-${l.lang}.png</image:loc></image:image>
    <image:image><image:loc>${SITE.origin}/assets/screens/ownership-control.jpg</image:loc></image:image>
  </url>`).join('\n')}
</urlset>
`);

// llms.txt (llmstxt.org): a short map of the site for AI assistants, pointing to the Markdown pages.
const en = locales.en;
write('llms.txt', `# ${SITE.name}

> ${en.meta.description}

${en.faq.items[0][1]}

${en.origin}. Audience: ${en.meta.audience}. Contact: ${SITE.email}.

Key facts:
${en.hero.stats.map(([n, label]) => `- ${n} ${label}`).join('\n')}
- Deployment: ${en.ops.items.map((o) => o.h3).join(', ')} – from the same container images
- Tenancy: ${en.tenancy.models.map((m) => m.h3.toLowerCase()).join(' or ')}; corporate groups can run subcompanies under a parent organisation
- Data sources: ${en.data.items.map(([name]) => name).join(', ')}
- AI assistant: optional, off by default, enabled per organisation with any OpenAI-compatible provider (also self-hosted); acts with the member's rights, changes only after confirmation
- Product user interface: German, French and English

## Pages
${LOCALES.map((l) => `- [${locales[l.lang].meta.title}](${SITE.origin}${markdownPath(l.path)}): ${l.name} – ${locales[l.lang].meta.description}`).join('\n')}

## Optional
- [Full text of all pages](${SITE.origin}/llms-full.txt): every language version in one file
`);
write('llms-full.txt', LOCALES.map((l) => markdown[l.lang]).join('\n---\n\n'));
