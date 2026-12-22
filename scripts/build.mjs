#!/usr/bin/env node
// palette.json (+ overrides.json) -> themes/<slug>-color-theme.json, and package.json contributes.themes.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, THEMES_OUT, listSlugs, loadPalette, validatePalette, buildTheme } from './lib/theme.mjs';

const args = process.argv.slice(2);
const only = args.includes('--theme') ? args[args.indexOf('--theme') + 1] : null;
const all = listSlugs({ includeFixtures: Boolean(only && only.startsWith('_')) });
const targets = only ? [only] : all;

let failed = false;
mkdirSync(THEMES_OUT, { recursive: true });
const labels = [];

for (const slug of all) {
  const { palette, overrides } = loadPalette(slug);
  const errors = validatePalette(palette, slug);
  if (errors.length) {
    if (targets.includes(slug)) {
      failed = true;
      console.error(`✗ ${slug}: invalid palette`);
      for (const e of errors) console.error(`    ${e}`);
    }
    continue;
  }
  if (!slug.startsWith('_')) labels.push({ slug, label: palette.name });
  if (!targets.includes(slug)) continue;
  const theme = buildTheme(palette, overrides);
  writeFileSync(join(THEMES_OUT, `${slug}-color-theme.json`), JSON.stringify(theme, null, 2) + '\n');
  console.log(`✓ ${slug} → themes/${slug}-color-theme.json (${Object.keys(theme.colors).length} colors, ${theme.tokenColors.length} token rules)`);
}

if (only && !all.includes(only)) {
  console.error(`✗ unknown theme "${only}"`);
  failed = true;
}

// Remove generated theme files whose source no longer exists (full builds only).
if (!only) {
  const keep = new Set(all.map((s) => `${s}-color-theme.json`));
  for (const f of readdirSync(THEMES_OUT)) {
    if (f.endsWith('-color-theme.json') && !keep.has(f)) {
      unlinkSync(join(THEMES_OUT, f));
      console.log(`- removed stale ${f}`);
    }
  }
}

// package.json contributes.themes (only themes that validated). Skipped for single-theme builds so
// parallel theme authors never write the shared manifest; the orchestrator runs a full build.
if (only) process.exit(failed ? 1 : 0);
const pkgPath = join(ROOT, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.contributes = {
  ...pkg.contributes,
  themes: labels.map(({ slug, label }) => ({ label, uiTheme: 'vs', path: `./themes/${slug}-color-theme.json` })),
};
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

process.exit(failed ? 1 : 0);
