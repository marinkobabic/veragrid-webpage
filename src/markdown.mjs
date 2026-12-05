// Plain Markdown version of one language page, for AI assistants and answer engines (linked from llms.txt
// and from each page as <link rel="alternate" type="text/markdown">). Same facts as the HTML page, no layout.
import { SITE, LOCALES } from './site.mjs';

const bullets = (items) => items.map((i) => `- ${i}`).join('\n');

export function renderMarkdown(t) {
  const own = LOCALES.find((l) => l.lang === t.lang);
  return `# ${t.hero.h1}

> ${t.meta.description}

${t.hero.lead}

${t.hero.stats.map(([n, label]) => `- **${n}** ${label}`).join('\n')}

${t.origin}

Web: ${SITE.origin}${own.path} · ${SITE.email}

## ${t.pain.h2}

${t.pain.items.map(([, h, p]) => `- **${h}:** ${p}`).join('\n')}

## ${t.benefits.h2}

${t.benefits.items.map(([, h, p]) => `- **${h}:** ${p}`).join('\n')}

## ${t.value.h2}

${t.value.items.map((v) => `### ${v.h3}\n\n${v.p} ${v.benefit}`).join('\n\n')}

## ${t.ai.h2}

${t.ai.lead}

${t.ai.items.map(([, h, p]) => `- **${h}:** ${p}`).join('\n')}

**${t.ai.guardTitle}:**

${bullets(t.ai.guard)}

${t.ai.note}

## ${t.flow.h2}

${t.flow.items.map(([h, p], i) => `${i + 1}. **${h}:** ${p}`).join('\n')}

${t.flow.note}

${t.segments.map((s) => `## ${s.eyebrow}: ${s.h2}\n\n${bullets(s.items)}`).join('\n\n')}

## ${t.ownership.h2}

${t.ownership.lead}

${t.ownership.items.map(([h, p]) => `- **${h}:** ${p}`).join('\n')}

![${t.ownership.alt}](${SITE.origin}/assets/screens/ownership-control.jpg)

## ${t.ops.h2}

${t.ops.items.map((o) => `- **${o.h3}** (${o.sub}): ${o.items.join('; ')}.`).join('\n')}

## ${t.tenancy.h2}

${t.tenancy.models.map((m) => `- **${m.tag} – ${m.h3}:** ${m.p}`).join('\n')}

### ${t.tenancy.group.h3}

${t.tenancy.group.p}

${bullets(t.tenancy.group.items)}

${t.tenancy.note}

## ${t.api.h2}

${t.api.p}

${bullets(t.api.items)}

## ${t.data.h2}

${t.data.lead}

${t.data.items.map(([name, desc]) => `- **${name}:** ${desc}`).join('\n')}

${t.data.delivery}

## ${t.why.h2}

${t.why.lead}

${t.why.items.map(([, h, p]) => `- **${h}:** ${p}`).join('\n')}

## ${t.compare.h2}

| ${t.compare.cols.join(' | ')} |
|---|---|---|
${t.compare.rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}

${t.compare.note}

## ${t.security.h2}

${t.security.items.map(([, h, p]) => `- **${h}:** ${p}`).join('\n')}

## ${t.glossary.h2}

${t.glossary.items.map(([term, def]) => `- **${term}:** ${def}`).join('\n')}

## ${t.faq.h2}

${t.faq.items.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## ${t.cta.h2}

${t.cta.steps.map(([h, p], i) => `${i + 1}. **${h}:** ${p}`).join('\n')}

${t.cta.p} ${SITE.email}
`;
}
