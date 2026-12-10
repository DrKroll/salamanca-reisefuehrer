import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Footprints, Info, Music, Sparkles } from 'lucide-react';
import { MapView, type MapPin } from '../MapView';
import { DAY_INFO, STATIONS, TAG_LABELS, type Day, type Station, type Tag } from '../data/stations';
import { EXCURSIONS } from '../data/excursions';
import { Illustration } from './Illustration';
import { StationCard } from './StationCard';

export type Filter = 'alle' | Tag | 'gemerkt';

export const FILTERS: { id: Filter; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'musik', label: TAG_LABELS.musik },
  { id: 'bildung', label: TAG_LABELS.bildung },
  { id: 'architektur', label: TAG_LABELS.architektur },
  { id: 'gemerkt', label: 'Gemerkt' },
];

export const toPin = (s: Station): MapPin => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, number: s.number, day: s.day, highlight: s.highlight });

export interface StationState {
  visited: (id: string) => boolean;
  bookmarked: (id: string) => boolean;
  bookmarkedIds: string[];
  onToggleVisited: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onShowOnMap: (id: string) => void;
}

export function applyFilter(stations: Station[], filter: Filter, bookmarkedIds: string[]) {
  if (filter === 'alle') return stations;
  if (filter === 'gemerkt') return stations.filter((s) => bookmarkedIds.includes(s.id));
  return stations.filter((s) => s.tags.includes(filter));
}

