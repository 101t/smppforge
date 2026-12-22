import { Page } from '../components/Layout';
import { Container, Section, SectionHead, ButtonLink, CheckList, PageHero, FaqSection, CtaBand, MarkIcon } from '../components/ui';
import { SavingsCalculator } from '../components/SavingsCalculator';
import { pricingFaq } from '../content';
import { SITE } from '../site';

const PLANS = [
  {
    name: 'Evaluation', price: 'Guided proof of concept', blurb: 'Prove it on your own traffic profile before you commit.', cta: 'Start an evaluation', plan: 'Evaluation', featured: false,
    items: ['Discovery call and solution design', 'Guided proof of concept with an engineer', 'Built-in carrier simulator for safe testing', 'Migration assessment if you run Jasmin or Kannel'],
  },
  {
    name: 'Business', price: 'Annual license', blurb: 'A production license for growing messaging businesses.', cta: 'Get a quote', plan: 'Business', featured: true,
    items: ['Production license per deployment', 'Every platform feature included', 'Business-hours support', 'All platform updates', 'Onboarding for your team'],
  },
  {
    name: 'Enterprise', price: 'Custom agreement', blurb: 'For mobile operators and large aggregators.', cta: 'Contact sales', plan: 'Enterprise', featured: false,
    items: ['Everything in Business', '24×7 support with response-time commitments', 'Hands-on deployment and migration', 'Input into the product roadmap', 'Private offers and custom terms'],
  },
];

type Row = [string, string | boolean, string | boolean, string | boolean];
const MATRIX: Row[] = [
  ['Routing, billing, delivery and compliance features', true, true, true],
  ['Operator console and customer portal', true, true, true],
  ['Production use', false, true, true],
  ['Software updates', 'During evaluation', true, true],
  ['Support', 'Solutions engineer', 'Business hours', '24×7'],
  ['Response-time commitments', false, false, true],
  ['Deployment assistance', 'Guided', 'Onboarding', 'Hands-on'],
  ['Migration from Jasmin or Kannel', 'Assessment', 'Guided', 'Hands-on'],
  ['Roadmap input', false, false, true],
];

function MatrixCell({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') return <MarkIcon ok={value} label={value ? 'Included' : 'Not included'} />;
  return <span className="text-ink-700">{value}</span>;
}

export default function Pricing() {
  return (
    <Page>
      <PageHero
        eyebrow="Pricing"
        title={<>Simple licensing. <span className="block text-gradient">No per-message markup.</span></>}
        lead="We quote a license per deployment based on your traffic profile, infrastructure and support needs. You pay your carriers directly and manage your own hosting costs."
      />

      <Section className="flow-root !pt-0">
        <Container className="-mt-10 sm:-mt-12">
          <div className="grid gap-6 md:grid-cols-3">
            {PLANS.map(p => (
              <div key={p.name} className={`relative flex min-w-0 flex-col rounded-3xl p-6 lg:p-8 ${p.featured ? 'bg-ink-950 text-white shadow-2xl shadow-brand-900/30 ring-2 ring-brand-500' : 'bg-white shadow-xl shadow-ink-900/5 ring-1 ring-ink-100'}`}>
                <h2 className={`text-xl font-bold ${p.featured ? 'text-white' : 'text-ink-950'}`}>{p.name}</h2>
                <p className={`mt-2 text-sm ${p.featured ? 'text-ink-300' : 'text-ink-600'}`}>{p.blurb}</p>
                <div className={`mt-6 font-display text-2xl font-bold ${p.featured ? 'text-gradient' : 'text-gradient-light'}`}>{p.price}</div>
                <CheckList dark={p.featured} className="mt-6 flex-1" items={p.items} />
                <ButtonLink to={`/contact?plan=${p.plan}`} variant={p.featured ? 'primary' : 'secondary'} arrow className="mt-8 min-h-11 w-full text-center md:max-lg:px-2">{p.cta}</ButtonLink>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-ink-500">Every plan starts with a conversation. We reply within {SITE.responseTime}.</p>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHead eyebrow="Compare plans" title="What each plan includes" />
          <div className="mt-8 divide-y divide-ink-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-100 md:hidden">
            {MATRIX.map(([label, ...cells]) => (
              <div key={label} className="px-3 py-4 sm:px-5">
                <h3 className="mb-3 text-sm font-semibold text-ink-950">{label}</h3>
                <dl className="grid grid-cols-3 gap-1 text-center text-xs sm:text-sm">
                  {PLANS.map((plan, index) => (
                    <div key={plan.name} className={`rounded-lg px-1 py-2 ${plan.featured ? 'bg-brand-50' : 'bg-ink-50'}`}>
                      <dt className="font-semibold text-ink-800">{plan.name}</dt>
                      <dd className="mt-1.5"><MatrixCell value={cells[index]} /></dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-12 hidden overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100 md:block">
            <table className="w-full text-sm">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr className="border-b border-ink-100">
                  <th scope="col" className="p-5 text-left font-semibold text-ink-500">Feature</th>
                  {PLANS.map(p => <th key={p.name} scope="col" className={`w-[21%] p-4 text-center font-semibold ${p.featured ? 'bg-brand-600 text-white' : 'text-ink-800'}`}>{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-ink-50 last:border-0">
                    <th scope="row" className="p-5 text-left font-medium text-ink-800">{label}</th>
                    {cells.map((value, index) => <td key={PLANS[index].name} className={`p-4 text-center ${PLANS[index].featured ? 'bg-brand-50/50' : ''}`}><MatrixCell value={value} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Cost comparison" title="Compare annual platform costs"
            lead="Enter your message volume and hosted platform markup, then add an estimate for running your own gateway." />
          <div className="mt-14"><SavingsCalculator /></div>
        </Container>
      </Section>

      <FaqSection items={pricingFaq} title="Pricing questions" tone="muted" />
      <CtaBand title="Get a quote for your traffic" />
    </Page>
  );
}
