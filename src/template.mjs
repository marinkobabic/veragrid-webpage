// Renders one language version of the landing page from a locale object (src/locales/*.mjs).
import { SITE, LOCALES } from './site.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (items, cls = 'checks') => `<ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const url = (path) => SITE.origin + path;
export const markdownPath = (path) => `${path}index.md`;
const MODIFIED = new Date().toISOString().slice(0, 10);
// Tile icon from the customer introduction deck: white pictogram in an indigo circle.
const icon = (name) => `<span class="icon" aria-hidden="true"><img src="/assets/icons/${name}.png" alt="" width="22" height="22" loading="lazy"></span>`;
// Swiss flag: white cross on red, arms one sixth longer than wide.
const SWISS_FLAG = '<svg class="flag" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="#DA291C"/><path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff"/></svg>';
// The VeraGrid mark as in the customer introduction deck: white V with a lavender bar on indigo.
const LOGO = '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#4F46E5"/><path d="M11 10.5h10" stroke="#A5A0FF" stroke-width="2.6" stroke-linecap="round"/><path d="M8 10.5 16 23l8-12.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function head(t) {
  const alternates = LOCALES.map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${url(l.path)}">`).join('\n  ');
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.meta.title)}</title>
  <meta name="description" content="${esc(t.meta.description)}">
  <meta name="keywords" content="${esc(t.meta.keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="${url(t.path)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${url('/')}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${esc(t.meta.title)}">
  <meta property="og:description" content="${esc(t.meta.description)}">
  <meta property="og:url" content="${url(t.path)}">
  <meta property="og:image" content="${url(`/assets/og-${t.lang}.png`)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(t.hero.h1)}">
  <meta property="og:locale" content="${t.ogLocale}">
  ${LOCALES.filter((l) => l.lang !== t.lang).map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}">`).join('\n  ')}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(t.meta.title)}">
  <meta name="twitter:description" content="${esc(t.meta.description)}">
  <meta name="twitter:image" content="${url(`/assets/og-${t.lang}.png`)}">
  <meta name="author" content="${SITE.name}">
  <link rel="alternate" type="text/markdown" href="${url(markdownPath(t.path))}" title="${esc(t.meta.title)} (Markdown)">
  <meta name="theme-color" content="#4F46E5">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="/assets/favicon-16.png" sizes="16x16" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="application-name" content="${SITE.name}">
  <meta name="apple-mobile-web-app-title" content="${SITE.name}">
  <link rel="preload" href="/assets/fonts/carlito-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/caladea-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/styles.css">
  <script type="application/ld+json">${JSON.stringify(structuredData(t))}</script>`;
}

// Structured data for search engines and AI assistants: organisation, site, product and FAQ.
function structuredData(t) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': `${SITE.origin}/#org`, name: SITE.name, url: url('/'), logo: url('/assets/logo-512.png'), email: SITE.email,
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, availableLanguage: ['de', 'fr', 'en'] },
        address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: SITE.country },
        areaServed: ['CH', 'LI', 'DE', 'AT'], knowsAbout: t.glossary.items.map(([term]) => term),
      },
      { '@type': 'WebSite', '@id': `${SITE.origin}/#site`, name: SITE.name, url: url('/'), inLanguage: LOCALES.map((l) => l.lang), publisher: { '@id': `${SITE.origin}/#org` } },
      {
        '@type': 'WebPage', '@id': `${url(t.path)}#page`, url: url(t.path), name: t.meta.title, description: t.meta.description,
        inLanguage: t.lang, isPartOf: { '@id': `${SITE.origin}/#site` }, about: { '@id': `${SITE.origin}/#product` },
        dateModified: MODIFIED, primaryImageOfPage: url(`/assets/og-${t.lang}.png`),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.lead'] },
      },
      {
        '@type': 'SoftwareApplication', '@id': `${SITE.origin}/#product`, name: SITE.name, url: url(t.path), image: url('/assets/logo-512.png'),
        applicationCategory: 'BusinessApplication', applicationSubCategory: t.meta.category,
        operatingSystem: 'Web; Linux (Kubernetes) for self-hosting', description: t.meta.description,
        featureList: t.value.items.map((i) => i.h3), audience: { '@type': 'BusinessAudience', audienceType: t.meta.audience },
        countriesSupported: ['CH', 'LI', 'DE', 'AT'], availableLanguage: ['de', 'fr', 'en'], publisher: { '@id': `${SITE.origin}/#org` },
      },
      {
        '@type': 'DefinedTermSet', '@id': `${url(t.path)}#glossary`, name: t.glossary.h2, inLanguage: t.lang,
        hasDefinedTerm: t.glossary.items.map(([term, description]) => ({ '@type': 'DefinedTerm', name: term, description })),
      },
      {
        '@type': 'FAQPage', '@id': `${url(t.path)}#faq`, inLanguage: t.lang,
        mainEntity: t.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

function topbar(t) {
  const n = t.nav;
  const langs = LOCALES.map((l) => `<a href="${l.path}" hreflang="${l.lang}" lang="${l.lang}"${l.lang === t.lang ? ' aria-current="true"' : ''} title="${esc(l.name)}">${l.lang.toUpperCase()}</a>`).join('');
  return `<a class="skip" href="#main">${esc(n.skip)}</a>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="${t.path}" aria-label="${esc(n.home)}">${LOGO}${SITE.name}</a>
      <nav class="nav" aria-label="${esc(n.label)}">
        <a href="#nutzen">${esc(n.value)}</a><a href="#ki">${esc(n.ai)}</a><a href="#ablauf">${esc(n.flow)}</a><a href="#betrieb">${esc(n.ops)}</a>
        <a href="#api">${esc(n.api)}</a><a href="#warum">${esc(n.why)}</a><a href="#faq">${esc(n.faq)}</a>
      </nav>
      <nav class="lang" aria-label="${esc(n.language)}">${langs}</nav>
      <a class="btn btn-small" href="#kontakt">${esc(n.demo)}</a>
    </div>
  </header>`;
}

function hero(t) {
  const h = t.hero;
  const m = h.mock;
  return `<section class="hero">
      <div class="wrap">
        <div class="hero-grid">
          <div>
            <p class="origin-badge">${SWISS_FLAG}${esc(t.origin)}</p>
            <p class="eyebrow">${esc(h.eyebrow)}</p>
            <h1>${esc(h.h1)}</h1>
            <p class="lead">${esc(h.lead)}</p>
            <div class="hero-actions"><a class="btn" href="#kontakt">${esc(h.cta)}</a><a class="btn btn-ghost" href="#nutzen">${esc(h.cta2)}</a></div>
            ${list(h.points, 'hero-points')}
          </div>
          <figure class="hero-card" aria-label="${esc(m.aria)}">
            <span class="mock-label">${esc(m.label)}</span>
            <div class="mock-input">Ivan Petrov<span class="caret" aria-hidden="true"></span></div>
            <div class="mock-filters">${m.filters.map((f) => `<span>${esc(f)}</span>`).join('')}</div>
            <ul class="mock-hits">${m.hits.map(([cls, badge, name, score]) => `<li><span class="badge badge-${cls}">${esc(badge)}</span><strong>${esc(name)}</strong><span class="score">${score}</span></li>`).join('')}</ul>
            <figcaption>${esc(m.caption)}</figcaption>
          </figure>
        </div>
        <ul class="stats">${h.stats.map(([n, label]) => `<li><strong>${esc(n)}</strong><span>${esc(label)}</span></li>`).join('')}</ul>
      </div>
    </section>`;
}

const sectionHead = (s) => `${s.eyebrow ? `<p class="eyebrow">${esc(s.eyebrow)}</p>` : ''}<h2>${esc(s.h2)}</h2>${s.lead ? `<p class="lead-narrow">${esc(s.lead)}</p>` : ''}`;
const tileHead = (ic, h) => `<div class="tile-head">${icon(ic)}<h3>${esc(h)}</h3></div>`;

function body(t) {
  return `${hero(t)}

    <section class="section section-tint">
      <div class="wrap">${sectionHead(t.pain)}
        <div class="grid grid-4">${t.pain.items.map(([ic, h, p]) => `<article class="tile">${tileHead(ic, h)}<p>${esc(p)}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="section" id="nutzen">
      <div class="wrap">${sectionHead(t.benefits)}
        <div class="benefits">${t.benefits.items.map(([ic, h, p]) => `<article class="benefit-row"><div class="benefit-label">${icon(ic)}<h3>${esc(h)}</h3></div><div class="benefit-text"><p>${esc(p)}</p></div></article>`).join('')}</div>
      </div>
    </section>

    <section class="section section-tint" id="mehrwert">
      <div class="wrap">${sectionHead(t.value)}
        <div class="grid grid-3">${t.value.items.map((v) => `<article class="tile">${tileHead(v.icon, v.h3)}<p>${esc(v.p)}</p><p class="benefit">${esc(v.benefit)}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="section ai" id="ki">
      <div class="wrap">${sectionHead(t.ai)}
        <div class="ai-grid">
          <div class="grid grid-2">${t.ai.items.map(([ic, h, p]) => `<article class="tile">${tileHead(ic, h)}<p>${esc(p)}</p></article>`).join('')}</div>
          <aside class="guard">
            <div class="tile-head">${icon('sparkle')}<h3>${esc(t.ai.guardTitle)}</h3></div>
            ${list(t.ai.guard)}
          </aside>
        </div>
        <p class="note">${esc(t.ai.note)}</p>
      </div>
    </section>

    <section class="section section-tint" id="ablauf">
      <div class="wrap">${sectionHead(t.flow)}
        <ol class="flow">${t.flow.items.map(([h, p], i) => `<li class="tile"><span class="step" aria-hidden="true">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
        <p class="note">${esc(t.flow.note)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap grid grid-2">${t.segments.map((s) => `<article class="tile"><div class="tile-head">${icon(s.icon)}<p class="eyebrow segment-eyebrow">${esc(s.eyebrow)}</p></div><h2>${esc(s.h2)}</h2>${list(s.items)}</article>`).join('')}</div>
    </section>

    <section class="section section-tint" id="eigentum">
      <div class="wrap showcase">
        <div>${sectionHead(t.ownership)}
          <ul class="points">${t.ownership.items.map(([h, p]) => `<li><strong>${esc(h)}</strong><span>${esc(p)}</span></li>`).join('')}</ul>
        </div>
        <figure class="screenshot">
          <picture>
            <source srcset="/assets/screens/ownership-control.webp" type="image/webp">
            <img src="/assets/screens/ownership-control.jpg" width="800" height="499" loading="lazy" decoding="async" alt="${esc(t.ownership.alt)}">
          </picture>
          <figcaption>${esc(t.ownership.caption)}</figcaption>
        </figure>
      </div>
    </section>

    <section class="section" id="betrieb">
      <div class="wrap">${sectionHead(t.ops)}
        <div class="grid grid-3">${t.ops.items.map((p) => `<article class="tile${p.featured ? ' plan-featured' : ''}">${tileHead(p.icon, p.h3)}<p class="plan-sub">${esc(p.sub)}</p>${list(p.items)}</article>`).join('')}</div>
      </div>
    </section>

    <section class="section section-tint" id="mandanten">
      <div class="wrap">${sectionHead(t.tenancy)}
        <div class="tenancy">${t.tenancy.models.map((m) => `<article class="model"><h3><span class="model-tag">${esc(m.tag)}</span>${esc(m.h3)}</h3><p>${esc(m.p)}</p><div class="dbs">${m.dbs.map((d) => `<span>${esc(d)}</span>`).join('')}</div></article>`).join('')}</div>
        <article class="model group">
          <div class="tile-head">${icon('building')}<h3>${esc(t.tenancy.group.h3)}</h3></div>
          <p>${esc(t.tenancy.group.p)}</p>
          ${list(t.tenancy.group.items)}
        </article>
        <p class="note">${esc(t.tenancy.note)}</p>
      </div>
    </section>

    <section class="section" id="api">
      <div class="wrap grid grid-2 api-grid">
        <div>${sectionHead(t.api)}<p>${esc(t.api.p)}</p>${list(t.api.items)}</div>
        <pre class="code" aria-label="${esc(t.api.codeLabel)}"><code><span class="c-k">POST</span> /api/screening/name-check/search
<span class="c-p">{</span>
  <span class="c-s">"name"</span>: <span class="c-v">"Ivan Petrov"</span>,
  <span class="c-s">"country"</span>: <span class="c-v">"RU"</span>,
  <span class="c-s">"threshold"</span>: <span class="c-n">85</span>,
  <span class="c-s">"sensitivity"</span>: <span class="c-n">90</span>,
  <span class="c-s">"includeLowQuality"</span>: <span class="c-n">false</span>,
  <span class="c-s">"facets"</span>: [<span class="c-v">"type_individual"</span>, <span class="c-v">"sanctions_embargo"</span>]
<span class="c-p">}</span></code></pre>
      </div>
    </section>

    <section class="section section-tint">
      <div class="wrap">${sectionHead(t.data)}
        <div class="grid grid-4 sources-grid">${t.data.items.map(([name, desc]) => `<article class="tile source"><h3>${esc(name)}</h3><p>${esc(desc)}</p></article>`).join('')}</div>
        <p class="note">${esc(t.data.delivery)}</p>
      </div>
    </section>

    <section class="section" id="warum">
      <div class="wrap">${sectionHead(t.why)}
        <div class="grid grid-3">${t.why.items.map(([ic, h, p]) => `<article class="tile">${tileHead(ic, h)}<p>${esc(p)}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="section section-tint" id="vergleich">
      <div class="wrap">${sectionHead(t.compare)}
        <div class="table-wrap"><table class="compare">
          <thead><tr>${t.compare.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
          <tbody>${t.compare.rows.map(([k, a, b]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody>
        </table></div>
        <p class="note">${esc(t.compare.note)}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">${sectionHead(t.security)}
        <div class="grid grid-4">${t.security.items.map(([ic, h, p]) => `<article class="tile">${tileHead(ic, h)}<p>${esc(p)}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="section section-tint" id="glossar">
      <div class="wrap">${sectionHead(t.glossary)}
        <dl class="glossary">${t.glossary.items.map(([term, def]) => `<div class="term"><dt>${esc(term)}</dt><dd>${esc(def)}</dd></div>`).join('')}</dl>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="wrap">${sectionHead(t.faq)}
        <div class="faq">${t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
      </div>
    </section>

    <section class="section cta" id="kontakt">
      <div class="wrap cta-inner">
        <h2>${esc(t.cta.h2)}</h2><p class="cta-lead">${esc(t.cta.p)}</p>
        <ol class="next-steps">${t.cta.steps.map(([h, p], i) => `<li><span class="step" aria-hidden="true">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
        <a class="btn btn-light" href="mailto:${SITE.email}?subject=${encodeURIComponent(t.cta.subject)}">${esc(t.cta.button)}</a>
      </div>
    </section>`;
}

export function renderPage(t) {
  return `<!doctype html>
<html lang="${t.lang}">
<head>
  ${head(t)}
</head>
<body>
  ${topbar(t)}
  <main id="main">
    ${body(t)}
  </main>
  <footer class="footer">
    <div class="wrap footer-inner">
      <span>© ${new Date().getFullYear()} ${SITE.name} · ${esc(t.origin)} · ${esc(t.footer.tagline)}</span>
      <span>${LOCALES.map((l) => `<a href="${l.path}" hreflang="${l.lang}">${esc(l.name)}</a>`).join(' · ')} · <a href="mailto:${SITE.email}">${SITE.email}</a></span>
    </div>
    <div class="wrap credits">
      <a href="https://fontawesome.com/license/free" rel="license noopener">${esc(t.footer.icons)}</a> · <a href="/assets/fonts/OFL.txt" rel="license">${esc(t.footer.fonts)}</a>
    </div>
  </footer>
</body>
</html>
`;
}
