// Core theme assembly shared by build / check / preview / tests.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate } from './validate.mjs';
import { workbench } from '../../src/roles/workbench.mjs';
import { tokens } from '../../src/roles/tokens.mjs';
import { semantic } from '../../src/roles/semantic.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const THEMES_SRC = join(ROOT, 'src', 'themes');
export const THEMES_OUT = join(ROOT, 'themes');
export const SCHEMA = JSON.parse(readFileSync(join(ROOT, 'src', 'palette.schema.json'), 'utf8'));

const sortKeys = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

export function listSlugs({ includeFixtures = false } = {}) {
  if (!existsSync(THEMES_SRC)) return [];
  return readdirSync(THEMES_SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && (includeFixtures || !d.name.startsWith('_')))
    .filter((d) => existsSync(join(THEMES_SRC, d.name, 'palette.json')))
    .map((d) => d.name)
    .sort();
}

export function loadPalette(slug) {
  const dir = join(THEMES_SRC, slug);
  const palette = JSON.parse(readFileSync(join(dir, 'palette.json'), 'utf8'));
  const ovPath = join(dir, 'overrides.json');
  const overrides = existsSync(ovPath) ? JSON.parse(readFileSync(ovPath, 'utf8')) : {};
  return { palette, overrides };
}

export function validatePalette(palette, slug) {
  const errors = validate(palette, SCHEMA);
  if (slug && palette.id !== slug) errors.push(`$.id: "${palette.id}" must equal directory name "${slug}"`);
  return errors;
}

/** Assemble the VS Code theme object from a palette (+ optional overrides). */
export function buildTheme(palette, overrides = {}) {
  const colors = { ...workbench(palette), ...(overrides.colors ?? {}) };
  const tokenColors = [...tokens(palette), ...(overrides.tokenColors ?? [])];
  const semanticTokenColors = { ...semantic(palette), ...(overrides.semanticTokenColors ?? {}) };
  return {
    name: palette.name,
    type: 'light',
    semanticHighlighting: true,
    colors: sortKeys(colors),
    tokenColors,
    semanticTokenColors,
  };
}
