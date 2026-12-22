#!/usr/bin/env node
// Static previews: renders samples/ with the real TextMate grammars (shiki) inside a VS Code-like window.
//   node scripts/preview.mjs [--theme <slug>] [--no-png]
// Outputs previews/<slug>-ui.png, <slug>-code1.png, <slug>-code2.png (+ .html). Requires Google Chrome for PNGs.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, listSlugs, loadPalette, validatePalette, buildTheme } from './lib/theme.mjs';
import { tokenizeSamples } from './lib/tokenize.mjs';

const args = process.argv.slice(2);
const only = args.includes('--theme') ? args[args.indexOf('--theme') + 1] : null;
const noPng = args.includes('--no-png');
const slugs = only ? [only] : listSlugs();
const OUT = join(ROOT, 'previews');
mkdirSync(OUT, { recursive: true });

const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LH = 18; // line height px

// Render one tokenized line with decorations [{from,to,css}] applied on character offsets.
function renderLine(tokens, decos = []) {
  let pos = 0;
  let html = '';
  for (const tok of tokens) {
    const text = tok.content;
    const base = [`color:${tok.color}`];
    if (tok.fontStyle & 1) base.push('font-style:italic');
    if (tok.fontStyle & 2) base.push('font-weight:bold');
    if (tok.fontStyle & 4) base.push('text-decoration:underline');
    // split token text at deco boundaries
    const cuts = new Set([0, text.length]);
    for (const d of decos) {
      for (const b of [d.from - pos, d.to - pos]) if (b > 0 && b < text.length) cuts.add(b);
    }
    const pts = [...cuts].sort((a, b) => a - b);
    for (let i = 0; i < pts.length - 1; i++) {
      const seg = text.slice(pts[i], pts[i + 1]);
      const abs = pos + pts[i];
      const extra = decos.filter((d) => abs >= d.from && abs < d.to).map((d) => d.css);
      html += `<span style="${[...base, ...extra].join(';')}">${esc(seg)}</span>`;
    }
    pos += text.length;
  }
  return html || '&nbsp;';
}

function codeBlock(sample, C, { current = -1, decos = {}, gutter = {}, startLine = 1, maxLines = 999, fontSize = 12 } = {}) {
  const lines = sample.lines.slice(0, maxLines);
  const rows = lines.map((toks, i) => {
    const isCur = i === current;
    const bg = isCur ? `background:${C['editor.lineHighlightBackground']};` : '';
    const ln = isCur ? C['editorLineNumber.activeForeground'] : C['editorLineNumber.foreground'];
    const g = gutter[i] ? `border-left:3px solid ${gutter[i]};` : 'border-left:3px solid transparent;';
    return `<div class="ln" style="${bg}height:${LH}px"><span class="num" style="color:${ln};${g}">${startLine + i}</span><span class="code">${renderLine(toks, decos[i] ?? [])}</span></div>`;
  });
  return `<div class="codeblock" style="font-size:${fontSize}px">${rows.join('')}</div>`;
}

function swatches(palette) {
  const groups = [
    ['neutral', palette.neutral], ['accent', palette.accent], ['status', palette.status], ['syntax', palette.syntax], ['diff', palette.diff],
  ];
  return groups.map(([g, o]) => `<div class="sg"><div class="sgt">${g}</div><div class="sgr">${Object.entries(o).map(([k, v]) => `<div class="sw"><i style="background:${v}"></i><b>${k}</b><u>${v}</u></div>`).join('')}</div></div>`).join('');
}

function findDecos(line, word, css) {
  const text = line.map((t) => t.content).join('');
  const out = [];
  let i = -1;
  while ((i = text.indexOf(word, i + 1)) !== -1) out.push({ from: i, to: i + word.length, css });
  return out;
}

