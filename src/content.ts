/**
 * Copy and data shared by several pages, the slide decks and the structured data.
 * Keep claims in step with the product: describe what it does for the business, never how it is built.
 */
import { SITE } from './site';

export interface Faq { q: string; a: string }

export interface Video {
  /** YouTube ID. */
  id: string;
  title: string;
  summary: string;
  seconds: number;
  /** YouTube publish time. */
  published: string;
  poster: string;
  /** Anything in the film the product does not do today. */
  note?: string;
}

/** The overview also opens from the homepage hero. */
export const videos: Video[] = [
  {
    id: '-2NZj0wC42E', title: 'Business overview', seconds: 118, published: '2026-10-23T12:30:30-07:00',
    poster: '/videos/own-your-sms-business.jpg',
    summary: `See how ${SITE.name} connects customers to your carriers and where platform fees enter the cost of an SMS.`,
  },
  {
    id: 'CjekBLBUn4w', title: 'Operator console tour', seconds: 706, published: '2026-10-24T13:16:13-07:00',
    poster: '/videos/product-tour.jpg',
    summary: 'Set up a customer, add credit and follow single and bulk sends through the carrier simulator.',
    note: 'The interceptors shown at 9:53 are planned functionality.',
  },
  {
    id: 'P48SFhz8Xr4', title: 'Routing and failover', seconds: 764, published: '2026-11-16T08:35:25-08:00',
    poster: '/videos/routing-tutorial.jpg',
    summary: 'Follow least-cost routing and number lookups, then see how traffic shifts when a carrier fails or runs out of credit.',
  },
];

export const homeFaq: Faq[] = [
  {
    q: `What is ${SITE.name}?`,
    a: `${SITE.name} is SMS gateway software for businesses that send, sell or carry text messages at scale. It connects applications and customers to your carriers. Your team sets the routing, pricing and sender rules.`,
  },
  {
    q: 'Is it a hosted SMS API like Twilio or Vonage?',
    a: `You run ${SITE.name} in your own cloud account or data center. You arrange carrier connectivity and pay carriers directly. We provide the software, updates and support.`,
  },
  {
    q: 'Who is it for?',
    a: 'SMS aggregators and wholesale hubs, mobile operators and MVNOs, and enterprises with high-volume one-time passcode, alert and notification traffic — including banks, fintechs, healthcare providers and public-sector organizations.',
  },
  {
    q: 'How is it priced?',
    a: 'We quote a license per deployment based on traffic, hosting model and support level. Budget separately for carriers, infrastructure and operations.',
  },
  {
    q: 'We run Jasmin today. How hard is it to switch?',
    a: `${SITE.name} supports Jasmin HTTP requests for sending, balances and rates. Test those requests and review any custom scripts before shifting traffic route by route.`,
  },
  {
    q: 'What happens when a carrier goes down?',
    a: 'With failover configured, the gateway can try another carrier. If all routes are unavailable, queued messages may expire. Your refund rules determine how to handle failed delivery.',
  },
];

export const platformFaq: Faq[] = [
  {
    q: 'Which protocols and interfaces are supported?',
    a: 'SMPP 3.4 is the primary interface, with 3.3 compatibility and limited 5.0 broadcast support. Applications use a modern REST API with interactive documentation or the Jasmin-compatible HTTP API, and your team works in a web console.',
  },
  {
    q: 'Can SMPP connections be encrypted?',
    a: 'Yes, by placing a standard TLS proxy or a VPN in front of the gateway. SMPP encryption built into the gateway itself is on our roadmap.',
  },
  {
    q: 'Can our customers manage their own accounts?',
    a: 'Yes. Every customer gets a self-service portal to send messages, follow delivery, see their balance, prices, refund terms, credit history and invoices — and receives email alerts when their balance runs low.',
  },
  {
    q: 'Can separate customers administer their own teams?',
    a: 'Administrators manage all accounts in one installation. Customer users can review their own records. Use separate installations for independent administrators. Delegated reseller administration and single sign-on are unavailable today.',
  },
  {
    q: 'What should we check after a restart?',
    a: 'Verify two-factor sign-in, balances, rates and sender approvals before resuming traffic. Reload consent and regional rules. Reconcile top-ups and pending charges against your records, since a failed save can leave a change missing after restart.',
  },
  {
    q: 'Does it support high availability?',
    a: 'An optional standby server can take over if the active server stops. Test recovery times, balances and pending delivery reports in your deployment. Active-active clustering is planned.',
  },
  {
    q: 'Where does our data live?',
    a: 'You choose where to host the gateway and its records. Carriers process messages for delivery. Review number lookup services, callbacks and monitoring as part of your data flow assessment.',
  },
  {
    q: 'Can we test without touching live carriers?',
    a: 'Yes. A built-in carrier simulator lets you exercise routing, billing, delivery reports and refunds end to end before a single real message is sent.',
  },
];

