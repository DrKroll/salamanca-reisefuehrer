#!/usr/bin/env node
// Lizenz-/Urheberrechts-Guardrail: keine Stockfoto- oder Fremd-CDN-Quellen,
// OpenStreetMap-Attribution muss vorhanden sein.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const SCAN_DIRS = ['src', 'public', 'index.html'];
const EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.html', '.json', '.webmanifest', '.svg', '.md']);

const FORBIDDEN = [
  /shutterstock/i,
  /gettyimages/i,
  /istockphoto/i,
  /adobe\.com\/stock/i,
  /stock\.adobe\.com/i,
  /unsplash\.com/i,
  /pexels\.com/i,
  /fonts\.googleapis\.com/i,
  /fonts\.gstatic\.com/i,
];
const OSM_ATTRIBUTION = /OpenStreetMap-Mitwirkende/;

function walk(p, out = []) {
  const abs = join(root, p);
  let st;
  try { st = statSync(abs); } catch { return out; }
  if (st.isDirectory()) {
    for (const e of readdirSync(abs)) walk(join(p, e), out);
  } else if (EXTS.has(extname(abs)) || p === 'index.html') {
    out.push(abs);
  }
  return out;
}

const files = SCAN_DIRS.flatMap((d) => walk(d));
const violations = [];
let osmFound = false;

for (const f of files) {
  const text = readFileSync(f, 'utf8');
  if (OSM_ATTRIBUTION.test(text)) osmFound = true;
  text.split('\n').forEach((line, i) => {
    for (const re of FORBIDDEN) {
      if (re.test(line)) violations.push(`${relative(root, f)}:${i + 1}  verbotene Quelle (${re.source})`);
    }
  });
}

if (!osmFound) violations.push('Keine "© OpenStreetMap-Mitwirkende"-Attribution in src/ gefunden.');

if (violations.length) {
  console.error('✗ check:licenses fehlgeschlagen:\n  ' + violations.join('\n  '));
  process.exit(1);
}
console.log(`✓ check:licenses: ${files.length} Dateien geprüft, keine Stock-/Fremd-CDN-Quellen, OSM-Attribution vorhanden.`);
