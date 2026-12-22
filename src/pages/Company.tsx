import { KeyRound, ShieldCheck, Eye, Scale, Mail, MapPin, Handshake, Briefcase } from 'lucide-react';
import { Page } from '../components/Layout';
import { Container, Section, SectionHead, ButtonLink, FeatureCard, StatTile, PageHero, DarkBackdrop, CtaBand, IconBadge } from '../components/ui';
import { senderRules } from '../content';
import { SITE } from '../site';

const VALUES = [
  { icon: KeyRound, title: 'Ownership', body: 'You choose the infrastructure, carrier agreements and customer pricing. We license the gateway per deployment.' },
  { icon: ShieldCheck, title: 'Reliability first', body: 'We build for carrier outages and traffic spikes with configurable failover and recovery options.' },
  { icon: Eye, title: 'Product transparency', body: 'A public roadmap, honest comparisons and clearly stated limits. You should know exactly what you are buying.' },
  { icon: Scale, title: 'Compliance by design', body: 'Your team can apply its sender approvals and traffic policies directly in the gateway.' },
];

export default function Company() {
  return (
    <Page>
      <PageHero
        eyebrow="Company"
        title={<>Messaging infrastructure should belong to <span className="text-gradient">the businesses that run it.</span></>}
        lead={`${SITE.name} builds self-hosted SMS gateway software for mobile operators, aggregators and enterprises. We support your team from evaluation through deployment.`}
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold text-brand-600">Our mission</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink-950 sm:text-4xl">
              Give operators control over <span className="text-gradient-light">routes and rates.</span>
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-700">
            <p>
              A bank sending a login code needs a fast route. A retailer sending a campaign needs predictable costs.
              An aggregator carrying both needs to understand what each route earns.
            </p>
            <p>
              We built {SITE.name} so the same team can choose carriers, set customer prices and trace a delivery
              report back to a charge.
            </p>
            <p>
              Our customers run the software in their own cloud or data center. We provide the gateway, updates and support.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHead eyebrow="What we believe" title="The principles behind the product" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(v => <FeatureCard key={v.title} icon={v.icon} title={v.title}>{v.body}</FeatureCard>)}
          </div>
        </Container>
      </Section>

      <Section tone="dark" className="overflow-hidden">
        <DarkBackdrop />
        <Container className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead dark align="left" eyebrow="Global by design" title={`Based in ${SITE.hq.city}.`}
              lead={`Our software supports international routes, multilingual messages and customer rate cards by country and network.`} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <StatTile dark value={String(senderRules.length)} label="Markets profiled" sub="Sender-name rules tracked" />
            <StatTile dark value="3.4" label="Primary SMPP version" sub="With 3.3 compatibility" />
            <StatTile dark value="24×7" label="Enterprise support" sub="With response-time commitments" />
            <StatTile dark value="1" label="Business day" sub="For a sales response" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-ink-50 p-8 ring-1 ring-ink-100 sm:p-10">
            <IconBadge icon={Handshake} size="lg" />
            <h2 className="mt-6 text-2xl font-bold text-ink-950">Partner with us</h2>
            <p className="mt-3 text-ink-600">
              Resellers, system integrators and cloud consultancies: let’s talk about bringing {SITE.name} to your customers —
              as a reseller, an integration partner or a managed deployment.
            </p>
            <ButtonLink to="/contact?interest=Partnership" variant="secondary" arrow className="mt-8">Become a partner</ButtonLink>
          </div>
          <div className="rounded-3xl bg-ink-50 p-8 ring-1 ring-ink-100 sm:p-10">
            <IconBadge icon={Briefcase} size="lg" />
            <h2 className="mt-6 text-2xl font-bold text-ink-950">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-ink-700">
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-brand-600" aria-hidden /><span><span className="block text-sm text-ink-500">Sales</span><a className="font-semibold hover:text-brand-600" href={`mailto:${SITE.salesEmail}`}>{SITE.salesEmail}</a></span></li>
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-brand-600" aria-hidden /><span><span className="block text-sm text-ink-500">General enquiries & support</span><a className="font-semibold hover:text-brand-600" href={`mailto:${SITE.infoEmail}`}>{SITE.infoEmail}</a></span></li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-brand-600" aria-hidden /><span><span className="block text-sm text-ink-500">Headquarters</span><span className="font-semibold">{SITE.hq.label}, {SITE.hq.country}</span></span></li>
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </Page>
  );
}