export const pricingFaq: Faq[] = [
  {
    q: 'Do you charge per message?',
    a: `${SITE.name} is licensed per deployment. We charge no per-message platform fee. Carrier rates and infrastructure costs still apply.`,
  },
  {
    q: 'Is it open source?',
    a: `No. ${SITE.name} is proprietary, commercial software. You license it to run on your own infrastructure; the source code is not distributed. The terms are in our software license agreement at ${SITE.url}/license.`,
  },
  {
    q: 'How does an evaluation work?',
    a: 'We start with a discovery call about your traffic, destinations and carriers, then run a guided proof of concept — usually on the built-in carrier simulator first, then on a share of real traffic — with a solutions engineer alongside your team.',
  },
  {
    q: 'Can we buy through AWS Marketplace?',
    a: 'We contract directly today. Enterprise buyers can discuss custom terms with sales. An AWS Marketplace listing is on the roadmap.',
  },
  {
    q: 'What does support include?',
    a: 'Business plans include business-hours support and every platform update. Enterprise plans add 24×7 support with response-time commitments, hands-on deployment and migration assistance, and input into the roadmap.',
  },
];

export const migrateFaq: Faq[] = [
  {
    q: 'Do our customers need to change their integrations?',
    a: 'Start by testing Jasmin HTTP requests for sending, balance and rate queries. SMPP customers will need to point their connections at the new gateway. Review custom behavior separately.',
  },
  {
    q: 'Can we run Jasmin and SMPP Forge side by side?',
    a: 'Yes — that is the recommended path. Move a share of traffic, compare delivery, latency and billing, then cut over route by route while keeping the original routes available for rollback.',
  },
  {
    q: 'What about our operations scripts?',
    a: 'The familiar commands for users, groups, connectors, routes and filters work for day-to-day operations. Make permanent changes in the web console or the API: changes made on the command line are not yet kept after a restart. Jasmin’s Python interceptor scripts do not carry over, so we review them with you during the evaluation.',
  },
  {
    q: 'How long does a migration take?',
    a: 'Our example plan allows one week for evaluation, three for parallel operation and one for cutover. Custom scripts, approvals and carrier testing can change that schedule.',
  },
];

/* ───────── Comparison ───────── */

export type Mark = true | false | 'partial';

/** Hosted APIs vs open-source gateways vs SMPP Forge — what a buyer weighs. */
export const threeWay: { label: string; cpaas: Mark; oss: Mark; forge: Mark }[] = [
  { label: 'No per-message platform markup', cpaas: false, oss: true, forge: true },
  { label: 'Self-hosted message storage', cpaas: false, oss: true, forge: true },
  { label: 'Bill your own customers: rate cards, invoices, refunds', cpaas: false, oss: 'partial', forge: true },
  { label: 'Compliance controls built in', cpaas: true, oss: false, forge: true },
  { label: 'Ready-made console for operators and customers', cpaas: true, oss: 'partial', forge: true },
  { label: 'Contractual response times available', cpaas: true, oss: false, forge: true },
  { label: 'Built-in reporting tools', cpaas: true, oss: false, forge: true },
];