function pageShell(C, body, w, title) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:${w}px;background:${C['editor.background']};color:${C['foreground']};font:13px -apple-system,BlinkMacSystemFont,"Segoe UI","Hiragino Sans",sans-serif}
.mono,.codeblock{font-family:Menlo,Consolas,"DejaVu Sans Mono",monospace}
.ln{display:flex;white-space:pre;overflow:hidden}.num{display:inline-block;width:44px;text-align:right;padding-right:12px;flex:none;user-select:none}
.code{white-space:pre;overflow:hidden;min-width:0;flex:1}.codeblock{overflow:hidden}
.sg{margin:6px 12px}.sgt{font-size:11px;opacity:.7;margin-bottom:3px}.sgr{display:flex;flex-wrap:wrap;gap:6px}
.sw{width:92px;font-size:10px;line-height:1.25}.sw i{display:block;height:26px;border-radius:4px;border:1px solid rgba(0,0,0,.12)}.sw b{display:block;font-weight:600;margin-top:2px}.sw u{text-decoration:none;opacity:.75;font-family:Menlo,monospace}
</style></head><body>${body}</body></html>`;
}

function uiPage(slug, theme, palette, tokenized) {
  const C = theme.colors;
  const tsFull = tokenized.find((t) => t.file === 'sample.ts');
  const START = 11; // show the interesting part of the file
  const ts = { ...tsFull, lines: tsFull.lines.slice(START) };
  const py = tokenized.find((t) => t.file === 'sample.py');
  const diff = tokenized.find((t) => t.file === 'sample.diff');
  const bordered = palette.tags.chrome === 'bordered';
  const line = (k) => (bordered ? `1px solid ${C[k]}` : '1px solid transparent');

  const decos = {};
  const squig = (color) => `text-decoration:underline wavy ${color};text-decoration-skip-ink:none`;
  const lineText = (i) => ts.lines[i].map((t) => t.content).join('');
  const idx = (needle) => ts.lines.findIndex((l) => l.map((t) => t.content).join('').includes(needle));
  ts.lines.forEach((l, i) => {
    const d = findDecos(l, 'cache', `background:${C['editor.findMatchHighlightBackground']}`);
    if (d.length) decos[i] = d;
  });
  const cur = idx('async find(');
  const selLine = idx('const raw');
  const selStart = lineText(selLine).indexOf('const raw');
  decos[selLine] = [...(decos[selLine] ?? []), { from: selStart, to: selStart + 38, css: `background:${C['editor.selectionBackground']}` }];
  const errLine = idx('null ?? undefined');
  const ei = lineText(errLine).indexOf('null ?? undefined');
  decos[errLine] = [{ from: ei, to: ei + 4, css: squig(C['editorError.foreground']) }, { from: ei + 8, to: ei + 17, css: squig(C['editorWarning.foreground']) }];
  const gutter = { [idx('async find(') + 1]: C['editorGutter.addedBackground'], [idx('async find(') + 2]: C['editorGutter.addedBackground'], [idx('const raw')]: C['editorGutter.modifiedBackground'], [errLine + 1]: C['editorGutter.deletedBackground'] };

  const tree = [
    ['▾ HIYORI', 0, 'hdr'], ['▾ src', 1], ['inventory.ts', 2, 'sel'], ['types.ts', 2, 'mod'], ['cache.go', 2, 'add'], ['legacy.py', 2, 'del'], ['.env', 2, 'ign'], ['▸ themes', 1], ['package.json', 1],
  ];
  const decoColor = { mod: C['gitDecoration.modifiedResourceForeground'], add: C['gitDecoration.untrackedResourceForeground'], del: C['gitDecoration.deletedResourceForeground'], ign: C['gitDecoration.ignoredResourceForeground'] };
  const treeHtml = tree.map(([t, lvl, k]) => {
    const style = k === 'sel' ? `background:${C['list.activeSelectionBackground']};color:${C['list.activeSelectionForeground']}` : k === 'hdr' ? `font-size:11px;font-weight:600;color:${C['sideBarTitle.foreground']};padding-top:6px` : `color:${decoColor[k] ?? C['sideBar.foreground']}`;
    const badge = k && decoColor[k] ? `<span style="float:right;margin-right:10px;color:${decoColor[k]}">${{ mod: 'M', add: 'U', del: 'D', ign: '' }[k]}</span>` : '';
    return `<div style="padding:2px 8px 2px ${8 + lvl * 14}px;${style}">${t}${badge}</div>`;
  }).join('');

  const ansi = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
  const ansiRow = (pre) => ansi.map((a) => `<span style="color:${C[`terminal.ansi${pre}${a}`]}">${pre ? 'b' : ''}${a.slice(0, 3).toLowerCase()}</span>`).join(' ');

  const term = `<div class="mono" style="padding:6px 12px;font-size:12px;line-height:17px;color:${C['terminal.foreground']}">
