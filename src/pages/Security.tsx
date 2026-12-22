import {
  Server, EyeOff, MapPinned, KeyRound, UserCheck, ShieldAlert, History, Lock, Webhook, Ban, UserX, Radar, Gavel, ShieldCheck,
} from 'lucide-react';
import { Page } from '../components/Layout';
import { Container, Section, SectionHead, ButtonLink, FeatureCard, CheckList, StatTile, PageHero, CtaBand } from '../components/ui';
import { ComplianceCard } from '../components/Visuals';
import { senderRules, regimes, regimeCount } from '../content';
import { SITE } from '../site';

const SOVEREIGNTY = [
  { icon: Server, title: 'Self-hosted by design', body: `${SITE.name} runs in your cloud account or data center. You choose which carriers, lookup providers and monitoring systems receive traffic data.` },
  { icon: EyeOff, title: 'Log review', body: 'Review number masking, access to exports and retention settings with your operations team before handling live traffic.' },
  { icon: MapPinned, title: 'Data residency, your way', body: 'Choose the hosting region. Include backups, logs and downstream carrier connections in your residency review.' },
];

const CONTROLS = [
  { icon: KeyRound, title: 'Two-factor sign-in', body: 'Users can enable authenticator verification with backup codes. Confirm enrollment after restarts because a failed reload can leave accounts without a second factor.' },
  { icon: UserCheck, title: 'Role-based access', body: 'Administrators manage the whole instance. Customers see their own account and invoices. Separate administrative teams require separate instances.' },
  { icon: ShieldAlert, title: 'IP allowlists & rate limits', body: 'Restrict access by network, per account, and slow down abusive clients automatically.' },
  { icon: History, title: 'Audit trail', body: 'Review administrative changes by user and time. Enable persistent storage to keep audit history across restarts.' },
  { icon: Lock, title: 'Encrypted connections', body: 'Put the console, API and SMPP behind your own TLS proxy or VPN. SMPP encryption built into the gateway is on our roadmap.' },
  { icon: Webhook, title: 'Signed notifications', body: 'Verify signed webhook events and reconcile against reports. Events can be lost during a restart or when the queue fills.' },
  { icon: Ban, title: 'Callback protection', body: 'The gateway checks callback destinations to reduce the risk of requests reaching internal services.' },
  { icon: UserX, title: 'Instant suspension', body: 'Suspend a customer or a group of accounts while investigating suspicious traffic.' },
  { icon: Radar, title: 'Fraud Shield', body: 'Set limits by number, range and country. Monitor passcode conversion for signs of SMS pumping. Counters reset on restart.' },
];

const REGULATIONS = [
  { name: 'GDPR', where: 'European Union', how: 'Data minimization, regional hosting, access control and audit trails.' },
  { name: 'TCPA & CTIA guidelines', where: 'United States', how: 'Opt-in checks, quiet hours and numeric-sender enforcement.' },
  { name: 'CASL', where: 'Canada', how: 'Opt-in checks for commercial electronic messages.' },
  { name: 'KVKK & İYS', where: 'Türkiye', how: 'Opt-in checks and registered, brand-matched sender names.' },
  { name: 'TRAI DLT', where: 'India', how: 'Registered sender headers enforced per destination.' },
  { name: 'SSIR', where: 'Singapore', how: 'Check senders against the approved names you load for Singapore.' },
];

const POSTURE = [
  ['Two-factor sign-in', 'Built in'],
  ['Audit trail', 'Configurable'],
  ['IP allowlists', 'Per account'],
  ['Sender-name registry', 'Built in'],
  ['Quiet hours', 'UTC'],
  ['Gateway hosting', 'Your servers'],
] as const;