export type Cell = { v: string; ok: Mark };
const yes = (v: string): Cell => ({ v, ok: true });
const no = (v: string): Cell => ({ v, ok: false });
const part = (v: string): Cell => ({ v, ok: 'partial' });

/** Public vendor documentation, October 2026. Re-check before campaigns. */
export const openSource: { feature: string; forge: Cell; jasmin: Cell; kannel: Cell }[] = [
  { feature: 'License & support', forge: yes('Commercial, vendor-supported'), jasmin: part('Open source, community'), kannel: part('Open source, community') },
  { feature: 'SMPP versions', forge: yes('3.4, 3.3 compatibility, limited 5.0 broadcast'), jasmin: part('3.4'), kannel: part('3.3 · 3.4') },
  { feature: 'Accept customer SMPP connections', forge: yes('Built in'), jasmin: yes('Built in'), kannel: part('Separate add-on') },
  { feature: 'Web console for operators & customers', forge: yes('Built in, 30+ screens'), jasmin: part('Community add-on'), kannel: no('Status page only') },
  { feature: 'Modern REST API with interactive docs', forge: yes('Built in'), jasmin: part('Separate service'), kannel: no('Basic HTTP only') },
  { feature: 'Least-cost & automatic failover routing', forge: yes('Built in, health-aware'), jasmin: yes('Yes'), kannel: part('Prefix rules') },
  { feature: 'Number-portability routing', forge: yes('Built in + local database'), jasmin: part('Lookup routes'), kannel: no('No') },
  { feature: 'Customer billing, rate cards & invoices', forge: yes('Prepaid, postpaid, invoices'), jasmin: part('Balance & quotas'), kannel: no('External') },
  { feature: 'Refunds for undelivered messages', forge: yes('Per country, network & customer'), jasmin: no('No'), kannel: no('External') },
  { feature: 'Sender-ID protection & compliance rules', forge: yes('Built in'), jasmin: part('Via filters & scripts'), kannel: no('External') },
  { feature: 'Signed webhooks & delivery callbacks', forge: yes('Signed, retried'), jasmin: part('Delivery callbacks'), kannel: part('Delivery callbacks') },
  { feature: 'Two-factor sign-in & audit trail', forge: yes('Built in'), jasmin: no('No'), kannel: no('No') },
  { feature: 'Monitoring integration', forge: yes('Dashboards + metrics export'), jasmin: yes('Metrics export'), kannel: part('Status page') },
  { feature: 'Jasmin API & CLI compatibility', forge: part('HTTP API, core commands'), jasmin: yes('Native'), kannel: no('No') },
];

export const landscape = [
  { product: 'Restcomm SMSC (now Mobius Software)', kind: 'Operator SMSC with SS7 / SIGTRAN', licence: 'AGPL-3.0 or commercial', fit: 'Core-network SMSC that must speak SS7', diff: `${SITE.name} sits at the SMPP and HTTP edge — hubbing, billing and routing — alongside your SMSC rather than replacing core signalling.` },
  { product: 'NowSMS', kind: 'SMS & MMS gateway', licence: 'Commercial · Windows, Linux', fit: 'Enterprise SMS / MMS and modem deployments', diff: 'Built for businesses that resell messaging: customer billing and invoicing, refund rules, a compliance engine and a multi-customer console.' },
  { product: 'Ozeki SMS Gateway', kind: 'SMS gateway / SMPP server', licence: 'Commercial · Windows-first', fit: 'Corporate messaging on Windows estates', diff: 'Linux-native and cloud-ready, with least-cost and number-portability routing and per-customer pricing built in.' },
  { product: 'Alaris SMS Platform', kind: 'Wholesale SMS hubbing platform', licence: 'Commercial', fit: 'Carriers hubbing A2P / P2P across many protocols', diff: 'Focused SMPP and HTTP footprint, fast time to production and a direct migration path from Jasmin.' },
  { product: 'CPaaS APIs (Twilio, Vonage, Infobip, Sinch)', kind: 'Hosted messaging APIs', licence: 'Usage-based, vendor-hosted', fit: 'Teams that want SMS without running infrastructure', diff: 'You own the routing, carrier contracts, margins and data residency — no per-message platform fee.' },
];

