import { describe, expect, it } from 'vitest';
import { STATIONS, TAG_LABELS, stationsForDay } from './stations';
import { EXCURSIONS } from './excursions';

describe('Stationsdaten', () => {
  it('enthält 12 Stationen, je 6 pro Tag, fortlaufend nummeriert', () => {
    expect(STATIONS).toHaveLength(12);
    expect(stationsForDay(1).map((s) => s.number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(stationsForDay(2).map((s) => s.number)).toEqual([7, 8, 9, 10, 11, 12]);
    expect(new Set(STATIONS.map((s) => s.id)).size).toBe(12);
  });

  it('alle Koordinaten liegen in der Altstadt von Salamanca', () => {
    for (const s of STATIONS) {
      expect(s.lat).toBeGreaterThan(40.955);
      expect(s.lat).toBeLessThan(40.967);
      expect(s.lng).toBeGreaterThan(-5.672);
      expect(s.lng).toBeLessThan(-5.66);
    }
  });

  it('nur gültige Themen-Tags und plausible Gehzeiten', () => {
    for (const s of STATIONS) {
      expect(s.tags.length).toBeGreaterThan(0);
      for (const t of s.tags) expect(Object.keys(TAG_LABELS)).toContain(t);
      expect(s.walkMinutes).toBeGreaterThanOrEqual(0);
      expect(s.walkMinutes).toBeLessThanOrEqual(15);
      expect(s.paragraphs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('Salinas ist das einzige Pflicht-Highlight und trägt die Kernfakten', () => {
    const hl = STATIONS.filter((s) => s.highlight);
    expect(hl.map((s) => s.id)).toEqual(['salinas']);
    const text = hl[0].paragraphs.join(' ');
    for (const fact of ['1513–1590', '1567', 'De musica libri septem', '1577', 'Fray Luis de León', 'Alte Kathedrale']) {
      expect(`${hl[0].name} ${text}`).toContain(fact);
    }
  });

  it('vier Exkurse, Salinas zuerst und hervorgehoben, Verweise gültig', () => {
    expect(EXCURSIONS).toHaveLength(4);
    expect(EXCURSIONS[0].highlight).toBe(true);
    const ids = new Set(STATIONS.map((s) => s.id));
    for (const e of EXCURSIONS) for (const r of e.relatedStations) expect(ids.has(r)).toBe(true);
  });
});
