import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { MapPin } from './MapView';

// Leaflet benötigt echtes Layout – im jsdom-Test durch einen Platzhalter ersetzen,
// der Pins als Buttons (= „Tap auf Pin“) und die aktive Station offenlegt.
vi.mock('./MapView', () => ({
  MapView: ({
    label,
    pins,
    activeId,
    onSelect,
  }: {
    label: string;
    pins: MapPin[];
    activeId?: string | null;
    onSelect?: (id: string) => void;
  }) => (
    <div role="region" aria-label={label} data-active={activeId ?? ''} data-pins={pins.map((p) => p.number).join(',')}>
      {pins.map((p) => (
        <button key={p.id} type="button" onClick={() => onSelect?.(p.id)}>
          Pin {p.number}
        </button>
      ))}
    </div>
  ),
}));

import App from './App';
import { STORAGE_KEYS } from './storage';

const nav = () => within(screen.getByRole('navigation', { name: 'Hauptnavigation' }));
const stationHeadings = () =>
  screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.replace(/^Station \d+: /, ''));

describe('App – Grundgerüst', () => {
  it('zeigt Titel, Karte und Salinas-Schwerpunkt', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: '2 Tage Salamanca' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Karte/ })).toBeInTheDocument();
    expect(screen.getAllByText(/Francisco de Salinas \(1513–1590\)/).length).toBeGreaterThan(0);
  });

  it('enthält die OpenStreetMap-Attribution', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'OpenStreetMap-Mitwirkende' })).toHaveAttribute(
      'href',
      'https://www.openstreetmap.org/copyright',
    );
  });
});

