/**
 * Per-route metadata. The prerender script writes it into each page's <head> (with structured data)
 * and builds the sitemap from it; the client keeps title and tags current on in-app navigation.
 * Adding a page: add its route here and in App.tsx.
 */
import { SITE } from './site';

export interface RouteMeta {
  path: string;
  /** Full document title. */
  title: string;
  description: string;
  /** Short name for breadcrumbs. */
  name: string;
  software?: boolean;
  noindex?: boolean;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/', name: 'Home', software: true,
    title: `${SITE.name} — Self-Hosted SMS Gateway & SMPP Platform`,
    description: 'Run a self-hosted SMS gateway with your own carriers. Manage routing, billing and delivery reports with no per-message platform fee.',
  },
  {
    path: '/platform', name: 'Platform', software: true,
    title: `SMPP Gateway Features: SMS Routing & Billing | ${SITE.name}`,
    description: 'Explore SMPP and HTTP connections, least-cost routing, carrier failover, billing, sender controls and deployment options for your SMS gateway.',
  },
  {
    path: '/solutions', name: 'Solutions',
    title: `SMS Gateway for Aggregators, MVNOs & Enterprises | ${SITE.name}`,
    description: 'Explore self-hosted SMS gateway use cases for aggregators, mobile operators, MVNOs and enterprises, from wholesale messaging to customer notifications.',
  },
  {
    path: '/security', name: 'Security & compliance',
    title: `Security & SMS Compliance | ${SITE.name}`,
    description: 'Two-factor sign-in, audit trails, Fraud Shield against SMS pumping, and built-in rules for sender IDs, opt-in and quiet hours — on infrastructure you control.',
  },
  {
    path: '/compare', name: 'Compare',
    title: `SMS Gateway Comparison: ${SITE.name} vs Jasmin, Kannel & CPaaS`,
    description: 'Compare SMPP Forge with Jasmin, Kannel, commercial SMS gateways and hosted CPaaS APIs on routing, billing, compliance, support and ownership.',
  },
  {
    path: '/migrate-from-jasmin', name: 'Migrate from Jasmin',
    title: `Jasmin SMS Gateway Migration Guide | ${SITE.name}`,
    description: 'Review Jasmin HTTP compatibility, test custom integrations and compare delivery and billing before migrating routes to SMPP Forge.',
  },
  {
    path: '/pricing', name: 'Pricing',
    title: `SMS Gateway Pricing & Deployment Licensing | ${SITE.name}`,
    description: 'SMPP Forge is licensed per deployment, with no markup on every message. Start with a guided evaluation, then choose Business or Enterprise support.',
  },
  {
    path: '/company', name: 'Company',
    title: `About ${SITE.name} — Messaging Infrastructure You Own`,
    description: `${SITE.name} builds carrier-grade SMS software for operators, aggregators and enterprises worldwide. Headquartered in ${SITE.hq.city}.`,
  },
  {
    path: '/contact', name: 'Request a demo',
    title: `Request a Demo | ${SITE.name}`,
    description: `See ${SITE.name} on your own traffic. Tell us about your messaging business and our team will reply within ${SITE.responseTime} to schedule a tailored demo.`,
  },
  {
    path: '/slides/overview', name: 'Company overview deck',
    title: `Company Overview Deck | ${SITE.name}`,
    description: `A plain-language overview of ${SITE.name}: the problem we solve, how the platform works, who it is for and where it is going.`,
  },
  {
    path: '/slides/sales', name: 'Sales deck',
    title: `Why ${SITE.name} — Sales Deck`,
    description: `Explore ${SITE.name} licensing, routing, failover and sender controls, with an illustrative cost comparison and migration plan.`,
  },
  {
    path: '/privacy', name: 'Privacy policy',
    title: `Privacy Policy | ${SITE.name}`,
    description: `How ${SITE.name} handles personal data collected through this website and when you contact us.`,
  },
  {
    path: '/terms', name: 'Terms of use',
    title: `Terms of Use | ${SITE.name}`,
    description: `Terms governing the use of the ${SITE.name} website.`,
  },
  {
    path: '/license', name: 'Software license',
    title: `Software License Agreement | ${SITE.name}`,
    description: `The commercial license for ${SITE.name}: proprietary software, licensed per deployment.`,
  },
];

export const NOT_FOUND: RouteMeta = {
  path: '/404', name: 'Page not found', noindex: true,
  title: `Page not found | ${SITE.name}`,
  description: 'The page you were looking for does not exist.',
};

