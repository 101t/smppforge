import { existsSync, readdirSync, readFileSync } from 'node:fs';

const read = file => readFileSync(`dist/${file}`, 'utf8');
const origin = `https://${read('CNAME').trim()}`;
const errors = [];
const check = (condition, page, message) => {
  if (!condition) errors.push(`${page}: ${message}`);
};

// The build emits these tags with double-quoted attributes.
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(match => match[0]);
const pageFiles = readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html'));
const pages = new Map(pageFiles.map(file => {
  const path = file === 'index.html' ? '/' : `/${file.slice(0, -5)}`;
  const html = read(file);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
  return [path, { html, ids }];
}));
const canonicals = new Set();
const titles = new Set();
const descriptions = new Set();
const incoming = new Set();

check(pages.has('/') && pages.has('/404'), 'dist', 'missing the home page or custom 404');
for (const [path, { html }] of pages) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
  const titleTags = [...head.matchAll(/<title\b[^>]*>([^<]*)<\/title>/g)];
  const meta = (key, value) => tags(head, 'meta').filter(tag => attribute(tag, key) === value);
  const [description] = meta('name', 'description');
  const [robots, ...duplicates] = meta('name', 'robots');
  const canonicalLinks = tags(head, 'link').filter(tag => attribute(tag, 'rel') === 'canonical');
  const canonical = `${origin}${path}`;
  const jsonLd = [...head.matchAll(/<script\b[^>]*\stype="application\/ld\+json"[^>]*>([^<]*)<\/script>/g)];
  const noindex = attribute(robots ?? '', 'content')?.split(/[\s,]+/).includes('noindex');
  const descriptionText = attribute(description ?? '', 'content')?.trim();
  const title = titleTags[0]?.[1].trim();

  check(titleTags.length === 1 && title && !titles.has(title), path, 'expected a unique, nonempty title');
  check(meta('name', 'description').length === 1 && descriptionText && !descriptions.has(descriptionText), path, 'expected a unique, nonempty description');
  titles.add(title);
  descriptions.add(descriptionText);
  check(robots && !duplicates.length && attribute(robots, 'content'), path, 'expected a single robots directive');
  check(tags(html, 'h1').length === 1 && html.includes(`id="root" data-path="${path}"><`), path, 'expected prerendered content with one H1');
  check(path !== '/404' || noindex, path, 'custom 404 must be noindex');

  if (noindex) {
    check(!canonicalLinks.length && !jsonLd.length, path, 'noindex pages should omit canonical and JSON-LD');
  } else {
    canonicals.add(canonical);
    check(canonicalLinks.length === 1 && attribute(canonicalLinks[0], 'href') === canonical, path, `expected canonical ${canonical}`);
    const [ogUrl] = meta('property', 'og:url');
    check(ogUrl && attribute(ogUrl, 'content') === canonical, path, 'Open Graph URL must match the canonical');
    const [ogImage] = meta('property', 'og:image');
    const image = new URL(attribute(ogImage ?? '', 'content') || '/', origin);
    check(image.origin === origin && image.pathname !== '/' && existsSync(`dist${image.pathname}`), path, 'missing built social image');
    try {
      const data = JSON.parse(jsonLd[0]?.[1] ?? 'null');
      const page = data?.['@graph']?.find(node => node['@id'] === `${canonical}#webpage`);
      check(jsonLd.length === 1 && data?.['@context'] === 'https://schema.org' && page?.url === canonical, path, 'expected one JSON-LD graph for the canonical page');
    } catch {
      check(false, path, 'invalid JSON-LD');
    }
  }

  for (const anchor of tags(html, 'a')) {
    const href = attribute(anchor, 'href');
    if (!href) continue;
    const url = new URL(href, canonical);
    if (url.origin !== origin) continue;
    const target = pages.get(url.pathname);
    const fragment = decodeURIComponent(url.hash.slice(1));
    check(target && (!fragment || target.ids.has(fragment)), path, `broken internal link ${href}`);
    if (url.pathname !== path) incoming.add(url.pathname);
  }
}

const sitemap = read('sitemap.xml');
const locations = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g)].map(match => match[1]);
check(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') && sitemap.trimEnd().endsWith('</urlset>'), 'sitemap.xml', 'missing XML sitemap namespace or closing tag');
check(locations.length === canonicals.size && new Set(locations).size === locations.length && locations.every(url => canonicals.has(url)), 'sitemap.xml', 'URLs must match the indexable canonical pages exactly');
const robots = read('robots.txt');
check(robots.split(/\r?\n/).includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt', 'missing the canonical sitemap URL');
check(!/^Disallow:[ \t]*\/[ \t]*(?:#.*)?$/im.test(robots), 'robots.txt', 'site-wide crawl block');
for (const url of canonicals) {
  const { pathname } = new URL(url);
  check(pathname === '/' || incoming.has(pathname), pathname, 'no internal links point to this page');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`SEO checks passed for ${pages.size} HTML pages and ${locations.length} sitemap URLs.`);
}
