# 2 Tage Salamanca – Reiseführer für Bildungsbürger

Mobiler 2-Tage-Reiseführer (PWA) für Salamanca mit den Schwerpunkten **Musik, Bildung/Universität und Architektur** – inklusive Pflicht-Highlight **Francisco de Salinas (1513–1590)**, blinder Organist, Musiktheoretiker (*De musica libri septem*) und Musikprofessor an der Universität Salamanca.

**Live:** https://drkroll.github.io/salamanca-reisefuehrer/

## Tech-Stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · Leaflet + OpenStreetMap · lucide-react · Vitest + Testing Library (jsdom)

## Lokale Entwicklung

```bash
npm install
npm run dev            # http://localhost:5173/salamanca-reisefuehrer/
npm run ci             # check:licenses → typecheck → test → build
```

| Skript | Zweck |
| --- | --- |
| `dev` / `preview` | Dev-Server / Vorschau des Builds |
| `build` | Produktions-Build nach **`docs/`** (GitHub-Pages-Quelle) |
| `typecheck` | `tsc --noEmit` |
| `test` | Vitest (jsdom) |
| `check:licenses` | Lizenz-/Urheberrechts-Guardrail (siehe unten) |
| `ci` | alles zusammen |

## Deployment (GitHub Pages ohne Actions)

GitHub Pages liefert direkt aus **`main` → `/docs`** aus. `vite.config.ts` setzt `base: '/salamanca-reisefuehrer/'` und `build.outDir: 'docs'`; `public/.nojekyll` landet als `docs/.nojekyll` im Build.

**Release-Ablauf:** `npm run ci` → `docs/` mitcommitten → auf `main` pushen. Der gebaute Ordner `docs/` ist bewusst eingecheckt.

## Lizenz- & Urheberrechtsregeln (verbindlich)

1. **Texte:** ausschließlich eigenständig auf Deutsch formuliert. Recherche (z. B. Wikipedia) ist erlaubt, Übernahme fremder Formulierungen nicht.
2. **Karten:** nur **OpenStreetMap** (Leaflet + OSM-Tiles) mit sichtbarer Attribution **„© OpenStreetMap-Mitwirkende“** (Link auf https://www.openstreetmap.org/copyright).
3. **Bilder:** nur **eigene SVGs** oder **Wikimedia-Commons-Bilder unter Public Domain / CC0 bzw. korrekt attribuierter freier Lizenz** – mit vollständiger Angabe von Autor, Lizenz und Quelle direkt in der App (Bildnachweis).
4. **Verboten:** Stockfotos (Shutterstock, Getty, iStock, Adobe Stock, Unsplash, Pexels …), ungeklärte Web-Bilder und externe Font-CDNs (z. B. Google Fonts). Schriften nur System-Fonts oder lokal eingebunden.
5. `npm run check:licenses` prüft automatisch auf verbotene Quellen und auf die OSM-Attribution und ist Teil von `npm run ci`.

## Lizenz

Code: [MIT](LICENSE). Kartendaten: © OpenStreetMap-Mitwirkende, [ODbL](https://www.openstreetmap.org/copyright).
