import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

type Handler = (e: unknown) => void;

function loadSW(overrides: Record<string, unknown> = {}) {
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
    ...overrides,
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

  it('install legt die in index.html referenzierten ./assets/*.js & *.css mit in den Cache (v2)', async () => {
    const html = `<!doctype html><html><head>
      <link rel="icon" href="/salamanca-reisefuehrer/icon.svg" />
      <script type="module" crossorigin src="/salamanca-reisefuehrer/assets/index-AbC123.js"></script>
      <link rel="stylesheet" crossorigin href="/salamanca-reisefuehrer/assets/index-XyZ789.css">
      <link rel="modulepreload" href="./assets/vendor-Q1w2E3.js">
      <script src="https://cdn.example.org/assets/fremd.js"></script>
    </head></html>`;
    const added: string[][] = [];
    const cache = {
      addAll: vi.fn(async (urls: string[]) => void added.push(urls)),
      match: vi.fn(async (url: string) => (url.endsWith('index.html') ? { text: async () => html } : undefined)),
      put: vi.fn(),
    };
    const open = vi.fn(async () => cache);
    const { install } = loadSW({ caches: { open, match: vi.fn(), keys: vi.fn(async () => []) } });
    let done: Promise<unknown> = Promise.resolve();
    install({ waitUntil: (p: Promise<unknown>) => (done = p) });
    await done;

    expect(open).toHaveBeenCalledWith('salamanca-shell-v2');
    expect(added[0]).toContain('/salamanca-reisefuehrer/index.html');
    expect(added[1]).toEqual([
      '/salamanca-reisefuehrer/assets/index-AbC123.js',
      '/salamanca-reisefuehrer/assets/index-XyZ789.css',
      '/salamanca-reisefuehrer/assets/vendor-Q1w2E3.js',
    ]);
  });
});
