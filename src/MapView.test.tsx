import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MIN_PIN_DISTANCE, MapView, pinZIndex, spreadPoints, type MapPin } from './MapView';
import { STATIONS } from './data/stations';

const pins: MapPin[] = STATIONS.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, number: s.number, day: s.day, highlight: s.highlight }));

describe('MapView (Leaflet/OSM)', () => {
  it('rendert nummerierte Pins, OSM-Attribution und Gesamtroute-Button', () => {
    const { container } = render(<MapView pins={pins} label="Testkarte" />);
    expect(screen.getByRole('region', { name: 'Testkarte' })).toBeInTheDocument();
    const pinEls = container.querySelectorAll('.leaflet-marker-icon .pin');
    expect(pinEls).toHaveLength(12);
    expect(pinEls[0]).toHaveTextContent('1');
    expect(container.querySelector('.leaflet-control-attribution')).toHaveTextContent('OpenStreetMap-Mitwirkende');
    expect(screen.getByRole('button', { name: /Gesamtroute zeigen/ })).toBeInTheDocument();
  });

  it('Tap auf Pin meldet die Station, aktive Station wird hervorgehoben', () => {
    const onSelect = vi.fn();
    const { container, rerender } = render(<MapView pins={pins} label="Testkarte" onSelect={onSelect} />);
    const marker = container.querySelector<HTMLElement>('.leaflet-marker-icon[title="5. Francisco de Salinas & die Klangwelt der Universität"]');
    expect(marker).not.toBeNull();
    fireEvent.click(marker!);
    expect(onSelect).toHaveBeenCalledWith('salinas');

    rerender(<MapView pins={pins} label="Testkarte" onSelect={onSelect} activeId="salinas" />);
    expect(container.querySelectorAll('.pin-active')).toHaveLength(1);
    expect(container.querySelector('.pin-active')).toHaveTextContent('5');
    expect(screen.getByRole('button', { name: /Zu Station 5/ })).toBeInTheDocument();
  });

  it('deutsche Zoom-Buttons (Hineinzoomen/Herauszoomen)', () => {
    const { container } = render(<MapView pins={pins} label="Testkarte" />);
    expect(container.querySelector('a[title="Hineinzoomen"]')).not.toBeNull();
    expect(container.querySelector('a[title="Herauszoomen"]')).not.toBeNull();
  });

  it('Highlight-Pin liegt über Nachbarn, aktiver Pin ganz oben', () => {
    const salinas = pins.find((p) => p.id === 'salinas')!;
    const other = pins.find((p) => p.id === 'escuelas-mayores')!;
    expect(pinZIndex(salinas, false)).toBe(300);
    expect(pinZIndex(other, false)).toBe(0);
    expect(pinZIndex(other, true)).toBe(600);
  });

  it('spreadPoints entzerrt dichte Cluster auf Mindestabstand, ferne Punkte bleiben', () => {
    const input = [
      { x: 100, y: 100 },
      { x: 110, y: 104 },
      { x: 118, y: 96 },
      { x: 100, y: 100 },
      { x: 400, y: 400 },
    ];
    const out = spreadPoints(input);
    for (let i = 0; i < out.length; i++)
      for (let j = i + 1; j < out.length; j++)
        expect(Math.hypot(out[i].x - out[j].x, out[i].y - out[j].y)).toBeGreaterThanOrEqual(MIN_PIN_DISTANCE - 0.5);
    expect(out[4]).toEqual({ x: 400, y: 400 });
  });
});
