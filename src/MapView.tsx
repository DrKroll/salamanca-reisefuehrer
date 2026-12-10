import { useEffect, useRef } from 'react';
import L from 'leaflet';

export const OSM_ATTRIBUTION =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>';

export interface MapPin {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface Props {
  pins: MapPin[];
  label: string;
}

/** Interaktive OSM-Karte (Leaflet). Pins als eigene CircleMarker – keine fremden Icon-Bilder. */
export function MapView({ pins, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: OSM_ATTRIBUTION,
    }).addTo(map);
    const markers = pins.map((p) =>
      L.circleMarker([p.lat, p.lng], { radius: 8, color: '#9a3412', fillOpacity: 0.85 })
        .bindPopup(p.name)
        .addTo(map),
    );
    if (markers.length) map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2));
    else map.setView([40.9651, -5.6640], 16);
    return () => {
      map.remove();
    };
  }, [pins]);

  return <div ref={ref} role="region" aria-label={label} className="h-64 w-full rounded-xl border border-stone-300" />;
}
