#!/usr/bin/env node
// Regenerates the theme catalog section of README.md (between the markers) from src/themes/*.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, THEMES_SRC, listSlugs, loadPalette } from './lib/theme.mjs';

const START = '<!-- themes:start -->';
const END = '<!-- themes:end -->';
const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
if (!readme.includes(START) || !readme.includes(END)) throw new Error('README.md is missing theme markers');

const conceptOf = (slug) => {
  const f = join(THEMES_SRC, slug, 'NOTES.md');
  if (!existsSync(f)) return '';
  const line = readFileSync(f, 'utf8').split('\n').find((l) => /^-\s*コンセプト[:：]/.test(l)) ?? '';
  const text = line.replace(/^-\s*コンセプト[:：]\s*/, '');
  const first = text.split('。')[0];
  return first.length > 90 ? first.slice(0, 88) + '…' : first;
};
const tagLabel = { temperature: { neutral: 'ニュートラル', warm: '暖色', cool: '寒色', tinted: '色味付き' }, contrast: { soft: 'ソフト', standard: '標準', high: '高コントラスト' }, saturation: { muted: '控えめ', standard: '標準', vivid: '鮮やか' } };

const rows = listSlugs().map((slug) => {
  const { palette: p } = loadPalette(slug);
  const t = p.tags;
  return `| **${p.name.replace(/^Hiyori /, '')}**<br/>\`${slug}\` | ${conceptOf(slug)} | ${t.tone === 'dim' ? 'やや暗め / ' : ''}${t.style === 'pop' ? '派手(pop) / ' : ''}${tagLabel.temperature[t.temperature]} / ${tagLabel.saturation[t.saturation]} / ${tagLabel.contrast[t.contrast]} / ${t.chrome === 'flat' ? 'フラット' : '罫線'} | [UI](previews/${slug}-ui.png) · [Code](previews/${slug}-code1.png) |`;
});

const table = [
  '| テーマ | コンセプト | 温度 / 彩度 / コントラスト / クローム | プレビュー |',
  '|---|---|---|---|',
  ...rows,
].join('\n');

// One overview image of every palette (PNG: vsce rejects SVG images in README).
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (CHROME) {
  const rowsHtml = listSlugs().map((slug) => {
    const { palette: p } = loadPalette(slug);
    const cs = [p.neutral.bg0, p.neutral.bg1, p.neutral.bg2, p.neutral.fg0, p.accent.primary, p.accent.secondary, p.syntax.keyword, p.syntax.function, p.syntax.string, p.syntax.number, p.syntax.type, p.syntax.constant, p.syntax.tag, p.status.error];
    return `<div class="r" style="background:${p.neutral.bg0};color:${p.neutral.fg0}"><span>${p.name.replace(/^Hiyori /, '').replace(/ Light$/, '')}</span>${cs.map((c) => `<i style="background:${c}"></i>`).join('')}</div>`;
  }).join('');
  const h = listSlugs().length * 34 + 12;
  const html = `<!doctype html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}body{width:640px;background:#fff;padding:6px;font:600 13px -apple-system,"Hiragino Sans",sans-serif}.r{display:flex;align-items:center;gap:5px;height:30px;margin-bottom:4px;padding:0 8px;border-radius:6px;border:1px solid rgba(0,0,0,.1)}.r span{width:84px}.r i{width:22px;height:22px;border-radius:5px;border:1px solid rgba(0,0,0,.15)}</style>${rowsHtml}`;
  const f = join(tmpdir(), 'hiyori-palettes.html');
  writeFileSync(f, html);
  const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=652,${h}`, `--screenshot=${join(ROOT, 'previews', 'palettes.png')}`, `file://${f}`], { encoding: 'utf8', timeout: 60000 });
  if (r.status !== 0) console.warn('palettes.png failed');
}

const next = readme.replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}\n\n![palettes](previews/palettes.png)\n\n${table}\n\n${END}`);
writeFileSync(join(ROOT, 'README.md'), next);
console.log(`✓ README.md: ${rows.length} themes`);
