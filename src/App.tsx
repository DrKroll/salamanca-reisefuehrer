import { BookOpen, Map as MapIcon, Music } from 'lucide-react';
import { MapView, type MapPin } from './MapView';

// Koordinaten aus OpenStreetMap (ODbL), gerundet.
const START_PINS: MapPin[] = [
  { id: 'plaza-mayor', name: 'Plaza Mayor', lat: 40.9650, lng: -5.6640 },
  { id: 'escuelas-mayores', name: 'Escuelas Mayores (Alte Universität)', lat: 40.9612, lng: -5.6668 },
  { id: 'catedral', name: 'Alte & Neue Kathedrale', lat: 40.9605, lng: -5.6655 },
];

export default function App() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 pb-8">
      <header className="py-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-terrakotta-700">Reiseführer für Bildungsbürger</p>
        <h1 className="mt-1 text-3xl font-bold text-terrakotta-900">2 Tage Salamanca</h1>
        <p className="mt-2 text-stone-700">
          Universität, Musik und goldener Sandstein: ein Rundgang in zwei Tagen – mit Francisco de Salinas als Begleiter.
        </p>
      </header>

      <main className="flex flex-col gap-6">
        <section aria-labelledby="ueberblick" className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 id="ueberblick" className="flex items-center gap-2 text-xl font-semibold">
            <MapIcon aria-hidden="true" className="size-5 text-terrakotta-700" /> Überblick
          </h2>
          <div className="mt-3">
            <MapView pins={START_PINS} label="Karte der Salamanca-Altstadt" />
          </div>
        </section>

        <section aria-labelledby="themen" className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 id="themen" className="text-xl font-semibold">Schwerpunkte</h2>
          <ul className="mt-3 space-y-2 text-stone-800">
            <li className="flex items-center gap-2"><BookOpen aria-hidden="true" className="size-4 text-terrakotta-700" /> Universität & Schule von Salamanca</li>
            <li className="flex items-center gap-2"><Music aria-hidden="true" className="size-4 text-terrakotta-700" /> Musik – Francisco de Salinas (1513–1590)</li>
          </ul>
          <p className="mt-3 text-sm text-stone-600">Tag 1 & Tag 2 folgen in Kürze.</p>
        </section>
      </main>

      <footer className="mt-auto pt-8 text-xs text-stone-600">
        <p>
          Kartendaten ©{' '}
          <a className="underline" href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a> (ODbL).
          Texte: eigenständig verfasst. Code: MIT-Lizenz.
        </p>
      </footer>
    </div>
  );
}