<span style="color:${C['terminal.ansiGreen']}">~/hiyori</span> <span style="color:${C['terminal.ansiBlue']}">(main)</span> $ npm test<br>
<span style="color:${C['terminal.ansiGreen']}">✓</span> 12 passed &nbsp;<span style="color:${C['terminal.ansiYellow']}">⚠ 2 warnings</span> &nbsp;<span style="color:${C['terminal.ansiRed']}">✗ 1 failed</span><br>
<span style="color:${C['terminal.ansiCyan']}">info</span> <span style="color:${C['terminal.ansiMagenta']}">debug</span> ${ansiRow('')}<br>
bright: ${ansiRow('Bright')}<br>
<span style="background:${C['terminal.selectionBackground']}">selected text in terminal</span> <span style="border-left:2px solid ${C['terminalCursor.foreground']}">&nbsp;</span>
</div>`;

  const btn = (t, bg, fg, extra = '') => `<span style="display:inline-block;padding:4px 12px;border-radius:3px;background:${bg};color:${fg};${extra}">${t}</span>`;
  const note = (t, c) => `<div style="border:1px solid ${C['notifications.border']};background:${C['notifications.background']};color:${C['notifications.foreground']};padding:6px 10px;margin-bottom:6px"><b style="color:${c}">●</b> ${t}</div>`;

  const window = `
