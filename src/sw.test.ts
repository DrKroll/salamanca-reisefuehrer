import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

type Handler = (e: unknown) => void;

function loadSW() {
  const handlers: Record<string, Handler> = {};
  const self = {
    registration: { scope: 'https://drkroll.github.io/salamanca-reisefuehrer/' },
    location: { origin: 'https://drkroll.github.io' },
    addEventListener: (type: string, h: Handler) => (handlers[type] = h),
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  };
  const code = readFileSync(resolve(process.cwd(), 'public/sw.js'), 'utf8');
  const ctx = {
    self,
    URL,
    caches: { match: vi.fn(() => Promise.resolve(undefined)), open: vi.fn(() => Promise.resolve({ put: vi.fn() })) },
    fetch: vi.fn(() => Promise.resolve({ ok: true, type: 'basic', clone: () => ({}) })),
    Promise,
  };
  runInNewContext(code, ctx);
  return handlers;
}

const fetchEvent = (url: string, mode = 'cors', method = 'GET') => ({
  request: { url, mode, method },
  respondWith: vi.fn(),
});

describe('Service Worker', () => {
  it('lässt OpenStreetMap-Kacheln und fremde Origins unangetastet', () => {
    const { fetch } = loadSW();
    const e = fetchEvent('https://tile.openstreetmap.org/16/31000/24500.png', 'no-cors');
    fetch(e);
    expect(e.respondWith).not.toHaveBeenCalled();
  });

  it('ignoriert Pfade außerhalb des Base-Paths und Nicht-GET', () => {
    const { fetch } = loadSW();
    const outside = fetchEvent('https://drkroll.github.io/anderes-projekt/');
    fetch(outside);
    expect(outside.respondWith).not.toHaveBeenCalled();
    const post = fetchEvent('https://drkroll.github.io/salamanca-reisefuehrer/x', 'cors', 'POST');
    fetch(post);
    expect(post.respondWith).not.toHaveBeenCalled();
  });

  it('bedient eigene Assets und Navigationen im Base-Path', () => {
    const { fetch } = loadSW();
    const asset = fetchEvent('https://drkroll.github.io/salamanca-reisefuehrer/assets/index-abc.js');
    const nav = fetchEvent('https://drkroll.github.io/salamanca-reisefuehrer/', 'navigate');
    fetch(asset);
    fetch(nav);
    expect(asset.respondWith).toHaveBeenCalled();
    expect(nav.respondWith).toHaveBeenCalled();
  });
});
