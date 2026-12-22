import { useId, useState } from 'react';
import { ButtonLink } from './ui';

const VOLUMES = [100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 25_000_000, 50_000_000, 100_000_000, 250_000_000];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

/** Compare platform costs only, assuming the same carrier rates in both scenarios. */
export function SavingsCalculator() {
  const [volIdx, setVolIdx] = useState(6);
  const [markup, setMarkup] = useState(0.004);
  const [annualCost, setAnnualCost] = useState('');
  const costId = useId();
  const volId = useId();
  const feeId = useId();
  const volume = VOLUMES[volIdx];
  const monthly = volume * markup;
  const annual = Math.round(monthly * 12);
  const difference = annual - Math.round(Number(annualCost));
  const comparing = annualCost !== '' && Number(annualCost) >= 0 && Number.isFinite(difference);

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-ink-900/5 ring-1 ring-ink-100 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="min-w-0 space-y-7 p-6 sm:p-10">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={volId} className="text-sm font-semibold text-ink-900">Messages per month</label>
            <output htmlFor={volId} className="font-display text-2xl font-bold text-ink-950">{compact.format(volume)}</output>
          </div>
          <input id={volId} type="range" min={0} max={VOLUMES.length - 1} step={1} value={volIdx}
            onChange={e => setVolIdx(Number(e.target.value))}
            aria-valuetext={`${compact.format(volume)} messages per month`}
            className="mt-4 h-2 w-full cursor-pointer accent-brand-600" />
          <div className="mt-2 flex justify-between text-xs text-ink-500"><span>100K</span><span>250M</span></div>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={feeId} className="text-sm font-semibold text-ink-900">Platform markup per message</label>
            <output htmlFor={feeId} className="font-display text-2xl font-bold text-ink-950">${markup.toFixed(4)}</output>
          </div>
          <input id={feeId} type="range" min={0} max={0.015} step={0.0005} value={markup}
            onChange={e => setMarkup(Number(e.target.value))}
            aria-valuetext={`${markup.toFixed(4)} dollars per message`}
            className="mt-4 h-2 w-full cursor-pointer accent-brand-600" />
          <div className="mt-2 flex justify-between text-xs text-ink-500"><span>$0.00</span><span>$0.015</span></div>
        </div>
        <div>
          <label className="text-sm font-semibold text-ink-900" htmlFor={costId}>Annual self-hosting cost in USD (optional)</label>
          <input id={costId} type="number" min="0" step="any" inputMode="decimal" placeholder="Enter your annual estimate"
            aria-describedby={`${costId}-hint`} value={annualCost} onChange={event => setAnnualCost(event.target.value)}
            className="mt-2 w-full rounded-xl border border-ink-200 px-4 py-3 text-base" />
          <p id={`${costId}-hint`} className="mt-2 text-xs leading-relaxed text-ink-500">
            Include licensing, hosting, support, staffing and migration costs for the year. Figures stay in this browser and are rounded to whole dollars.
          </p>
        </div>
      </div>
      <div className="relative flex min-w-0 flex-col justify-center overflow-hidden bg-ink-950 p-6 text-white sm:p-10" aria-live="polite">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
        <div className="relative">
          <div className="text-sm font-medium text-ink-300">Annual hosted platform markup</div>
          <div className="mt-2 font-display text-[clamp(2rem,8.8vw,3.5rem)] font-bold tracking-tight text-gradient">{usd.format(annual)}</div>
          <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 min-[380px]:grid-cols-2">
            <div><dt className="text-xs text-ink-200">Per month</dt><dd className="mt-1 font-display text-xl font-bold">{usd.format(monthly)}</dd></div>
            <div><dt className="text-xs text-ink-200">Over three years</dt><dd className="mt-1 font-display text-xl font-bold">{usd.format(monthly * 36)}</dd></div>
          </dl>
          {comparing && (
            <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm">
              <strong className="block break-words font-display text-2xl text-cyan-300">{usd.format(Math.abs(difference))}</strong>
              {difference > 0 ? 'lower annual cost with self-hosting' : difference < 0 ? 'higher annual cost with self-hosting' : 'difference in annual cost'}
            </div>
          )}
          <p className="mt-6 text-xs leading-relaxed text-ink-200">
            Illustrative estimate at constant volume and rates. Carrier fees are excluded from both options. Actual costs may vary.
          </p>
          <ButtonLink to="/contact" variant="light" arrow className="mt-8">Get your license quote</ButtonLink>
        </div>
      </div>
    </div>
  );
}
