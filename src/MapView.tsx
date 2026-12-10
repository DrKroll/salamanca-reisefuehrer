import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { LocateFixed, Route } from 'lucide-react';

export const OSM_ATTRIBUTION =
  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>';

export const SALAMANCA_CENTER: [number, number] = [40.9618, -5.6655];

export interface MapPin {
  id: string;
  name: string;
  lat: number;
  lng: number;
  /** Nummer der Station im Rundgang (Pin-Beschriftung). */
  number?: number;
  day?: 1 | 2;
  /** Pflicht-Highlight (z. B. Salinas): liegt über Nachbar-Pins. */
  highlight?: boolean;
}

interface Props {
  pins: MapPin[];
  label: string;
  /** Aktive Station: wird hervorgehoben und herangezoomt. */
  activeId?: string | null;
  onSelect?: (id: string) => void;
  /** Routen-Polyline je Tag zeichnen. */
  showRoute?: boolean;
  variant?: 'compact' | 'full';
}

/** Mindestabstand der Pin-Mittelpunkte in px: 44-px-Trefferflächen überdecken nie die Mitte eines Nachbar-Pins. */
export const MIN_PIN_DISTANCE = 48;

export const pinZIndex = (pin: MapPin, active: boolean) => (active ? 600 : pin.highlight ? 300 : 0);

/**
 * Schiebt zu dicht liegende Punkte (Bildschirm-Pixel) symmetrisch auseinander, bis alle Paare
 * mindestens `min` px Abstand haben. Weit entfernte Punkte bleiben unverändert.
 */
