import { Bookmark, Check, Clock, Footprints, MapPin, Sparkles } from 'lucide-react';
import { TAG_LABELS, type Station } from '../data/stations';
import { Illustration } from './Illustration';

interface Props {
  station: Station;
  visited: boolean;
  bookmarked: boolean;
  selected?: boolean;
  onToggleVisited: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onShowOnMap: (id: string) => void;
}

export function StationCard({ station: s, visited, bookmarked, selected, onToggleVisited, onToggleBookmark, onShowOnMap }: Props) {
  const headingId = `station-${s.id}-titel`;
  return (
    <article
      id={`station-${s.id}`}
      aria-labelledby={headingId}
      data-selected={selected ? 'true' : undefined}
      className={[
        'station-card scroll-mt-24 overflow-hidden rounded-2xl border bg-white/85 shadow-sm transition',
        s.highlight ? 'border-karmesin-800 ring-2 ring-karmesin-800/30' : 'border-tinte-900/15',
        selected ? 'outline-3 outline-offset-2 outline-gold-600' : '',
      ].join(' ')}
    >
      <div className={`relative ${s.highlight ? 'bg-karmesin-800/10' : 'bg-sandstein-100'}`}>
        <Illustration name={s.illustration} className="mx-auto h-28 w-full max-w-xs p-2" />
        <span
          aria-hidden="true"
          className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-karmesin-800 font-serif text-lg font-bold text-white"
        >
          {s.number}
        </span>
        {visited && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-tinte-900 px-2 py-1 text-xs font-semibold text-sandstein-50">
            <Check aria-hidden="true" className="size-3.5" /> Besucht
          </span>
        )}
      </div>

      <div className="p-4">
        {s.highlight && (
          <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-karmesin-800 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            <Sparkles aria-hidden="true" className="size-3.5" /> Pflicht-Highlight
          </p>
        )}
        <h3 id={headingId} className="text-xl font-bold leading-tight text-tinte-900">
          <span className="sr-only">Station {s.number}: </span>
          {s.name}
        </h3>
        <p className="mt-0.5 font-serif italic text-karmesin-800">{s.subtitle}</p>

        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-tinte-700" aria-label="Eckdaten">
          <li className="inline-flex items-center gap-1">
            <Footprints aria-hidden="true" className="size-4" />
            {s.walkMinutes > 0 ? `${s.walkMinutes} Min. ${s.walkFrom}` : s.walkFrom}
          </li>
          <li className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="size-4" /> {s.stay}
          </li>
        </ul>

        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Themen">
          {s.tags.map((t) => (
            <li key={t} className="rounded-full border border-tinte-900/20 bg-sandstein-50 px-2.5 py-0.5 text-xs font-medium text-tinte-800">
              {TAG_LABELS[t]}
            </li>
          ))}
        </ul>

        <p className="mt-3 text-[1.0625rem] leading-relaxed text-tinte-900">{s.teaser}</p>

        <details className="group mt-2" open={s.highlight}>
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-karmesin-800 underline-offset-4 hover:underline">
            <span className="group-open:hidden">Weiterlesen</span>
            <span className="hidden group-open:inline">Weniger anzeigen</span>
          </summary>
          <div className="space-y-3 leading-relaxed text-tinte-900">
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="rounded-xl bg-sandstein-100 p-3">
              <h4 className="font-serif font-bold text-tinte-900">Worauf achten?</h4>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {s.lookFor.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            {s.tip && (
              <p className="border-l-4 border-gold-600 pl-3 text-tinte-800">
                <strong>Tipp:</strong> {s.tip}
              </p>
            )}
          </div>
        </details>

        <div className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
          <button
            type="button"
            aria-pressed={visited}
            onClick={() => onToggleVisited(s.id)}
            className={visited ? 'btn-toggle btn-toggle-on' : 'btn-toggle'}
          >
            <Check aria-hidden="true" className="size-4 shrink-0" />
            <span>{visited ? 'Besucht ✓' : 'Besucht'}</span>
            <span className="sr-only"> – {s.name}</span>
          </button>
          <button
            type="button"
            aria-pressed={bookmarked}
            onClick={() => onToggleBookmark(s.id)}
            className={bookmarked ? 'btn-toggle btn-toggle-on' : 'btn-toggle'}
          >
            <Bookmark aria-hidden="true" className="size-4 shrink-0" />
            <span>{bookmarked ? 'Gemerkt ★' : 'Merken'}</span>
            <span className="sr-only"> – {s.name}</span>
          </button>
          <button type="button" onClick={() => onShowOnMap(s.id)} className="btn-toggle">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            <span>Auf Karte zeigen</span>
            <span className="sr-only"> – {s.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
