import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrast, parseHex, composite, oklabDistance, simulateCvd } from '../scripts/lib/color.mjs';
import { validate } from '../scripts/lib/validate.mjs';
import { SCHEMA, buildTheme, listSlugs, loadPalette, validatePalette } from '../scripts/lib/theme.mjs';
import { runChecks, summarize } from '../scripts/lib/checks.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const good = () => JSON.parse(readFileSync(join(here, 'fixtures', 'good', 'palette.json'), 'utf8'));
const fixtureOk = (p) => ({ ...p, id: 'fixture' });

test('contrast: black on white is 21:1, alpha is composited', () => {
  assert.equal(Math.round(contrast('#000000', '#FFFFFF')), 21);
  assert.ok(contrast('#00000080', '#FFFFFF') < 21 && contrast('#00000080', '#FFFFFF') > 3);
  const c = composite(parseHex('#FF000080'), parseHex('#FFFFFF'));
  assert.ok(Math.abs(c.g - 127.5) < 1);
});

test('oklab distance and CVD simulation behave', () => {
  assert.equal(oklabDistance('#123456', '#123456'), 0);
  assert.ok(oklabDistance('#FF0000', '#00FF00') > 0.3);
  const red = simulateCvd('#C62828', 'deutan');
  const green = simulateCvd('#2E7D32', 'deutan');
  assert.ok(oklabDistance(red, green) < oklabDistance('#C62828', '#2E7D32'));
});

test('schema accepts the good fixture and rejects broken palettes', () => {
  assert.deepEqual(validate(good(), SCHEMA), []);
  const bad = good();
  delete bad.syntax.keyword;
  bad.neutral.bg0 = 'white';
  bad.extra = 1;
  const errs = validate(bad, SCHEMA);
  assert.ok(errs.some((e) => e.includes('keyword')));
  assert.ok(errs.some((e) => e.includes('bg0')));
  assert.ok(errs.some((e) => e.includes('extra')));
});

test('build is deterministic and emits only valid colors', () => {
  const a = JSON.stringify(buildTheme(good()));
  const b = JSON.stringify(buildTheme(good()));
  assert.equal(a, b);
  const t = buildTheme(good());
  assert.equal(t.type, 'light');
  for (const v of Object.values(t.colors)) assert.doesNotThrow(() => parseHex(v));
  assert.ok(Object.keys(t.colors).length > 300);
});

test('overrides win over generated colors', () => {
  const t = buildTheme(good(), { colors: { 'editor.background': '#FFFFFF' } });
  assert.equal(t.colors['editor.background'], '#FFFFFF');
});

test('good fixture passes every Hard check', () => {
  const p = good();
  const results = runChecks(buildTheme(p), p);
  const { hardFail } = summarize(results);
  assert.deepEqual(hardFail.map((f) => f.msg), []);
});

test('dark background fails the brightness Hard check', () => {
  const p = good();
  p.neutral.bg0 = '#1E1E1E';
  const { hardFail } = summarize(runChecks(buildTheme(p), p));
  assert.ok(hardFail.some((f) => f.id === 'bright-editor'));
});

test('low-contrast syntax and comment fail Hard checks', () => {
  const p = good();
  p.syntax.string = '#9FCFB0';
  p.neutral.comment = '#C8CCD6';
  const { hardFail } = summarize(runChecks(buildTheme(p), p));
  assert.ok(hardFail.some((f) => f.id.startsWith('syntax-String')));
  assert.ok(hardFail.some((f) => f.id.startsWith('syntax-comment')));
});

test('weak body text fails fg-bg', () => {
  const p = good();
  p.neutral.fg0 = '#6B7280';
  const { hardFail } = summarize(runChecks(buildTheme(p), p));
  assert.ok(hardFail.some((f) => f.id === 'fg-bg'));
});

test('every shipped theme: valid palette, id matches dir, Hard checks pass', () => {
  for (const slug of listSlugs()) {
    const { palette, overrides } = loadPalette(slug);
    assert.deepEqual(validatePalette(palette, slug), [], `${slug}: palette invalid`);
    const { hardFail } = summarize(runChecks(buildTheme(palette, overrides), palette));
    assert.deepEqual(hardFail.map((f) => f.msg), [], `${slug}: hard failures`);
  }
});

test('fixtureOk helper keeps ids valid', () => {
  assert.equal(fixtureOk(good()).id, 'fixture');
});

test('package.json contributes every shipped theme, and each file exists', async () => {
  const { readFileSync: rf, existsSync: ex } = await import('node:fs');
  const pkg = JSON.parse(rf(join(here, '..', 'package.json'), 'utf8'));
  const slugs = listSlugs();
  assert.equal(pkg.contributes.themes.length, slugs.length);
  for (const t of pkg.contributes.themes) {
    assert.equal(t.uiTheme, 'vs');
    assert.ok(ex(join(here, '..', t.path)), `${t.path} missing`);
  }
});

test('generated theme files are fresh (match palette + roles)', () => {
  for (const slug of listSlugs()) {
    const { palette, overrides } = loadPalette(slug);
    const expected = JSON.stringify(buildTheme(palette, overrides), null, 2) + '\n';
    const actual = readFileSync(join(here, '..', 'themes', `${slug}-color-theme.json`), 'utf8');
    assert.equal(actual, expected, `${slug}: run npm run build`);
  }
});