<div style="width:1440px;height:780px;display:flex;flex-direction:column;background:${C['editor.background']}">
  <div style="height:30px;background:${C['titleBar.activeBackground']};color:${C['titleBar.activeForeground']};border-bottom:${line('titleBar.border')};display:flex;align-items:center;justify-content:center;font-size:12px">
    <span style="padding:2px 40px;border:1px solid ${C['commandCenter.border']};border-radius:6px;background:${C['commandCenter.background']}">hiyori — ${esc(palette.name)}</span></div>
  <div style="flex:1;display:flex;min-height:0">
    <div style="width:48px;background:${C['activityBar.background']};border-right:${line('activityBar.border')};padding-top:8px">
      ${['■', '◎', '⑂', '▷', '▦'].map((g, i) => `<div style="height:40px;text-align:center;line-height:40px;font-size:18px;color:${i === 0 ? C['activityBar.foreground'] : C['activityBar.inactiveForeground']};${i === 0 ? `border-left:2px solid ${C['activityBar.activeBorder']}` : ''}">${g}${i === 2 ? `<sup style="font-size:9px;background:${C['activityBarBadge.background']};color:${C['activityBarBadge.foreground']};border-radius:8px;padding:0 4px">3</sup>` : ''}</div>`).join('')}
    </div>
    <div style="width:250px;background:${C['sideBar.background']};color:${C['sideBar.foreground']};border-right:${line('sideBar.border')}">
      <div style="padding:8px;font-size:11px;color:${C['sideBarTitle.foreground']}">EXPLORER</div>${treeHtml}
      <div style="margin-top:14px;padding:4px 8px;background:${C['sideBarSectionHeader.background']};font-size:11px;font-weight:600">OUTLINE</div>
      <div style="padding:8px"><div style="padding:3px 8px;border:1px solid ${C['input.border']};background:${C['input.background']};color:${C['input.placeholderForeground']}">Search…</div>
      <div style="margin-top:8px">${btn('Commit', C['button.background'], C['button.foreground'])} ${btn('Cancel', C['button.secondaryBackground'], C['button.secondaryForeground'])}</div></div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;min-width:0">
      <div style="height:35px;background:${C['editorGroupHeader.tabsBackground']};display:flex;border-bottom:${line('editorGroupHeader.tabsBorder')}">
        <div style="padding:9px 16px;background:${C['tab.activeBackground']};color:${C['tab.activeForeground']};border-top:2px solid ${C['tab.activeBorderTop']};border-right:${line('tab.border')}">inventory.ts</div>
        <div style="padding:9px 16px;background:${C['tab.inactiveBackground']};color:${C['tab.inactiveForeground']};border-right:${line('tab.border')}">types.ts</div>
        <div style="padding:9px 16px;background:${C['tab.inactiveBackground']};color:${C['tab.inactiveForeground']};border-right:${line('tab.border')}">cache.go ●</div>
      </div>
      <div style="padding:3px 16px;font-size:12px;color:${C['breadcrumb.foreground']};background:${C['breadcrumb.background']}">src › inventory.ts › <span style="color:${C['breadcrumb.focusForeground']}">InventoryService</span></div>
      <div style="flex:1;overflow:hidden;padding-top:4px;position:relative">${codeBlock(ts, C, { current: cur, decos, gutter, maxLines: 40, startLine: START + 1, fontSize: 13 })}
        <div style="position:absolute;right:24px;top:30px;width:330px;background:${C['editorSuggestWidget.background']};border:1px solid ${C['editorSuggestWidget.border']};color:${C['editorSuggestWidget.foreground']};font-size:12px;box-shadow:0 2px 8px ${C['widget.shadow']}">
          <div style="padding:3px 8px;background:${C['editorSuggestWidget.selectedBackground']}"><b style="color:${C['editorSuggestWidget.highlightForeground']}">ca</b>che.get <span style="float:right;opacity:.7">(method)</span></div>
          <div style="padding:3px 8px"><b style="color:${C['editorSuggestWidget.highlightForeground']}">ca</b>che.set</div>
          <div style="padding:3px 8px"><b style="color:${C['editorSuggestWidget.highlightForeground']}">ca</b>tch</div></div>
        <div style="position:absolute;right:24px;top:180px;width:330px;background:${C['editorHoverWidget.background']};border:1px solid ${C['editorHoverWidget.border']};color:${C['editorHoverWidget.foreground']};padding:6px 8px;font-size:12px">
          <span style="color:${C['editorError.foreground']}">●</span> Type 'null' is not assignable… <br><span style="color:${C['descriptionForeground']}">ts(2322)</span></div>
      </div>
      <div style="height:170px;border-top:${`1px solid ${C['panel.border']}`};background:${C['panel.background']}">
        <div style="display:flex;gap:18px;padding:5px 14px;font-size:11px"><span style="color:${C['panelTitle.activeForeground']};border-bottom:1px solid ${C['panelTitle.activeBorder']}">TERMINAL</span><span style="color:${C['panelTitle.inactiveForeground']}">PROBLEMS</span><span style="color:${C['panelTitle.inactiveForeground']}">OUTPUT</span></div>${term}</div>
    </div>
  </div>
  <div style="height:22px;background:${C['statusBar.background']};color:${C['statusBar.foreground']};border-top:${line('statusBar.border')};display:flex;align-items:center;font-size:12px">
    <span style="background:${C['statusBarItem.remoteBackground']};color:${C['statusBarItem.remoteForeground']};padding:0 10px;height:22px;line-height:22px">⌁ Remote</span>
    <span style="padding:0 10px">⑂ main*</span><span style="padding:0 6px;color:${C['editorError.foreground']}">⊗ 1</span><span style="padding:0 6px;color:${C['editorWarning.foreground']}">⚠ 2</span><span style="margin-left:auto;padding:0 10px">Ln 21, Col 8 &nbsp; UTF-8 &nbsp; TypeScript</span></div>
