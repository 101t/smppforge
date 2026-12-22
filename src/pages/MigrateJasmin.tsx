import { CodeXml, SquareTerminal, GitBranch, Network, ArrowRight, CircleCheck } from 'lucide-react';
import { Page } from '../components/Layout';
import { Container, Section, SectionHead, ButtonLink, FeatureCard, CheckList, PageHero, DarkBackdrop, FaqSection, CtaBand, TextLink } from '../components/ui';
import { migrateFaq } from '../content';
import { SITE } from '../site';

const SAME = [
  { icon: CodeXml, title: 'Your customers’ integrations', body: 'The Jasmin HTTP endpoints for sending, balance and rate queries keep working, unchanged.' },
  { icon: SquareTerminal, title: 'Your team’s know-how', body: 'Familiar commands for users, groups, connectors, routes and filters, plus a console for permanent changes.' },
  { icon: GitBranch, title: 'Your configuration model', body: 'Users and groups, outbound and inbound routes, and filters map one to one.' },
  { icon: Network, title: 'Your connections', body: 'Standard SMPP everywhere: customers re-point their connections and carriers see an ordinary client.' },
];

const GAINS = [
  'A web console with 30+ screens, for your team and your customers',
  'Customer billing: rate cards, prepaid and postpaid accounts, invoices',
  'Refund rules for rejected, undelivered and expired messages',
  'A sender-ID registry and regional compliance engine',
  'Number-portability routing with a local ported-number database',
  'Optional message queuing and automatic carrier failover',
  'Fraud Shield against SMS pumping, and a one-time passcode API',
  'Two-factor sign-in and an audit trail',
  'SMPP 3.4, 3.3 compatibility and a REST API',
  'Campaigns of up to 100,000 messages with optional persistent storage',
  'Enterprise support with contractual response times',
];

const PLAN = [
  { when: 'Week 1', what: 'Evaluate', detail: 'Install, set up users and routes, and test everything against the built-in carrier simulator.' },
  { when: 'Weeks 2–4', what: 'Run in parallel', detail: 'Shift a share of live traffic and compare delivery, speed and billing side by side.' },
  { when: 'Week 5', what: 'Cut over', detail: 'Move the remaining connections and routes, with monitoring in place.' },
  { when: 'Ongoing', what: 'Optimize', detail: 'Tune least-cost and failover routing against real delivery data.' },
];

const CHECKS = [
  ['HTTP send, balance and rate API', 'Unchanged'],
  ['Everyday commands', 'Familiar'],
  ['Users, groups, routes and filters', 'Map one to one'],
  ['SMPP customer connections', 'Re-point only'],
  ['Billing, console and compliance', 'Added'],
] as const;

function CompatCard() {
  return (
    <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur sm:p-8">
      <div className="flex items-center justify-between gap-3 text-sm font-semibold">
        <span className="rounded-lg bg-white/5 px-3 py-1.5 text-ink-200 ring-1 ring-white/10">Jasmin today</span>
        <ArrowRight className="h-5 w-5 text-cyan-300" aria-hidden />
        <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-white">{SITE.name}</span>
      </div>
      <ul className="mt-6 divide-y divide-white/10">
        {CHECKS.map(([what, status]) => (
          <li key={what} className="flex items-center gap-3 py-3.5 text-sm">
            <CircleCheck className="h-5 w-5 flex-shrink-0 text-cyan-300" aria-hidden />
            <span className="text-ink-100">{what}</span>
            <span className={`ml-auto whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${status === 'Added' ? 'bg-amber-400/15 text-amber-300' : 'bg-emerald-400/10 text-emerald-300'}`}>{status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MigrateJasmin() {
  return (
    <Page>
      <PageHero
        eyebrow="Jasmin migration"
        title={<>Move from Jasmin <span className="text-gradient">one route at a time.</span></>}
        lead={`Test Jasmin-compatible HTTP requests, compare route performance and reconcile customer balances before switching production traffic to ${SITE.name}.`}
        actions={<><ButtonLink to="/contact?interest=Jasmin%20migration" size="lg" arrow>Plan your migration</ButtonLink><ButtonLink to="/compare#open-source" size="lg" variant="ghost-dark">Compare with Jasmin</ButtonLink></>}
        aside={<CompatCard />}
      />

      <Section>
        <Container>
          <SectionHead eyebrow="What stays the same" title="Which integrations can you reuse?"
            lead="Test these interfaces first. Custom interceptor scripts require separate review, and changes made at the command line do not survive a restart." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAME.map(s => <FeatureCard key={s.title} icon={s.icon} title={s.title}>{s.body}</FeatureCard>)}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHead align="left" eyebrow="What you gain" title="Connect operations and finance"
              lead="Use the evaluation to compare your existing tools with built-in rate cards, invoices, route selection and customer self-service." />
            <div className="mt-8"><TextLink to="/compare#open-source">See the full capability comparison</TextLink></div>
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-ink-100">
            <CheckList items={GAINS} />
          </div>
        </Container>
      </Section>

      <Section tone="dark" className="overflow-hidden">
        <DarkBackdrop />
        <Container className="relative">
          <SectionHead dark eyebrow="The plan" title="An example five-week migration plan"
            lead="Adjust the schedule for carrier approvals and custom integrations. Keep the original routes available until your team verifies delivery and billing." />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PLAN.map((p, i) => (
              <li key={p.what} className="rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">{i + 1}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">{p.when}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{p.what}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-4xl text-center">
          <SectionHead eyebrow="Other gateways" title="Coming from Kannel or something else?"
            lead="Customers connect over standard SMPP or HTTP, and carriers see an ordinary SMPP client — so most migrations come down to moving accounts, routes and prices. Our engineers map your current setup and plan the move with you." />
          <ButtonLink to="/contact?interest=Migration" variant="secondary" arrow className="mt-10">Talk to a migration engineer</ButtonLink>
        </Container>
      </Section>

      <FaqSection items={migrateFaq} title="Migration questions" tone="muted" />
      <CtaBand title="Plan your move from Jasmin" lead={`Tell us about your Jasmin setup — users, connectors and traffic — and we will come back within ${SITE.responseTime} with a migration plan.`} />
    </Page>
  );
}