function TrustPanel() {
  return (
    <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 ring-1 ring-emerald-400/30"><ShieldCheck className="h-5 w-5 text-emerald-300" aria-hidden /></span>
        <div>
          <div className="font-semibold text-white">Gateway controls</div>
          <div className="text-xs text-ink-300">Options for your deployment</div>
        </div>
      </div>
      <ul className="mt-6 divide-y divide-white/10">
        {POSTURE.map(([what, status]) => (
          <li key={what} className="flex items-center justify-between gap-3 py-3 text-sm">
            <span className="text-ink-100">{what}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Security() {
  return (
    <Page>
      <PageHero
        eyebrow="Security & compliance"
        title={<>Control access to <span className="text-gradient">your SMS gateway.</span></>}
        lead="Review account access, sender approvals and traffic limits with your security team. See which settings your operators manage and what to verify before launch."
        actions={<><ButtonLink to="/contact" size="lg" arrow>Talk to our team</ButtonLink><ButtonLink href="#markets" size="lg" variant="ghost-dark">Sender rules by market</ButtonLink></>}
        aside={<TrustPanel />}
      />

      <Section>
        <Container>
          <SectionHead eyebrow="Data sovereignty" title="Map the journey of your message data"
            lead="You host the gateway and its records. Delivery still involves external networks and any services you connect." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {SOVEREIGNTY.map(s => <FeatureCard key={s.title} icon={s.icon} title={s.title}>{s.body}</FeatureCard>)}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHead eyebrow="Security controls" title="What to configure and verify"
            lead="Use this checklist during evaluation and repeat the checks after a restart or upgrade." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONTROLS.map(c => <FeatureCard key={c.title} icon={c.icon} title={c.title}>{c.body}</FeatureCard>)}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead align="left" eyebrow="Compliance engine" title="Set sender and consent policies"
              lead="Use your own approved sender list and consent records to decide which messages can proceed to a carrier." />
            <CheckList className="mt-8" items={[
              'A sender-name registry that locks each name to its verified owner and approved countries',
              'Look-alike protection — case, separators and digit swaps are caught, so “ACM3 BANK” cannot pass for “ACME Bank”',
              'Opt-in checks by region, against the consent you load',
              'Quiet hours by region, set in UTC, that refuse messages outside permitted times',
              'Content rules and number blocklists, by region',
              'Numeric-only destinations such as the United States enforced automatically',
              'The same rules on every path — API, SMPP, portal and bulk',
            ]} />
            <p className="mt-6 text-sm leading-relaxed text-ink-500">Opt-in, quiet-hour and content rules are loaded through the API, and today must be loaded again after a restart. Permanent storage is on our roadmap. Verify that sender approvals have reloaded before resuming traffic.</p>
          </div>
          <div className="rounded-3xl bg-ink-50 p-6 ring-1 ring-ink-100 sm:p-10">
            <ComplianceCard />
            <p className="mt-5 text-sm leading-relaxed text-ink-600">Approved names go out exactly as registered. Near-copies resolve to the original and are refused for anyone but its verified owner.</p>
          </div>
        </Container>
      </Section>

      <Section id="markets" tone="muted">
        <Container>
          <SectionHead eyebrow="Sender rules by market" title="Plan sender registration by destination"
            lead="Use this September 2026 overview as a starting point. Confirm current sender requirements with your carriers for each destination." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile value={String(senderRules.length)} label="Markets profiled" sub="From regulator and industry guidance" />
            <StatTile value={`${regimeCount('required')} of ${senderRules.length}`} label="Require registration" sub="Unregistered names are blocked or flagged" />
            <StatTile value={String(regimeCount('numeric'))} label="Numeric senders only" sub="Alphanumeric names not supported" />
            <StatTile value="11" label="Characters, maximum" sub="The global limit for a sender name" />
          </div>
          <div className="mt-8 overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
            <table className="w-full min-w-[820px] text-left text-sm">
              <caption className="sr-only">Sender-name rules by market</caption>
              <thead>
                <tr className="border-b border-ink-100 text-ink-500">
                  <th scope="col" className="p-5 font-semibold">Market</th>
                  <th scope="col" className="p-5 font-semibold">Authority</th>
                  <th scope="col" className="p-5 font-semibold">Regime</th>
                  <th scope="col" className="p-5 font-semibold">What it means for senders</th>
                </tr>
              </thead>
              <tbody>
                {senderRules.map(r => (
                  <tr key={r.market} className="border-b border-ink-50 align-top last:border-0">
                    <th scope="row" className="p-5 font-semibold text-ink-950">{r.market}</th>
                    <td className="p-5 text-ink-600">{r.authority}</td>
                    <td className="p-5"><span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${regimes[r.regime].cls}`}>{regimes[r.regime].label}</span></td>
                    <td className="p-5 text-ink-600">{r.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-xs text-ink-500">Summary of public regulator and industry guidance as of September 2026. Rules change — confirm current requirements with your carriers before approving senders.</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Regulations" title="Designed to help you meet the rules that matter"
            lead="SMPP Forge gives you the controls. How you configure and operate them completes the picture." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGULATIONS.map(r => (
              <div key={r.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink-100">
                <div className="flex items-center gap-3">
                  <Gavel className="h-5 w-5 text-brand-600" aria-hidden />
                  <h3 className="text-lg font-bold text-ink-950">{r.name}</h3>
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-400">{r.where}</div>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{r.how}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-500">This page describes product capabilities and is not legal advice.</p>
        </Container>
      </Section>

      <Section tone="muted" className="!py-16">
        <Container className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-8 ring-1 ring-ink-100 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-ink-950">Found a security issue?</h2>
            <p className="mt-1 text-ink-600">Please report it privately to <a className="font-semibold text-brand-600 hover:underline" href={`mailto:${SITE.infoEmail}?subject=Security%20report`}>{SITE.infoEmail}</a>. We will acknowledge it promptly and keep you updated until it is resolved.</p>
          </div>
          <ButtonLink href={`mailto:${SITE.infoEmail}?subject=Security%20report`} variant="secondary">Report an issue</ButtonLink>
        </Container>
      </Section>

      <CtaBand title="Bring your security team to the demo" lead="We will walk your security and compliance reviewers through every control — and answer their questionnaire." />
    </Page>
  );
}