describe('Navigation Tag 1 / Tag 2', () => {
  it('startet mit Tag 1 (Stationen 1–6) und wechselt zu Tag 2 (Stationen 7–12)', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(nav().getByRole('link', { name: 'Tag 1' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { level: 2, name: /Universität, Gelehrsamkeit & Musik/ })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(stationHeadings()[0]).toBe('Plaza Mayor');
    expect(screen.getByRole('region', { name: 'Karte der Route Tag 1' })).toHaveAttribute('data-pins', '1,2,3,4,5,6');

    await user.click(nav().getByRole('link', { name: 'Tag 2' }));
    expect(nav().getByRole('link', { name: 'Tag 2' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('heading', { level: 2, name: /Kathedralen, Klöster/ })).toHaveFocus();
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(stationHeadings()).toContain('Puente Romano & Río Tormes');
    expect(stationHeadings()).not.toContain('Plaza Mayor');
    expect(window.location.hash).toBe('#tag-2');
  });

  it('öffnet den Tab aus dem URL-Hash', () => {
    window.history.replaceState(null, '', '/#exkurse');
    render(<App />);
    expect(nav().getByRole('link', { name: 'Exkurse' })).toHaveAttribute('aria-current', 'page');
  });

  it('alle Touch-Ziele der Navigation haben die Mindesthöhe-Klasse', () => {
    render(<App />);
    for (const link of nav().getAllByRole('link')) expect(link).toHaveClass('nav-item');
  });
});

describe('Themenfilter', () => {
  it('filtert nach Musik und Architektur', async () => {
    const user = userEvent.setup();
    render(<App />);
    const filter = within(screen.getByRole('group', { name: 'Themenfilter' }));
    expect(filter.getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Alle',
      'Musik',
      'Universität & Bildung',
      'Architektur',
      'Gemerkt',
    ]);

    await user.click(filter.getByRole('button', { name: 'Musik' }));
    expect(filter.getByRole('button', { name: 'Musik' })).toHaveAttribute('aria-pressed', 'true');
    expect(stationHeadings()).toEqual(['Francisco de Salinas & die Klangwelt der Universität']);

    await user.click(filter.getByRole('button', { name: 'Architektur' }));
    expect(stationHeadings()).toContain('Plaza Mayor');
    expect(stationHeadings()).not.toContain('Francisco de Salinas & die Klangwelt der Universität');

    await user.click(filter.getByRole('button', { name: 'Alle' }));
    expect(screen.getAllByRole('article')).toHaveLength(6);
  });

  it('„Gemerkt“ zeigt erst einen Hinweis, dann nur gemerkte Stationen', async () => {
    const user = userEvent.setup();
    render(<App />);
    const filter = within(screen.getByRole('group', { name: 'Themenfilter' }));
    await user.click(filter.getByRole('button', { name: 'Gemerkt' }));
    expect(screen.getByText(/noch nichts gemerkt/)).toBeInTheDocument();

    await user.click(filter.getByRole('button', { name: 'Alle' }));
    await user.click(screen.getByRole('button', { name: /^Merken\s*–\s*Casa de las Conchas/ }));
    await user.click(filter.getByRole('button', { name: 'Gemerkt' }));
    expect(stationHeadings()).toEqual(['Casa de las Conchas']);
  });
});

describe('Salinas-Highlight', () => {
  it('Station 5 ist als Pflicht-Highlight hervorgehoben und aufgeklappt', () => {
    render(<App />);
    const card = screen.getByRole('article', { name: /Francisco de Salinas & die Klangwelt/ });
    expect(within(card).getByText('Pflicht-Highlight')).toBeInTheDocument();
    expect(within(card).getByText(/De musica libri septem/)).toBeVisible();
    expect(within(card).getByText(/A Francisco de Salinas/)).toBeInTheDocument();
    expect(within(card).getAllByText(/mitteltönige/).length).toBeGreaterThan(0);
    expect(card.querySelector('details')).toHaveAttribute('open');
    expect(card.querySelector('[data-illustration="orgel"]')).not.toBeNull();
  });
});

describe('Abhaken & Merken (localStorage)', () => {
  it('speichert „Besucht“ und zeigt den Fortschritt, auch nach Neustart', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    expect(screen.getByText('0 von 12 Stationen besucht')).toBeInTheDocument();

    const btn = screen.getByRole('button', { name: /^Besucht\s*–\s*Plaza Mayor/ });
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-pressed', 'true');
    expect(btn).toHaveTextContent('Besucht ✓');
    expect(screen.getByText('1 von 12 Stationen besucht')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.visited) ?? '[]')).toEqual(['plaza-mayor']);

    await user.click(screen.getByRole('button', { name: /^Merken\s*–\s*Plaza Mayor/ }));
    expect(screen.getByRole('button', { name: /^Gemerkt ★\s*–\s*Plaza Mayor/ })).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.bookmarked) ?? '[]')).toEqual(['plaza-mayor']);

    unmount();
    render(<App />);
    expect(screen.getByText('1 von 12 Stationen besucht')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Besucht ✓\s*–\s*Plaza Mayor/ })).toHaveAttribute('aria-pressed', 'true');

    // erneut tippen = Haken entfernen
    await user.click(screen.getByRole('button', { name: /^Besucht ✓\s*–\s*Plaza Mayor/ }));
    expect(screen.getByText('0 von 12 Stationen besucht')).toBeInTheDocument();
  });

  it('funktioniert ohne nutzbaren localStorage (sicherer Fallback)', async () => {
    const user = userEvent.setup();
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    render(<App />);
    await user.click(screen.getByRole('button', { name: /^Besucht\s*–\s*Plaza Mayor/ }));
    expect(screen.getByText('1 von 12 Stationen besucht')).toBeInTheDocument();
    get.mockRestore();
    set.mockRestore();
  });

  it('setzt den Fortschritt im Info-Tab zurück', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(STORAGE_KEYS.visited, JSON.stringify(['plaza-mayor', 'clerecia']));
    render(<App />);
    expect(screen.getByText('2 von 12 Stationen besucht')).toBeInTheDocument();
    await user.click(nav().getByRole('link', { name: 'Info' }));
    await user.click(screen.getByRole('button', { name: /zurücksetzen/ }));
    expect(screen.getByText('0 von 12 Stationen besucht')).toBeInTheDocument();
  });
});

