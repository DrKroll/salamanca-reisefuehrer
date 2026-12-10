import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MapView, type MapPin } from './MapView';
import { STATIONS } from './data/stations';

const pins: MapPin[] = STATIONS.map((s) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, number: s.number, day: s.day }));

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
});
