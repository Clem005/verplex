// Turns every page into a static HTML file after `vite build`, so search
// engines and link previews see the full content, title and description
// without running JavaScript. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, seo, notFoundSeo, site, structuredData } = server;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const base = (process.env.SITE_URL || site.url || '').replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Template is missing ${pattern}`);
  return html.replace(pattern, replacement);
}

function page(url, meta, { noindex = false } = {}) {
  const t = esc(meta.title);
  const d = esc(meta.description);
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${d}" />`);
  html = setTag(html, /<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${t}" />`);
  html = setTag(html, /<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${d}" />`);
  html = setTag(html, /<meta\s+name="twitter:title"[\s\S]*?\/>/, `<meta name="twitter:title" content="${t}" />`);
  html = setTag(html, /<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${d}" />`);
  if (noindex) html = setTag(html, /<meta\s+name="robots"[^>]*\/>/, '<meta name="robots" content="noindex" />');

  const extra = [];
  if (base && !noindex) {
    const href = base + (url === '/' ? '/' : url);
    extra.push(`<link rel="canonical" href="${href}" />`);
    extra.push(`<meta property="og:url" content="${href}" />`);
    extra.push(`<link rel="alternate" hreflang="en-za" href="${href}" />`);
  }
  if (base) {
    extra.push(`<meta property="og:image" content="${base}/og-image.png" />`);
    extra.push('<meta property="og:image:width" content="1200" />');
    extra.push('<meta property="og:image:height" content="630" />');
    extra.push(`<meta name="twitter:image" content="${base}/og-image.png" />`);
  }
  for (const data of noindex ? [] : structuredData(url)) {
    extra.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  }
  html = setTag(html, /<!--seo-extra-->/, extra.join('\n    '));
  html = setTag(html, /<!--app-->/, render(url));
  return html;
}

const routes = Object.keys(seo);
for (const url of routes) {
  // /services -> services.html, which Netlify, Vercel (cleanUrls), Cloudflare Pages and vite preview all serve at /services.
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url.slice(1)}.html`);
  fs.writeFileSync(file, page(url, seo[url]));
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404', notFoundSeo, { noindex: true }));

let robots = 'User-agent: *\nAllow: /\n';
if (base) {
  const urls = routes
    .map(
      (u) =>
        `  <url><loc>${base}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${seo[u].priority.toFixed(1)}</priority></url>`,
    )
    .join('\n');
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots += `\nSitemap: ${base}/sitemap.xml\n`;
} else {
  console.warn('\n  ! No site URL set (src/config.ts "url" or SITE_URL). Skipped sitemap.xml, canonical links and og:image.\n');
}
fs.writeFileSync(path.join(dist, 'robots.txt'), robots);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} pages and 404.html${base ? ' with sitemap.xml' : ''}.`);