describe('Karte', () => {
  it('„Auf Karte zeigen“ wechselt zur Karte und zoomt auf die Station', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /^Auf Karte zeigen\s*–\s*Casa de las Conchas/ }));
    expect(nav().getByRole('link', { name: 'Karte' })).toHaveAttribute('aria-current', 'page');
    const map = screen.getByRole('region', { name: 'Karte mit allen Routen-Stationen' });
    expect(map).toHaveAttribute('data-active', 'casa-conchas');
    expect(map).toHaveAttribute('data-pins', '1,2,3,4,5,6');
    expect(screen.getByRole('button', { name: 'Tag 1' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { level: 3, name: 'Casa de las Conchas' })).toBeInTheDocument();
  });

  it('Tag-1/Tag-2/Alle-Umschaltung und Tap auf Pin zeigt die Station', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(nav().getByRole('link', { name: 'Karte' }));
    const map = () => screen.getByRole('region', { name: 'Karte mit allen Routen-Stationen' });
    expect(map()).toHaveAttribute('data-pins', '1,2,3,4,5,6,7,8,9,10,11,12');
    await user.click(screen.getByRole('button', { name: 'Tag 2' }));
    expect(map()).toHaveAttribute('data-pins', '7,8,9,10,11,12');

    await user.click(within(map()).getByRole('button', { name: 'Pin 10' }));
    expect(map()).toHaveAttribute('data-active', 'puente-romano');
    expect(screen.getByRole('heading', { level: 3, name: 'Puente Romano & Río Tormes' })).toBeInTheDocument();

    // „Zur Station“ springt in den Tag-2-Tab zur Station-Karte
    await user.click(screen.getByRole('button', { name: /Zur Station/ }));
    expect(nav().getByRole('link', { name: 'Tag 2' })).toHaveAttribute('aria-current', 'page');
    const card = screen.getByRole('article', { name: /Puente Romano/ });
    expect(card).toHaveAttribute('data-selected', 'true');
  });

  it('Tap auf Pin in der Tageskarte markiert die Station-Karte', async () => {
    const user = userEvent.setup();
    render(<App />);
    const dayMap = screen.getByRole('region', { name: 'Karte der Route Tag 1' });
    await act(async () => {
      await user.click(within(dayMap).getByRole('button', { name: 'Pin 4' }));
    });
    expect(screen.getByRole('article', { name: /Escuelas Mayores/ })).toHaveAttribute('data-selected', 'true');
    expect(dayMap).toHaveAttribute('data-active', 'escuelas-mayores');
  });
});

describe('Exkurse & Lizenzen', () => {
  it('zeigt vier Exkurse, der Salinas-Exkurs ist hervorgehoben und geöffnet', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(nav().getByRole('link', { name: 'Exkurse' }));
    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(4);
    expect(articles[0]).toHaveAttribute('data-highlight', 'true');
    expect(within(articles[0]).getByRole('heading', { name: /Francisco de Salinas & die Musik des Goldenen Zeitalters/ })).toBeInTheDocument();
    expect(within(articles[0]).getByRole('button', { name: 'Exkurs schließen' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: /Schule von Salamanca/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Villamayor-Sandstein/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Vítores/ })).toBeInTheDocument();

    const vitores = articles[3];
    await user.click(within(vitores).getByRole('button', { name: 'Exkurs lesen' }));
    expect(within(vitores).getByText(/Stierblut/)).toBeVisible();
    expect(within(articles[0]).getByRole('button', { name: 'Exkurs lesen' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('Info-Tab nennt alle Rechte & Quellen', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(nav().getByRole('link', { name: 'Info' }));
    expect(screen.getByRole('heading', { level: 2, name: /Lizenzen & Quellen/ })).toBeInTheDocument();
    expect(screen.getByText(/eigenständig auf Deutsch verfasst/)).toBeInTheDocument();
    expect(screen.getByText(/Open Database License \(ODbL\)/)).toBeInTheDocument();
    expect(screen.getByText(/eigene SVG-Zeichnungen/)).toBeInTheDocument();
    expect(screen.getByText(/IP-Adresse an die OpenStreetMap Foundation/)).toBeInTheDocument();
    for (const lib of ['Leaflet – BSD-2-Clause-Lizenz', 'React – MIT-Lizenz', 'Vite – MIT-Lizenz']) {
      expect(screen.getByText(lib)).toBeInTheDocument();
    }
    expect(screen.getAllByRole('link', { name: 'OpenStreetMap-Mitwirkende' }).length).toBeGreaterThanOrEqual(2);
  });
});
