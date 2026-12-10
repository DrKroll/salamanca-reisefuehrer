import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, CalendarDays, Info, Map as MapIcon, Sun } from 'lucide-react';
import { STATIONS, TOTAL_STATIONS, type Day } from './data/stations';
import { STORAGE_KEYS, usePersistentIdSet } from './storage';
import { DayView, ExcursionsTab, InfoTab, MapTab, type Filter } from './components/views';

export type TabId = 'tag-1' | 'tag-2' | 'karte' | 'exkurse' | 'info';

const TABS: { id: TabId; label: string; icon: typeof MapIcon }[] = [
  { id: 'tag-1', label: 'Tag 1', icon: Sun },
  { id: 'tag-2', label: 'Tag 2', icon: CalendarDays },
  { id: 'karte', label: 'Karte', icon: MapIcon },
  { id: 'exkurse', label: 'Exkurse', icon: BookOpen },
  { id: 'info', label: 'Info', icon: Info },
];

const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);
const tabFromHash = (): TabId => {
  const h = window.location.hash.replace(/^#/, '');
  return isTab(h) ? h : 'tag-1';
};

export default function App() {
  const [tab, setTabState] = useState<TabId>(tabFromHash);
  const [filter, setFilter] = useState<Filter>('alle');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapDay, setMapDay] = useState<Day | 'alle'>('alle');
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const visited = usePersistentIdSet(STORAGE_KEYS.visited);
  const bookmarked = usePersistentIdSet(STORAGE_KEYS.bookmarked);

  const setTab = useCallback((t: TabId) => {
    setTabState(t);
    if (window.location.hash !== `#${t}`) {
      window.history.pushState(null, '', `#${t}`);
    }
  }, []);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace(/^#/, '');
      // Fremde Anker (z. B. Skip-Link #inhalt) ändern den Tab nicht.
      if (h === '' || isTab(h)) setTabState(tabFromHash());
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  // Beim Tabwechsel: Fokus auf die Überschrift (Screenreader) bzw. zur Zielstation scrollen.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (scrollTarget) {
      const el = document.getElementById(`station-${scrollTarget}`);
      el?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
      el?.querySelector<HTMLElement>('h3')?.setAttribute('tabindex', '-1');
      el?.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
      setScrollTarget(null);
      return;
    }
    window.scrollTo?.({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [tab]);

  const showOnMap = useCallback(
    (id: string) => {
      const s = STATIONS.find((x) => x.id === id);
      if (!s) return;
      setSelectedId(id);
      setMapDay(s.day);
      setTab('karte');
    },
    [setTab],
  );

  const openStation = useCallback(
    (id: string) => {
      const s = STATIONS.find((x) => x.id === id);
      if (!s) return;
      setSelectedId(id);
      setFilter('alle');
      setScrollTarget(id);
      setTab(s.day === 1 ? 'tag-1' : 'tag-2');
    },
    [setTab],
  );

  // Tap auf Pin in der Tageskarte: Station auswählen und Karte der Station anspringen.
  const selectInDay = useCallback((id: string) => {
    setSelectedId(id);
    setFilter('alle');
    window.setTimeout(() => {
      const el = document.getElementById(`station-${id}`);
      el?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 0);
  }, []);

  const stationState = {
    visited: visited.has,
    bookmarked: bookmarked.has,
    bookmarkedIds: bookmarked.ids,
    onToggleVisited: visited.toggle,
    onToggleBookmark: bookmarked.toggle,
    onShowOnMap: showOnMap,
  };

  const visitedCount = STATIONS.filter((s) => visited.ids.includes(s.id)).length;
  const progressPct = Math.round((visitedCount / TOTAL_STATIONS) * 100);

  return (
    <div className="app-shell mx-auto flex min-h-dvh w-full max-w-2xl flex-col">
      <a href="#inhalt" className="skip-link">
        Zum Inhalt springen
      </a>
      <header className="px-4 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-karmesin-800">Reiseführer für Bildungsbürger</p>
        <h1 className="mt-1 font-serif text-3xl font-bold leading-tight text-tinte-900 min-[380px]:text-4xl">2 Tage Salamanca</h1>
        <p className="mt-1 font-serif italic text-tinte-800">
          Universität, Musik und goldener Sandstein – mit Francisco de Salinas (1513–1590) als heimlichem Begleiter.
        </p>
        <div className="mt-3">
          <div className="flex items-baseline justify-between text-sm font-medium text-tinte-800">
            <span id="fortschritt-label">Ihr Fortschritt</span>
            <span aria-live="polite">{visitedCount} von {TOTAL_STATIONS} Stationen besucht</span>
          </div>
          <div
            role="progressbar"
            aria-labelledby="fortschritt-label"
            aria-valuemin={0}
            aria-valuemax={TOTAL_STATIONS}
            aria-valuenow={visitedCount}
            aria-valuetext={`${visitedCount} von ${TOTAL_STATIONS} Stationen besucht`}
            className="mt-1 h-2.5 overflow-hidden rounded-full bg-tinte-900/10"
          >
            <div className="h-full rounded-full bg-karmesin-800 transition-[width]" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </header>

      <main id="inhalt" className="flex-1 px-4 pb-28">
        {tab === 'tag-1' && (
          <DayView day={1} filter={filter} onFilterChange={setFilter} selectedId={selectedId} onSelect={selectInDay} headingRef={headingRef} {...stationState} />
        )}
        {tab === 'tag-2' && (
          <DayView day={2} filter={filter} onFilterChange={setFilter} selectedId={selectedId} onSelect={selectInDay} headingRef={headingRef} {...stationState} />
        )}
        {tab === 'karte' && (
          <MapTab
            mapDay={mapDay}
            onMapDayChange={(d) => {
              setMapDay(d);
              const sel = STATIONS.find((s) => s.id === selectedId);
              if (sel && d !== 'alle' && sel.day !== d) setSelectedId(null);
            }}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onOpenStation={openStation}
            visited={visited.has}
            headingRef={headingRef}
          />
        )}
        {tab === 'exkurse' && <ExcursionsTab headingRef={headingRef} />}
        {tab === 'info' && (
          <InfoTab
            headingRef={headingRef}
            onReset={() => {
              visited.reset();
              bookmarked.reset();
            }}
          />
        )}

        <footer className="mt-10 border-t border-tinte-900/15 pt-4 text-xs text-tinte-700">
          <p>
            Kartendaten © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a> (ODbL). Texte:
            eigenständig verfasst. Illustrationen: eigene SVGs. Code: MIT-Lizenz.
          </p>
        </footer>
      </main>

      <nav aria-label="Hauptnavigation" className="bottom-nav">
        <ul className="mx-auto grid max-w-2xl grid-cols-5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={tab === id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setTab(id);
                }}
                className="nav-item"
              >
                <Icon aria-hidden="true" className="size-5" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
