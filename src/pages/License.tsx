import { LegalPage } from '../components/Legal';
// Copy of LICENSE in the product repository; keep the two identical.
import text from '../license.txt?raw';

const [, ...blocks] = text.trim().split(/\n{2,}/);

export default function License() {
  return (
    <LegalPage title="Software license agreement" updated="December 13, 2026">
      <div className="space-y-4">
        {blocks.map(b => /^\d+\. /.test(b)
          ? <h2 key={b} className="!mt-10">{b}</h2>
          : <p key={b} className={b.startsWith('(') || b.includes('\n(a)') ? 'whitespace-pre-line' : undefined}>{b}</p>)}
      </div>
    </LegalPage>
  );
}
