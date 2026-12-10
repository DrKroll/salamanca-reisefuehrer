import { describe, expect, it, vi } from 'vitest';
import { readIdSet, writeIdSet } from './storage';

describe('storage', () => {
  it('liest und schreibt ID-Mengen', () => {
    expect(writeIdSet('k', ['a', 'b'])).toBe(true);
    expect(readIdSet('k')).toEqual(['a', 'b']);
  });

  it('ignoriert kaputtes JSON und fremde Typen', () => {
    window.localStorage.setItem('k', '{kaputt');
    expect(readIdSet('k')).toEqual([]);
    window.localStorage.setItem('k', JSON.stringify(['a', 3, null, 'b']));
    expect(readIdSet('k')).toEqual(['a', 'b']);
    window.localStorage.setItem('k', JSON.stringify({ a: 1 }));
    expect(readIdSet('k')).toEqual([]);
  });

  it('fällt sicher zurück, wenn localStorage wirft', () => {
    const g = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blockiert');
    });
    const s = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('voll');
    });
    expect(readIdSet('k')).toEqual([]);
    expect(writeIdSet('k', ['a'])).toBe(false);
    g.mockRestore();
    s.mockRestore();
  });
});