export const OG_IMAGE = `${SITE.url}/og-image.png`;
export const OG_IMAGE_ALT = `${SITE.name} — ${SITE.tagline}`;
export const canonical = (path: string) => `${SITE.url}${path}`;

export function routeFor(pathname: string): RouteMeta {
  let path: string;
  try {
    path = decodeURI(pathname).toLowerCase().replace(/\/+$/, '');
  } catch {
    return NOT_FOUND;
  }
  const route = path === '/index.html' ? '/' : path.replace(/\.html$/, '') || '/';
  return ROUTES.find(r => r.path === route) ?? NOT_FOUND;
}

/* ───────── Structured data ───────── */

const HOME_URL = canonical('/');
const ORG_ID = `${HOME_URL}#organization`;
const WEBSITE_ID = `${HOME_URL}#website`;
const SOFTWARE_ID = `${HOME_URL}#software`;

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: HOME_URL,
    logo: `${SITE.url}/icon-512.png`,
    email: SITE.infoEmail,
    slogan: SITE.tagline,
    address: { '@type': 'PostalAddress', addressLocality: SITE.hq.city, addressRegion: SITE.hq.region, addressCountry: SITE.hq.countryCode },
    areaServed: 'Worldwide',
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email: SITE.salesEmail, areaServed: 'Worldwide', availableLanguage: ['English'] },
      { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.infoEmail, areaServed: 'Worldwide', availableLanguage: ['English'] },
    ],
  };
}

function software() {
  return {
    '@type': 'SoftwareApplication',
    '@id': SOFTWARE_ID,
    name: SITE.name,
    url: canonical('/platform'),
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'SMS gateway',
    operatingSystem: 'Linux',
    description: 'Self-hosted, carrier-grade SMPP and SMS gateway with routing, billing, compliance and an operator console for mobile operators, SMS aggregators and enterprises.',
    publisher: { '@id': ORG_ID },
    featureList: [
      'SMPP 3.4 with 3.3 compatibility and limited 5.0 broadcast support',
      'REST and Jasmin-compatible HTTP APIs',
      'Least-cost, failover and number-portability routing',
      'Prepaid and postpaid billing, rate cards, invoices and refund rules',
      'Optional persistent queuing and delivery reports',
      'Sender-ID registry and regional compliance engine',
      'Fraud Shield against SMS pumping',
      'One-time passcode (verification) API',
      'Operator console and customer self-service portal',
    ],
  };
}

function structuredData(meta: RouteMeta) {
  const url = canonical(meta.path);
  const breadcrumbs = meta.path === '/' ? undefined : { '@id': `${url}#breadcrumbs` };
  const graph: object[] = [
    organization(),
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: HOME_URL, name: SITE.name, publisher: { '@id': ORG_ID }, inLanguage: 'en-US' },
    {
      '@type': meta.path === '/company' ? 'AboutPage' : meta.path === '/contact' ? 'ContactPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en-US',
      breadcrumb: breadcrumbs,
      about: meta.software ? { '@id': SOFTWARE_ID } : undefined,
    },
  ];
  if (breadcrumbs) {
    graph.push({
      '@type': 'BreadcrumbList',
      ...breadcrumbs,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOME_URL },
        { '@type': 'ListItem', position: 2, name: meta.name, item: url },
      ],
    });
  }
  if (meta.software) graph.push(software());
  return { '@context': 'https://schema.org', '@graph': graph };
}

/* ───────── <head> markup for prerendered pages ───────── */

export const escapeMarkup = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function headTags(meta: RouteMeta): string {
  const tags = `data-route-seo="${escapeMarkup(meta.path)}"`;
  const url = escapeMarkup(canonical(meta.path));
  const title = escapeMarkup(meta.title);
  const description = escapeMarkup(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    ...(meta.noindex ? [] : [
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeMarkup(SITE.name)}" />`,
      `<meta property="og:locale" content="en_US" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${escapeMarkup(OG_IMAGE)}" />`,
      `<meta property="og:image:type" content="image/png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeMarkup(OG_IMAGE_ALT)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${escapeMarkup(OG_IMAGE)}" />`,
      `<meta name="twitter:image:alt" content="${escapeMarkup(OG_IMAGE_ALT)}" />`,
      `<script type="application/ld+json">${JSON.stringify(structuredData(meta)).replace(/</g, '\\u003c')}</script>`,
    ]),
  ].map(tag => tag.replace(/^<\w+/, start => `${start} ${tags}`)).join('\n    ');
}