export function spreadPoints(points: { x: number; y: number }[], min = MIN_PIN_DISTANCE, iterations = 40) {
  const pts = points.map((p) => ({ x: p.x, y: p.y }));
  for (let it = 0; it < iterations; it++) {
    let moved = false;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        let dx = pts[j].x - pts[i].x;
        let dy = pts[j].y - pts[i].y;
        let d = Math.hypot(dx, dy);
        if (d >= min - 0.01) continue;
        if (d < 1e-6) {
          const a = (j * 2 * Math.PI) / pts.length;
          dx = Math.cos(a);
          dy = Math.sin(a);
          d = 1;
        }
        const push = (min - d) / 2 + 0.05;
        const ux = dx / d;
        const uy = dy / d;
        pts[i].x -= ux * push;
        pts[i].y -= uy * push;
        pts[j].x += ux * push;
        pts[j].y += uy * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return pts;
}

const ROUTE_COLORS: Record<1 | 2, string> = { 1: '#8B1E2D', 2: '#7A4E12' };

function pinIcon(pin: MapPin, active: boolean) {
  const cls = ['pin', `pin-tag${pin.day ?? 1}`, active ? 'pin-active' : ''].join(' ');
  return L.divIcon({
    className: 'pin-wrap',
    html: `<span class="${cls}" aria-hidden="true">${pin.number ?? '•'}</span>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
}

/**
 * Interaktive OSM-Karte (Leaflet) mit nummerierten Routen-Pins (eigene HTML-Pins, keine fremden
 * Icon-Bilder), Routen-Polyline je Tag, Auswahl per Tap und Zoom auf aktive Station / Gesamtroute.
 */
export function MapView({ pins, label, activeId = null, onSelect, showRoute = true, variant = 'compact' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef(new Map<string, L.Marker>());
  const spreadRef = useRef<() => void>(() => {});
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Karte einmalig anlegen.
  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, {
      scrollWheelZoom: false,
      // Kompaktkarte: Ein-Finger-Wischen scrollt die Seite, zwei Finger zoomen.
      dragging: variant === 'full' || !L.Browser.mobile,
      attributionControl: true,
      zoomControl: false,
    });
    L.control.zoom({ zoomInTitle: 'Hineinzoomen', zoomOutTitle: 'Herauszoomen' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: OSM_ATTRIBUTION,
    }).addTo(map);
    map.setView(SALAMANCA_CENTER, 15);
    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);
    // Dicht liegende Pins (z. B. Escuelas Mayores / Salinas / Escuelas Menores) je Zoomstufe entzerren.
    map.on('zoomend viewreset', () => spreadRef.current());
    const t = window.setTimeout(() => map.invalidateSize(), 0);
    return () => {
      window.clearTimeout(t);
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markersRef.current.clear();
    };
  }, [variant]);

  /** Pins nur in der Darstellung leicht versetzen, damit jeder einzeln antippbar bleibt. */
  spreadRef.current = () => {
    const map = mapRef.current;
    if (!map) return;
    const entries = pins.map((p) => ({ p, m: markersRef.current.get(p.id) })).filter((e): e is { p: MapPin; m: L.Marker } => !!e.m);
    if (entries.length < 2) return;
    const spread = spreadPoints(entries.map(({ p }) => map.latLngToLayerPoint([p.lat, p.lng])));
    entries.forEach(({ m }, i) => m.setLatLng(map.layerPointToLatLng(L.point(spread[i].x, spread[i].y))));
  };

  const fitRoute = () => {
    const map = mapRef.current;
    if (!map || pins.length === 0) return;
    if (pins.length === 1) map.setView([pins[0].lat, pins[0].lng], 17);
    else map.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])).pad(0.15));
  };

  // Pins & Route zeichnen.
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();
    markersRef.current.clear();

    if (showRoute) {
      for (const day of [1, 2] as const) {
        const line = pins.filter((p) => (p.day ?? 1) === day).map((p) => [p.lat, p.lng] as [number, number]);
        if (line.length > 1) {
          L.polyline(line, { color: ROUTE_COLORS[day], weight: 4, opacity: 0.8, dashArray: '2 8', lineCap: 'round' }).addTo(layer);
        }
      }
    }

    for (const p of pins) {
      const marker = L.marker([p.lat, p.lng], {
        icon: pinIcon(p, p.id === activeId),
        title: `${p.number ? `${p.number}. ` : ''}${p.name}`,
        alt: p.name,
        keyboard: true,
        riseOnHover: true,
      })
        .on('click', () => onSelectRef.current?.(p.id))
        .on('keypress', (e: L.LeafletKeyboardEvent) => {
          if (e.originalEvent.key === 'Enter' || e.originalEvent.key === ' ') onSelectRef.current?.(p.id);
        })
        .addTo(layer);
      marker.setZIndexOffset(pinZIndex(p, p.id === activeId));
      markersRef.current.set(p.id, marker);
    }
    spreadRef.current();
    if (!activeId || !pins.some((p) => p.id === activeId)) fitRoute();
    // activeId bewusst nicht in den Abhängigkeiten – Hervorhebung übernimmt der nächste Effekt.
  }, [pins, showRoute]);

  // Aktive Station hervorheben und heranzoomen.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    for (const p of pins) {
      const m = markersRef.current.get(p.id);
      if (!m) continue;
      const active = p.id === activeId;
      m.setIcon(pinIcon(p, active));
      m.setZIndexOffset(pinZIndex(p, active));
    }
    const active = pins.find((p) => p.id === activeId);
    if (active) map.setView([active.lat, active.lng], 17, { animate: true });
  }, [activeId, pins]);

  const active = pins.find((p) => p.id === activeId);

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className={`${variant === 'full' ? 'h-[55vh] min-h-72' : 'h-60'} w-full overflow-hidden rounded-2xl border border-tinte-900/20 shadow-sm`}
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-secondary" onClick={fitRoute}>
          <Route aria-hidden="true" className="size-4" /> Gesamtroute zeigen
        </button>
        {active && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => mapRef.current?.setView([active.lat, active.lng], 17, { animate: true })}
          >
            <LocateFixed aria-hidden="true" className="size-4" /> Zu Station {active.number}
          </button>
        )}
      </div>
    </div>
  );
}
