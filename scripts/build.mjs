// Generates the static site for GitHub Pages: one page per language, sitemap.xml and llms.txt.
// Run with `node scripts/build.mjs` after changing anything in src/. The generated files are committed.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, LOCALES } from '../src/site.mjs';
import { renderPage } from '../src/template.mjs';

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
  if (JSON.stringify(shape(locales[l.lang])) !== reference) throw new Error(`Locale "${l.lang}" does not match the shape of "de".`);
}

const write = (file, content) => {
  const path = join(root, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`wrote ${file}`);
};

for (const l of LOCALES) write(l.file, renderPage(locales[l.lang]));

const today = new Date().toISOString().slice(0, 10);
const links = LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${SITE.origin}${a.path}"/>`).join('\n');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LOCALES.map((l) => `  <url>
    <loc>${SITE.origin}${l.path}</loc>
    <lastmod>${today}</lastmod>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}/"/>
  </url>`).join('\n')}
</urlset>
`);

// llms.txt (llmstxt.org): a plain summary for AI assistants and answer engines, built from the English text.
const en = locales.en;
write('llms.txt', `# ${SITE.name}

> ${en.meta.description}

${en.faq.items[0][1]}

Audience: ${en.meta.audience}.

## Pages
${LOCALES.map((l) => `- [${SITE.name} (${l.name})](${SITE.origin}${l.path})`).join('\n')}

## Key capabilities
${en.value.items.map((v) => `- **${v.h3}:** ${v.p}`).join('\n')}

## Workflow
${en.flow.items.map(([h, p]) => `- **${h}:** ${p}`).join('\n')}

## Deployment
${en.ops.items.map((o) => `- **${o.h3}** (${o.sub}): ${o.items.join('; ')}.`).join('\n')}

## Data sources
${en.data.items.map((d) => `- ${d}`).join('\n')}

## FAQ
${en.faq.items.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Contact
- ${SITE.email}
`);
