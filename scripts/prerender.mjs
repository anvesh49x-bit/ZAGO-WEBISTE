import fs from 'node:fs';
import path from 'node:path';
import { SEO_PAGES } from '../src/data/seoPages.js';
import { BLOG_POSTS } from '../src/data/blogPosts.js';

const BASE_URL = 'https://www.zagorides.in';
const DIST_DIR = path.resolve('dist');
const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPageHtml({ routePath, title, description, bodyHtml, schemaExtra }) {
  const canonical = `${BASE_URL}${routePath}`;
  let html = template.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (tag, raw) => {
    const site = JSON.parse(raw);
    if (!site['@graph']) return tag;
    site['@graph'] = site['@graph'].filter(node => node['@id'] !== BASE_URL + '/#home');
    return '<script type="application/ld+json">' + JSON.stringify(site) + '</script>';
  });
  const isArticle = schemaExtra?.['@type'] === 'Article';
  if (isArticle) html = html.replace('property="og:type" content="website"', 'property="og:type" content="article"');
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': routePath === '/blog' ? 'CollectionPage' : 'WebPage',
    '@id': canonical + '#webpage',
    url: canonical, name: title, description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': BASE_URL + '/#website' },
    publisher: { '@id': BASE_URL + '/#organization' },
  };
  html = html.replace('</head>', '<script type="application/ld+json">' +
    JSON.stringify(pageSchema).replaceAll('<', '\\u003c') + '</script></head>');

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (schemaExtra) {
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(schemaExtra)}</script>\n  </head>`
    );
  }

  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${bodyHtml}</div>`
  );

  if (!html.includes(bodyHtml) || !html.includes('rel="canonical" href="' + canonical + '"') ||
      (html.match(/<h1\b/g) || []).length !== 1) {
    throw new Error('Invalid prerendered page: ' + routePath);
  }
  const outDir = path.join(DIST_DIR, routePath.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

for (const page of Object.values(SEO_PAGES)) {
  const sectionsHtml = page.sections
    .map((s) => `<section><h2>${escapeHtml(s.heading)}</h2><p>${escapeHtml(s.body)}</p></section>`)
    .join('');
  const faqsHtml =
    page.faqs && page.faqs.length
      ? `<section><h2>Frequently Asked Questions</h2><dl>${page.faqs
          .map((f) => `<dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd>`)
          .join('')}</dl></section>`
      : '';
  const linksHtml = (page.relatedLinks || [])
    .map(({href, label}) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`)
    .join(' ')
  const bodyHtml = `<main><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.lead)}</p>${sectionsHtml}${faqsHtml}${linksHtml}</main>`;

  const schemaExtra = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: `${BASE_URL}${page.path}` },
    ],
  };

  buildPageHtml({
    routePath: page.path,
    title: page.title,
    description: page.metaDescription,
    bodyHtml,
    schemaExtra,
  });
}

// /blog index
buildPageHtml({
  routePath: '/blog',
  title: 'ZAGO Rides Blog – Bike Taxi Guides & Rider Tips',
  description:
    'Read guides on booking bike taxi rides in Kanchikacherla, fare selection, 4-digit Ride PIN verification, and 0% commission riding with ZAGO Rides.',
  bodyHtml: `<main><h1>ZAGO Rides Blog</h1><ul>${BLOG_POSTS.map(
    (p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.h1)}</a><p>${escapeHtml(p.excerpt)}</p></li>`
  ).join('')}</ul></main>`,
  schemaExtra: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
    ],
  },
});

// /blog/:slug articles
for (const post of BLOG_POSTS) {
  const bodyHtml = `<main><article><h1>${escapeHtml(post.h1)}</h1><p>${escapeHtml(post.excerpt)}</p>${post.sections
    .map((s) => `<section><h2>${escapeHtml(s.heading)}</h2><p>${escapeHtml(s.body)}</p></section>`)
    .join('')}</article></main>`;

  buildPageHtml({
    routePath: `/blog/${post.slug}`,
    title: post.title,
    description: post.metaDescription,
    bodyHtml,
    schemaExtra: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.h1,
      description: post.metaDescription,
      datePublished: post.publishedDate,
      dateModified: post.updatedDate,
      author: { '@type': 'Organization', name: post.author },
      publisher: { '@id': `${BASE_URL}/#organization` },
      mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    },
  });
}

console.log(`Prerendered ${Object.keys(SEO_PAGES).length + 1 + BLOG_POSTS.length} static SEO routes.`);