/* ───────── Sender-ID compliance (public regulator guidance, September 2026) ───────── */

export type Regime = 'required' | 'brand' | 'numeric';
export const regimes: Record<Regime, { label: string; cls: string }> = {
  required: { label: 'Registration required', cls: 'bg-brand-50 text-brand-800 ring-brand-200' },
  brand: { label: 'Brand-protection registry', cls: 'bg-cyan-50 text-cyan-800 ring-cyan-200' },
  numeric: { label: 'Numeric senders only', cls: 'bg-ink-50 text-ink-700 ring-ink-200' },
};

export const senderRules: { market: string; authority: string; regime: Regime; rule: string }[] = [
  { market: 'United States', authority: 'CTIA · The Campaign Registry', regime: 'numeric', rule: 'Business texting uses registered 10DLC numbers, verified toll-free numbers or short codes' },
  { market: 'Canada', authority: 'CWTA · CRTC · CASL', regime: 'numeric', rule: 'Short codes are vetted by CWTA; commercial messages require consent' },
  { market: 'United Kingdom', authority: 'MEF SenderID Protection Registry', regime: 'brand', rule: 'Registered brands — and thousands of look-alike variants — are blocked for everyone else' },
  { market: 'Spain', authority: 'CNMC alias registry', regime: 'required', rule: 'Every alphanumeric sender name sent to Spanish numbers must be pre-registered' },
  { market: 'India', authority: 'TRAI DLT', regime: 'required', rule: 'The business, its 6-character header and each message template must be registered' },
  { market: 'Singapore', authority: 'SGNIC SSIR (IMDA)', regime: 'required', rule: 'Unregistered sender names are shown as “Likely-SCAM” since January 2023' },
  { market: 'Australia', authority: 'ACMA Sender ID Register', regime: 'required', rule: 'All alphanumeric sender names, new and existing, must be registered from July 2026' },
  { market: 'Türkiye', authority: 'BTK · İYS · KVKK', regime: 'required', rule: 'Names must match a trade name or brand; commercial SMS needs İYS consent' },
];
export const regimeCount = (r: Regime) => senderRules.filter(x => x.regime === r).length;

/* ───────── Roadmap ───────── */

export const roadmap = {
  available: [
    'SMPP and HTTP gateway with operator console and customer portal',
    'Least-cost, failover and number-portability routing',
    'Prepaid and postpaid billing, rate cards, invoices and refund rules',
    'Optional message queuing and carrier failover',
    'Fraud Shield against SMS pumping, and a one-time passcode API',
    'Sender-ID registry with look-alike protection',
    'Regional rules via API, with UTC quiet hours and reload after restart',
    'Automatic takeover by a standby server',
    'Bulk campaigns of up to 100,000 messages with optional persistent storage',
    'Rich messages: flash alerts, contact cards, push links and more',
    'Analytics, revenue and margin reports, low-balance alerts',
  ],
  next: [
    'SMPP encryption built into the gateway',
    'Interceptors: your own rules on messages in flight',
    'Permanent storage for regional rules and consent, with local-time quiet hours',
    'Active-active clustering',
    'Kubernetes Helm charts',
    'AWS Marketplace listing',
    'Carrier SLA monitoring and automated alerting',
    'White-label console branding',
  ],
};

/** Plain-language figures that are true of the product today. */
export const proofPoints = [
  { value: '2', label: 'billing models', sub: 'prepaid and postpaid' },
  { value: '100K', label: 'messages per campaign', sub: 'with progress tracking' },
  { value: '30+', label: 'console screens', sub: 'for your team and your customers' },
  { value: '24×7', label: 'support available', sub: 'under an Enterprise agreement' },
];
