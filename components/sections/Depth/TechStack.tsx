import type { Dict } from '@/i18n/dictionaries';
import StackDiagram from './StackDiagram';

export default function TechStack({ t }: { t: Dict['stack'] }) {
  return (
    <section className="stk" id="toolkit" aria-labelledby="stack-title">
      <div className="container">
        <header className="stk-head">
          <h2 id="stack-title"><b>{t.title}</b></h2>
        </header>
        <StackDiagram t={t} />
      </div>
    </section>
  );
}
