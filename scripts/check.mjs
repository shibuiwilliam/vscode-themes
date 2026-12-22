#!/usr/bin/env node
// Quality gate. Hard failures exit non-zero. Usage:
//   node scripts/check.mjs [--theme <slug>] [--json] [--strict] [--quiet] [--no-render]
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { THEMES_OUT, listSlugs, loadPalette, validatePalette, buildTheme } from './lib/theme.mjs';
import { runChecks, summarize } from './lib/checks.mjs';
import { tokenizeSamples } from './lib/tokenize.mjs';

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const only = flag('--theme') ? args[args.indexOf('--theme') + 1] : null;
const slugs = only ? [only] : listSlugs();
if (!slugs.length) { console.log('no themes found'); process.exit(0); }

const report = [];
let exit = 0;
for (const slug of slugs) {
  let loaded;
  try { loaded = loadPalette(slug); } catch (e) { report.push({ slug, error: `cannot load palette: ${e.message}` }); exit = 1; continue; }
  const { palette, overrides } = loaded;
  const errors = validatePalette(palette, slug);
  if (errors.length) { report.push({ slug, error: `invalid palette:\n  ${errors.join('\n  ')}` }); exit = 1; continue; }
  const theme = buildTheme(palette, overrides);
  const rendered = flag('--no-render') ? null : await tokenizeSamples(theme);
  const results = runChecks(theme, palette, { renderedTokens: rendered });

  // generated file must be up to date
  const file = join(THEMES_OUT, `${slug}-color-theme.json`);
  const expected = JSON.stringify(theme, null, 2) + '\n';
  const fresh = existsSync(file) && readFileSync(file, 'utf8') === expected;
  results.unshift({ level: 'hard', id: 'build-fresh', ok: fresh, msg: fresh ? `themes/${slug}-color-theme.json is up to date` : `themes/${slug}-color-theme.json is missing or stale — run: npm run build -- --theme ${slug}` });

  const s = summarize(results);
  if (s.hardFail.length || (flag('--strict') && s.softFail.length)) exit = 1;
  report.push({ slug, results, ...s });
}

if (flag('--json')) {
  console.log(JSON.stringify(report.map((r) => ({ slug: r.slug, error: r.error, hardFail: r.hardFail, softFail: r.softFail, hardTotal: r.hardTotal, softTotal: r.softTotal })), null, 2));
} else {
  for (const r of report) {
    if (r.error) { console.log(`✗ ${r.slug}: ${r.error}`); continue; }
    const icon = r.hardFail.length ? '✗' : r.softFail.length ? '△' : '✓';
    console.log(`${icon} ${r.slug}: hard ${r.hardTotal - r.hardFail.length}/${r.hardTotal}, soft ${r.softTotal - r.softFail.length}/${r.softTotal}`);
    for (const f of r.hardFail) console.log(`    HARD  ${f.msg}`);
    for (const f of r.softFail) console.log(`    soft  ${f.msg}`);
    if (flag('--verbose')) for (const f of r.results.filter((x) => x.ok)) console.log(`    ok    ${f.msg}`);
  }
}
process.exit(exit);
