import Layers from './Layers';
import type { Dict } from '@/i18n/dictionaries';

export default function Depth({ t }: { t: Dict['depth'] }) {
  return (
    <section className="depth" id="depth" aria-labelledby="depth-title">
      <div className="container">
        <Layers t={t} />
      </div>
    </section>
  );
}