</div>`;

  const lower = `<div style="display:flex;gap:16px;padding:12px 16px">
  <div style="width:560px;background:${C['editor.background']}">${codeBlock(py, C, { current: 8, maxLines: 22, fontSize: 12 })}</div>
  <div style="width:380px">
    ${note('Build succeeded', palette.status.success)}${note('Deprecated API in use', palette.status.warning)}${note('Failed to load extension', palette.status.error)}${note('New update available', palette.status.info)}
    <div style="margin-top:8px;font-size:12px"><div style="padding:3px 8px;background:${C['list.hoverBackground']}">hover row</div><div style="padding:3px 8px;background:${C['list.inactiveSelectionBackground']}">inactive selection</div><div style="padding:3px 8px;background:${C['list.activeSelectionBackground']}">active selection</div></div>
    <div style="margin-top:8px;font-size:12px"><span style="background:${C['editor.wordHighlightBackground']};padding:0 4px">word highlight</span> <span style="background:${C['editor.findMatchBackground']};padding:0 4px;outline:1px solid ${C['editor.findMatchBorder']}">current find</span> <span style="background:${C['editorBracketMatch.background']};outline:1px solid ${C['editorBracketMatch.border']};padding:0 4px">( )</span></div>
  </div>
  <div style="width:360px">${codeBlock(diff, C, { fontSize: 12 })}
    <div style="margin-top:6px;font-size:12px"><span style="background:${C['diffEditor.insertedTextBackground']}">+ added text</span> <span style="background:${C['diffEditor.removedTextBackground']}">− removed text</span></div></div>
</div>`;

  return pageShell(C, window + `<div style="background:${C['sideBar.background']};padding-bottom:8px;border-top:1px solid ${C['panel.border']};color:${C['sideBar.foreground']}">${swatches(palette)}</div>` + lower, 1440, `${slug} ui`);
}

function codePage(theme, tokenized, cols, title) {
  const C = theme.colors;
  const colHtml = cols.map((col) => `<div style="width:${Math.floor(1440 / cols.length) - 16}px;margin:0 8px">${col.map((f) => {
    const s = tokenized.find((t) => t.file === f);
    return `<div style="margin:8px 0 10px"><div style="font-size:11px;padding:3px 8px;background:${C['editorGroupHeader.tabsBackground']};color:${C['tab.activeForeground']};border-bottom:1px solid ${C['editorGroup.border']}">${f}</div>${codeBlock(s, C, { fontSize: 12 })}</div>`;
  }).join('')}</div>`).join('');
  return pageShell(C, `<div style="display:flex;padding:4px 0">${colHtml}</div>`, 1440, title);
}

function shot(htmlPath, pngPath, h) {
  if (noPng) return;
  if (!CHROME) { console.warn('  (Chrome not found; skipping PNG)'); return; }
  for (let attempt = 1; attempt <= 3; attempt++) {
    const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1440,${h}`, `--screenshot=${pngPath}`, `file://${htmlPath}`], { encoding: 'utf8', timeout: 60000 });
    if (r.status === 0 && existsSync(pngPath)) return;
    if (attempt === 3) console.warn(`  screenshot failed after 3 attempts: ${r.stderr?.slice(0, 200)}`);
  }
}

const heightOf = (tokenized, files) => files.reduce((h, f) => h + tokenized.find((t) => t.file === f).lines.length * LH + 40, 24);

for (const slug of slugs) {
  const { palette, overrides } = loadPalette(slug);
  const errors = validatePalette(palette, slug);
  if (errors.length) { console.error(`✗ ${slug}: invalid palette\n  ${errors.join('\n  ')}`); process.exitCode = 1; continue; }
  const theme = buildTheme(palette, overrides);
  const tokenized = await tokenizeSamples(theme);

  const pages = [
    ['ui', uiPage(slug, theme, palette, tokenized), 1700],
  ];
  const c1 = [['sample.go'], ['sample.rs'], ['sample.py', 'sample.json']];
  const c2 = [['sample.css', 'sample.html', 'sample.sh'], ['sample.yaml', 'sample.md'], ['sample.diff']];
  pages.push(['code1', codePage(theme, tokenized, c1, `${slug} code1`), Math.max(...c1.map((c) => heightOf(tokenized, c)))]);
  pages.push(['code2', codePage(theme, tokenized, c2, `${slug} code2`), Math.max(...c2.map((c) => heightOf(tokenized, c)))]);

  for (const [name, html, h] of pages) {
    const htmlPath = join(OUT, `${slug}-${name}.html`);
    writeFileSync(htmlPath, html);
    shot(htmlPath, join(OUT, `${slug}-${name}.png`), h);
  }
  console.log(`✓ ${slug} → previews/${slug}-{ui,code1,code2}.png`);
}
