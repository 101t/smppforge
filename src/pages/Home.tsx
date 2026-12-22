import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, RadioTower, Network, Landmark, HeartPulse, Building2, Siren, Coins, PackageCheck, ShieldCheck,
  Calculator, GitBranch, Receipt, Server,
} from 'lucide-react';
import { Page } from '../components/Layout';
import {
  Container, Section, SectionHead, ButtonLink, TextLink, IconBadge, CheckList, DarkBackdrop, FaqSection, CtaBand,
} from '../components/ui';
import { NetworkGlobe } from '../components/NetworkGlobe';
import { ConsoleMock, RouteCard, ComplianceCard } from '../components/Visuals';
import { SavingsCalculator } from '../components/SavingsCalculator';
import { VideoButton, VideoCard, duration } from '../components/VideoCard';
import { homeFaq, videos } from '../content';
import { SITE } from '../site';

const AUDIENCES = [
  { icon: RadioTower, label: 'Mobile operators & MVNOs' },
  { icon: Network, label: 'SMS aggregators' },
  { icon: Landmark, label: 'Banks & fintech' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: Building2, label: 'Enterprise & SaaS' },
  { icon: Siren, label: 'Public sector' },
];

function JourneyCard() {
  const steps = [
    { t: 'Accepted and stored', time: '09:41:02.110', tone: 'bg-brand-500' },
    { t: 'Carrier A busy — rerouted', time: '09:41:02.180', tone: 'bg-amber-500' },
    { t: 'Delivered via Carrier B', time: '09:41:03.940', tone: 'bg-emerald-500' },
    { t: 'Receipt sent to your customer', time: '09:41:03.960', tone: 'bg-emerald-500' },
  ];
  return (
    <ol className="space-y-2.5 rounded-xl bg-white p-4 ring-1 ring-ink-100" aria-hidden>
      {steps.map(s => (
        <li key={s.t} className="flex items-center gap-3 text-xs">
          <span className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${s.tone}`} />
          <span className="font-medium text-ink-800">{s.t}</span>
          <span className="ml-auto font-mono text-[10.5px] text-ink-400">{s.time}</span>
        </li>
      ))}
    </ol>
  );
}

const PILLARS = [
  {
    icon: Coins, title: 'Manage route margins', to: '/platform#route', cta: 'Explore routing', visual: <RouteCard />,
    body: 'Compare carrier costs and delivery quality by destination. Set a separate rate card for each customer and track the margin on their traffic.',
  },
  {
    icon: PackageCheck, title: 'Respond to outages', to: '/platform#deliver', cta: 'Explore delivery', visual: <JourneyCard />,
    body: 'Set an alternate route for busy or unavailable carriers. Follow delivery reports and decide when a failed message qualifies for a refund.',
  },
  {
    icon: ShieldCheck, title: 'Protect sender identities', to: '/security', cta: 'Review security controls', visual: <ComplianceCard />,
    body: 'Assign sender names to approved customers and countries. Check for look-alike names before traffic reaches a carrier.',
  },
];

const EVALUATION = [
  { icon: GitBranch, name: 'Network operations', task: 'Simulate a carrier outage. Compare delivery reports, failover behavior and latency with your current routes.', link: '/migrate-from-jasmin', action: 'Review a Jasmin migration' },
  { icon: Receipt, name: 'Finance', task: 'Apply your rate cards to a sample batch. Reconcile message segments, carrier costs and refunds against an itemized invoice.', link: '/pricing', action: 'Compare licensing options' },
  { icon: Server, name: 'IT and security', task: 'Map where message data goes, review administrator access and test recovery after a restart in your own environment.', link: '/platform#deploy', action: 'See deployment options' },
];

export default function Home() {
  return (
    <Page>
      <section className="relative overflow-hidden bg-ink-950 pt-16 text-white">
        <DarkBackdrop strong />
        <Container className="relative grid items-center gap-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-4 lg:py-12">
          <div className="relative z-10 animate-fade-up">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.17em] text-cyan-300">
              <span className="h-px w-8 bg-cyan-400" /> Self-hosted SMPP platform
            </p>
            <h1 className="mt-6 text-[clamp(2.25rem,10.8vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.045em] lg:text-[clamp(3.5rem,5.55vw,4.75rem)]">
              Own your SMS<br />
              <span className="text-gradient">infrastructure.</span>
            </h1>
            <p className="mt-6 max-w-[33rem] text-base leading-relaxed text-ink-200 sm:text-lg lg:text-xl">
              {SITE.name} is a self-hosted SMS gateway for operators, aggregators and enterprises. Manage carrier routes, customer rates and SMS delivery in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-sm:grid">
              <ButtonLink to="/contact" size="lg" arrow>Request a demo</ButtonLink>
              <VideoButton video={videos[0]} className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white/5 px-5 py-3.5 font-semibold ring-1 ring-white/25 transition hover:bg-white/10">
                <Play className="size-4 fill-cyan-300 text-cyan-300 transition-transform group-hover:scale-110" aria-hidden />
                Watch overview <span className="text-sm font-medium tabular-nums text-ink-200">{duration(videos[0])}</span>
              </VideoButton>
            </div>
            <Link to="/#savings" className="group mt-7 inline-flex flex-wrap items-center gap-2 text-sm text-ink-200 hover:text-white">
              <Calculator className="size-4 shrink-0 text-cyan-300" aria-hidden />
              No per-message platform fee
              <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">Compare costs <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          </div>
          <NetworkGlobe />
        </Container>
        <div className="relative border-t border-white/10 bg-ink-950/60">
          <Container className="flex flex-col items-center gap-5 py-7 lg:flex-row lg:justify-between">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-ink-300">Built for</p>
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-medium text-ink-200">
              {AUDIENCES.map(({ icon: I, label }) => (
                <li key={label} className="flex items-center gap-2"><I className="size-4 text-brand-300" aria-hidden />{label}</li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      <Section id="videos" className="!py-16 lg:!py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead align="left" eyebrow="Product videos" title={`See ${SITE.name} in action`} />
            <p className="text-sm text-ink-500">YouTube loads only when you press play.</p>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {videos.map(video => <VideoCard key={video.id} video={video} />)}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHead eyebrow="Gateway controls" title="Decide how each message travels"
            lead="Your team chooses which carriers to use, how to handle failures and who can send under each brand. These examples show the decisions behind a send." />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {PILLARS.map(p => (
              <div key={p.title} className="flex min-w-0 flex-col rounded-3xl bg-white p-6 ring-1 ring-ink-100 sm:p-8">
                <IconBadge icon={p.icon} size="lg" />
                <h3 className="mt-6 text-2xl font-bold text-ink-950">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{p.body}</p>
                <div className="mt-7 flex-1">{p.visual}</div>
                <div className="mt-7"><TextLink to={p.to}>{p.cta}</TextLink></div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="dark" className="overflow-hidden">
        <DarkBackdrop />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionHead dark align="left" eyebrow="Operator console" title="See what a route change costs"
              lead="Review traffic, carrier performance and revenue together. When delivery drops, trace the affected messages and check the financial impact." />
            <CheckList dark className="mt-8" items={[
              'Compare delivery rates by carrier and destination',
              'Review revenue and margin reports with finance',
              'Give customers access to their own invoices and delivery history',
            ]} />
            <div className="mt-8"><TextLink dark to="/platform">Explore the platform</TextLink></div>
          </div>
          <ConsoleMock />
        </Container>
      </Section>

      <Section id="savings" tone="muted">
        <Container>
          <SectionHead eyebrow="Cost comparison" title="What do you pay in SMS platform fees?"
            lead="Use the fee above your carrier rate to estimate annual platform charges. Compare that amount with a deployment license, infrastructure and operating costs." />
          <div className="mt-12"><SavingsCalculator /></div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Guided evaluation" title="What to test before you switch"
            lead="Start with the built-in carrier simulator. Agree on success criteria with each team before moving a share of live traffic." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {EVALUATION.map(({ icon, name, task, link, action }) => (
              <div key={name} className="flex flex-col items-start border-t border-ink-100 pt-7">
                <IconBadge icon={icon} />
                <h3 className="mt-5 text-xl font-bold">{name}</h3>
                <p className="mt-3 mb-5 flex-1 leading-relaxed text-ink-600">{task}</p>
                <TextLink to={link}>{action}</TextLink>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <ButtonLink to="/contact?plan=Evaluation" arrow>Plan an evaluation</ButtonLink>
            <TextLink to="/compare">Compare SMS gateways</TextLink>
          </div>
        </Container>
      </Section>

      <FaqSection items={homeFaq} tone="muted" />
      <CtaBand />
    </Page>
  );
}
