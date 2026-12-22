#!/usr/bin/env node
// Generates icon.png (256x256): a grid of swatches, one per theme (background + accent).
import { writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { ROOT, listSlugs, loadPalette } from './lib/theme.mjs';

const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!CHROME) { console.error('Chrome not found'); process.exit(1); }
const slugs = listSlugs();
const cols = Math.ceil(Math.sqrt(slugs.length * 1.25));
const cells = slugs.map((s) => {
  const { palette: p } = loadPalette(s);
  return `<div class="c" style="background:${p.neutral.bg0}"><i style="background:${p.accent.primary}"></i><b style="background:${p.syntax.keyword}"></b></div>`;
}).join('');
const html = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}body{width:256px;height:256px;background:#FBFAF6;display:flex;align-items:center;justify-content:center}
.g{display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:20px;width:256px}
.c{aspect-ratio:1;border-radius:50%;position:relative;border:1.5px solid rgba(0,0,0,.12);overflow:hidden}
.c i{position:absolute;left:50%;top:50%;width:46%;height:46%;border-radius:50%;transform:translate(-80%,-50%)}
.c b{position:absolute;left:50%;top:50%;width:30%;height:30%;border-radius:50%;transform:translate(10%,-50%)}
</style><div class="g">${cells}</div>`;
const file = join(tmpdir(), 'hiyori-icon.html');
writeFileSync(file, html);
const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=256,256', `--screenshot=${join(ROOT, 'icon.png')}`, `file://${file}`], { encoding: 'utf8', timeout: 60000 });
console.log(r.status === 0 ? '✓ icon.png' : `✗ ${r.stderr}`);
