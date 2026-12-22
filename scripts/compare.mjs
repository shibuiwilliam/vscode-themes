#!/usr/bin/env node
// Cross-theme comparison (PLAN P3): closest pairs, axis coverage, and look-alikes of well-known themes.
//   node scripts/compare.mjs [--top 15] [--json]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, listSlugs, loadPalette } from './lib/theme.mjs';
import { oklabDistance } from './lib/color.mjs';

const args = process.argv.slice(2);
const top = args.includes('--top') ? +args[args.indexOf('--top') + 1] : 15;
const ROLES = ['keyword', 'string', 'number', 'function', 'type', 'constant'];
const slugs = listSlugs();
const P = Object.fromEntries(slugs.map((s) => [s, loadPalette(s).palette]));

// Theme distance: background (weight 3), accent (2), syntax roles (mean, weight 3), comment (1). OKLab units.
function themeDistance(a, b) {
  const bg = oklabDistance(a.neutral.bg0, b.neutral.bg0);
  const acc = oklabDistance(a.accent.primary, b.accent.primary);
  const syn = ROLES.reduce((s, r) => s + oklabDistance(a.syntax[r], b.syntax[r]), 0) / ROLES.length;
  const com = oklabDistance(a.neutral.comment, b.neutral.comment);
  return (3 * bg * 4 + 2 * acc + 3 * syn + com) / 9; // bg is small-range, so up-weight it
}

const pairs = [];
for (let i = 0; i < slugs.length; i++) for (let j = i + 1; j < slugs.length; j++) {
  pairs.push({ a: slugs[i], b: slugs[j], d: themeDistance(P[slugs[i]], P[slugs[j]]), bg: oklabDistance(P[slugs[i]].neutral.bg0, P[slugs[j]].neutral.bg0), syn: ROLES.reduce((s, r) => s + oklabDistance(P[slugs[i]].syntax[r], P[slugs[j]].syntax[r]), 0) / ROLES.length });
}
pairs.sort((x, y) => x.d - y.d);

// Axis coverage
const axes = ['temperature', 'saturation', 'contrast', 'chrome'];
const coverage = Object.fromEntries(axes.map((ax) => [ax, slugs.reduce((m, s) => ((m[P[s].tags[ax]] ??= []).push(s), m), {})]));
const combos = slugs.reduce((m, s) => { const t = P[s].tags; const k = `${t.temperature}/${t.saturation}/${t.contrast}/${t.chrome}`; (m[k] ??= []).push(s); return m; }, {});

// Look-alikes of known themes
const refs = JSON.parse(readFileSync(join(ROOT, 'scripts', 'reference-themes.json'), 'utf8'));
const lookalike = [];
for (const s of slugs) for (const [name, r] of Object.entries(refs)) {
  if (name.startsWith('_')) continue;
  const roles = ROLES.map((k) => oklabDistance(P[s].syntax[k], r[k]));
  const syn = roles.reduce((a, b) => a + b, 0) / roles.length;
  const bg = oklabDistance(P[s].neutral.bg0, r.bg);
  const close = roles.filter((d) => d < 0.06).length;
  lookalike.push({ theme: s, ref: name, syn, bg, closeRoles: close });
}
lookalike.sort((a, b) => a.syn - b.syn);

if (args.includes('--json')) {
  console.log(JSON.stringify({ closestPairs: pairs.slice(0, top), coverage, duplicateCombos: Object.entries(combos).filter(([, v]) => v.length > 1), lookalikes: lookalike.slice(0, top) }, null, 2));
} else {
  console.log(`# ${slugs.length} themes, ${pairs.length} pairs\n\n## Closest pairs (distance; bg ΔOK; mean syntax ΔOK) — smaller = more alike`);
  for (const p of pairs.slice(0, top)) console.log(`  ${p.a} ↔ ${p.b}: ${p.d.toFixed(3)}  (bg ${p.bg.toFixed(3)}, syn ${p.syn.toFixed(3)})`);
  console.log('\n## Axis coverage');
  for (const ax of axes) console.log(`  ${ax}: ` + Object.entries(coverage[ax]).map(([k, v]) => `${k}=${v.length}`).join('  '));
  const dup = Object.entries(combos).filter(([, v]) => v.length > 1);
  console.log('\n## Identical (temperature/saturation/contrast/chrome) combos — differentiate by accent hue:');
  for (const [k, v] of dup) console.log(`  ${k}: ${v.join(', ')}`);
  console.log('\n## Closest to well-known themes (mean syntax ΔOK over 6 roles; < 0.08 is suspicious)');
  for (const l of lookalike.slice(0, top)) console.log(`  ${l.theme} ~ ${l.ref}: syn ${l.syn.toFixed(3)}, bg ${l.bg.toFixed(3)}, roles<0.06: ${l.closeRoles}/6`);
}