function FilterBar({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="group" aria-label="Themenfilter" className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          aria-pressed={value === f.id}
          onClick={() => onChange(f.id)}
          className={value === f.id ? 'chip chip-on' : 'chip'}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

interface DayViewProps extends StationState {
  day: Day;
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  headingRef: React.Ref<HTMLHeadingElement>;
}

export function DayView({ day, filter, onFilterChange, selectedId, onSelect, headingRef, ...st }: DayViewProps) {
  const info = DAY_INFO[day];
  const dayStations = useMemo(() => STATIONS.filter((s) => s.day === day), [day]);
  const pins = useMemo(() => dayStations.map(toPin), [dayStations]);
  const shown = applyFilter(dayStations, filter, st.bookmarkedIds);
  const totalMinutes = dayStations.reduce((sum, s) => sum + s.walkMinutes, 0);

  return (
    <section aria-labelledby={`tag-${day}-titel`} className="flex flex-col gap-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-karmesin-800">{info.title}</p>
        <h2 id={`tag-${day}-titel`} ref={headingRef} tabIndex={-1} className="text-2xl font-bold leading-tight text-tinte-900 outline-none">
          {info.subtitle}
        </h2>
        <p className="mt-2 leading-relaxed text-tinte-800">{info.intro}</p>
        <p className="mt-2 inline-flex items-center gap-1 text-sm text-tinte-700">
          <Footprints aria-hidden="true" className="size-4" /> 6 Stationen · reine Gehzeit ca. {totalMinutes} Min.
        </p>
      </div>

      <MapView
        pins={pins}
        label={`Karte der Route ${info.title}`}
        activeId={selectedId && pins.some((p) => p.id === selectedId) ? selectedId : null}
        onSelect={onSelect}
      />

      <FilterBar value={filter} onChange={onFilterChange} />

      <p className="sr-only" aria-live="polite">
        {shown.length} von 6 Stationen angezeigt
      </p>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-tinte-900/30 p-4 text-tinte-800">
          {filter === 'gemerkt'
            ? 'Sie haben für diesen Tag noch nichts gemerkt. Tippen Sie bei einer Station auf „Merken“.'
            : 'Für diesen Filter gibt es an diesem Tag keine Station.'}
        </p>
      ) : (
        <ol className="flex flex-col gap-5" aria-label={`Stationen ${info.title}`}>
          {shown.map((s) => (
            <li key={s.id}>
              <StationCard
                station={s}
                selected={selectedId === s.id}
                visited={st.visited(s.id)}
                bookmarked={st.bookmarked(s.id)}
                onToggleVisited={st.onToggleVisited}
                onToggleBookmark={st.onToggleBookmark}
                onShowOnMap={st.onShowOnMap}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

interface MapTabProps {
  mapDay: Day | 'alle';
  onMapDayChange: (d: Day | 'alle') => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpenStation: (id: string) => void;
  visited: (id: string) => boolean;
  headingRef: React.Ref<HTMLHeadingElement>;
}

export function MapTab({ mapDay, onMapDayChange, selectedId, onSelect, onOpenStation, visited, headingRef }: MapTabProps) {
  const stations = useMemo(() => (mapDay === 'alle' ? STATIONS : STATIONS.filter((s) => s.day === mapDay)), [mapDay]);
  const pins = useMemo(() => stations.map(toPin), [stations]);
  const selected = stations.find((s) => s.id === selectedId) ?? null;

  return (
    <section aria-labelledby="karte-titel" className="flex flex-col gap-4">
      <div>
        <h2 id="karte-titel" ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-tinte-900 outline-none">
          Karte
        </h2>
        <p className="mt-1 text-tinte-800">Tippen Sie auf einen nummerierten Pin, um die Station zu sehen.</p>
      </div>
      <div role="group" aria-label="Route auswählen" className="grid grid-cols-3 gap-2">
        {([1, 2, 'alle'] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={mapDay === d}
            onClick={() => onMapDayChange(d)}
            className={mapDay === d ? 'chip chip-on justify-center' : 'chip justify-center'}
          >
            {d === 'alle' ? 'Alle' : `Tag ${d}`}
          </button>
        ))}
      </div>

      <MapView pins={pins} label="Karte mit allen Routen-Stationen" activeId={selected?.id ?? null} onSelect={onSelect} variant="full" />

      <div aria-live="polite">
        {selected ? (
          <div className="flex gap-3 rounded-2xl border border-tinte-900/15 bg-white/90 p-3 shadow-sm">
            <Illustration name={selected.illustration} className="h-16 w-24 shrink-0 rounded-lg bg-sandstein-100" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-karmesin-800">
                Tag {selected.day} · Station {selected.number}
                {visited(selected.id) ? ' · Besucht ✓' : ''}
              </p>
              <h3 className="font-bold leading-tight text-tinte-900">{selected.name}</h3>
              <p className="mt-1 text-sm text-tinte-800">{selected.teaser}</p>
              <button type="button" className="btn-secondary mt-2" onClick={() => onOpenStation(selected.id)}>
                Zur Station <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-tinte-700">Noch keine Station ausgewählt.</p>
        )}
      </div>

      <ol className="grid gap-2" aria-label="Stationen auf der Karte">
        {stations.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              aria-pressed={selectedId === s.id}
              onClick={() => onSelect(s.id)}
              className={`station-list-btn ${selectedId === s.id ? 'station-list-btn-on' : ''}`}
            >
              <span aria-hidden="true" className={`pin pin-static pin-tag${s.day}`}>
                {s.number}
              </span>
              <span className="min-w-0 flex-1 text-left">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ExcursionsTab({ headingRef }: { headingRef: React.Ref<HTMLHeadingElement> }) {
  const [openId, setOpenId] = useState<string | null>(EXCURSIONS[0].id);
  return (
    <section aria-labelledby="exkurse-titel" className="flex flex-col gap-4">
      <div>
        <h2 id="exkurse-titel" ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-tinte-900 outline-none">
          Exkurse für Bildungsbürger
        </h2>
        <p className="mt-1 text-tinte-800">Vier kurze Hintergrundkapitel – ideal für die Kaffeepause unter den Arkaden.</p>
      </div>
      {EXCURSIONS.map((e) => {
        const open = openId === e.id;
        const panelId = `exkurs-${e.id}-inhalt`;
        return (
          <article
            key={e.id}
            aria-labelledby={`exkurs-${e.id}-titel`}
            data-highlight={e.highlight ? 'true' : undefined}
            className={`overflow-hidden rounded-2xl border bg-white/85 shadow-sm ${
              e.highlight ? 'border-karmesin-800 ring-2 ring-karmesin-800/30' : 'border-tinte-900/15'
            }`}
          >
            <div className={e.highlight ? 'bg-karmesin-800 text-white' : 'bg-sandstein-100'}>
              <Illustration name={e.illustration} className={`mx-auto h-24 w-full max-w-xs p-2 ${e.highlight ? 'rounded-xl bg-sandstein-100/95' : ''}`} />
            </div>
            <div className="p-4">
              {e.highlight && (
                <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-karmesin-800 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  <Music aria-hidden="true" className="size-3.5" /> Hervorgehoben
                </p>
              )}
              <p className="text-sm font-semibold text-karmesin-800">{e.kicker}</p>
              <h3 id={`exkurs-${e.id}-titel`} className="text-xl font-bold leading-tight text-tinte-900">
                {e.title}
              </h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : e.id)}
                className="btn-secondary mt-3"
              >
                <BookOpen aria-hidden="true" className="size-4" />
                {open ? 'Exkurs schließen' : 'Exkurs lesen'}
              </button>
              <div id={panelId} hidden={!open} className="mt-3 space-y-3 leading-relaxed text-tinte-900">
                {e.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="flex gap-2 rounded-xl bg-sandstein-100 p-3 font-medium">
                  <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-karmesin-800" />
                  {e.takeaway}
                </p>
                <p className="text-sm text-tinte-700">
                  Passende Stationen:{' '}
                  {e.relatedStations
                    .map((id) => STATIONS.find((s) => s.id === id))
                    .filter((s): s is Station => Boolean(s))
                    .map((s) => `${s.number}. ${s.name}`)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function InfoTab({ headingRef, onReset }: { headingRef: React.Ref<HTMLHeadingElement>; onReset: () => void }) {
  return (
    <section aria-labelledby="info-titel" className="flex flex-col gap-4">
      <h2 id="info-titel" ref={headingRef} tabIndex={-1} className="inline-flex items-center gap-2 text-2xl font-bold text-tinte-900 outline-none">
        <Info aria-hidden="true" className="size-6 text-karmesin-800" /> Info, Lizenzen & Quellen
      </h2>

      <div className="info-box">
        <h3>Praktisches</h3>
        <ul>
          <li>Alle Stationen liegen in der fußläufigen Altstadt; bequeme Schuhe, das Pflaster ist uneben.</li>
          <li>Öffnungszeiten und Eintrittspreise ändern sich – bitte vor Ort oder auf den offiziellen Seiten der Einrichtungen prüfen.</li>
          <li>Gehzeiten sind gemütlich geschätzt und ohne Gewähr.</li>
          <li>„Besucht“ und „Gemerkt“ werden nur lokal auf Ihrem Gerät gespeichert (localStorage), nichts wird übertragen.</li>
        </ul>
        <button type="button" className="btn-secondary mt-3" onClick={onReset}>
          Fortschritt & Merkliste zurücksetzen
        </button>
      </div>

      <div className="info-box">
        <h3>Texte</h3>
        <p>
          Alle Texte dieser App sind eigenständig auf Deutsch verfasst. Sie beruhen auf allgemein zugänglichen Fakten (u. a.
          Angaben der Universidad de Salamanca, der Kathedralen und des Museo Casa Lis sowie kunst- und musikgeschichtlicher
          Fachliteratur); fremde Formulierungen und geschützte Übersetzungen wurden nicht übernommen. Die Ode „A Francisco de
          Salinas“ von Fray Luis de León (16. Jh.) wird nur inhaltlich erläutert.
        </p>
      </div>

      <div className="info-box">
        <h3>Karten</h3>
        <p>
          Kartendaten ©{' '}
          <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>, verfügbar unter der Open Database
          License (ODbL). Kartenkacheln vom OpenStreetMap-Tile-Server gemäß dessen Nutzungsrichtlinie. Beim Laden der
          Kartenkacheln wird technisch bedingt Ihre IP-Adresse an die OpenStreetMap Foundation übertragen. Stationskoordinaten
          wurden anhand der OSM-Daten ermittelt und gerundet.
        </p>
      </div>

      <div className="info-box">
        <h3>Bilder & Icons</h3>
        <p>
          Sämtliche Illustrationen, Pins und App-Icons sind eigene SVG-Zeichnungen dieses Projekts (MIT-Lizenz). Es werden keine
          Fotos und keine fremden Bilder verwendet. Bedien-Icons: Lucide (ISC-Lizenz).
        </p>
      </div>

      <div className="info-box">
        <h3>Software</h3>
        <ul>
          <li>React – MIT-Lizenz</li>
          <li>Leaflet – BSD-2-Clause-Lizenz</li>
          <li>Vite – MIT-Lizenz</li>
          <li>Tailwind CSS – MIT-Lizenz</li>
          <li>lucide-react – ISC-Lizenz</li>
        </ul>
        <p className="mt-2">Schriften: ausschließlich Systemschriften Ihres Geräts, keine externen Font-Dienste.</p>
        <p className="mt-2">
          Quellcode dieser App: MIT-Lizenz, © 2026 Dr. Simon Kroll ·{' '}
          <a href="https://github.com/DrKroll/salamanca-reisefuehrer">GitHub-Repository</a>
        </p>
      </div>
    </section>
  );
}
