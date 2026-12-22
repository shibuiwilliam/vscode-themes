// Quality checks (CLAUDE.md §5). Pure functions over a built theme + its palette.
import { parseHex, composite, contrast, relLuminance, oklabDistance, oklchChroma, simulateCvd, CVD_KINDS } from './color.mjs';

export const THRESHOLDS = {
  // Hard
  minBgLuminance: 0.7,
  minSurfaceLuminance: 0.55,
  fgBg: 7,
  syntax: 4.5,
  comment: 4.0,
  uiText: 4.5,
  uiMuted: 3,
  selectionText: 4.5,
  nonText: 3,
  ansi: 4.5,
  ansiWhite: 3,
  // Soft
  fgMaxStandard: 15,
  fgMinHighContrast: 12,
  syntaxHighContrast: 7,
  coreDistance: 0.05,
  cvdDistance: 0.035,
  adjacentDistance: 0.035,
  adjacentCvdDistance: 0.025,
  statusCvdDistance: 0.04,
  chroma: { muted: 0.14, standard: 0.18, vivid: 0.22 },
  selectionDistance: 0.04,
  lineHighlightDistance: 0.008,
  hoverDistance: 0.012,
};

/** Run all checks. Returns [{level, id, ok, msg}]. */
export function runChecks(theme, palette, { renderedTokens = null } = {}) {
  const out = [];
  const T = THRESHOLDS;
  const C = theme.colors;
  const hard = (id, ok, msg) => out.push({ level: 'hard', id, ok, msg });
  const soft = (id, ok, msg) => out.push({ level: 'soft', id, ok, msg });
  const fmt = (n) => n.toFixed(2);

  const bg = (key, over = null) => {
    const v = C[key];
    if (!v) return null;
    const c = parseHex(v);
    return over ? composite(c, over) : { ...c, a: 1 };
  };
  const editorBg = bg('editor.background');
  const sideBg = bg('sideBar.background');

  // ---- structural validity
  const badColors = Object.entries(C).filter(([, v]) => {
    try { parseHex(v); return false; } catch { return true; }
  });
  hard('colors-valid', badColors.length === 0, badColors.length ? `invalid color values: ${badColors.map(([k]) => k).join(', ')}` : 'all color values parse');

  // ---- brightness ("明るい")
  const lum = (k) => relLuminance(bg(k, editorBg));
  const bands = palette.bands ?? {};
  const surfaces = [['sideBar.background'], ['panel.background'], ['editorGroupHeader.tabsBackground'], ['statusBar.background', 'statusBar'], ['activityBar.background', 'activityBar'], ['titleBar.activeBackground', 'titleBar']]
    .filter(([, band]) => !bands[band]).map(([k]) => k);
  const edL = relLuminance(editorBg);
  hard('bright-editor', edL >= T.minBgLuminance, `editor.background luminance ${fmt(edL)} (>= ${T.minBgLuminance})`);
  for (const k of surfaces) {
    const l = lum(k);
    hard(`bright-${k}`, l >= T.minSurfaceLuminance, `${k} luminance ${fmt(l)} (>= ${T.minSurfaceLuminance})`);
  }

  for (const [name, band] of Object.entries(bands)) {
    const r = contrast(band.fg, band.bg);
    hard(`band-${name}`, r >= T.uiText, `${name} band text ${band.fg} on ${band.bg} ${fmt(r)}:1 (>= ${T.uiText})`);
    const ch = oklchChroma(band.bg);
    soft(`band-vivid-${name}`, ch >= 0.09, `${name} band should be saturated (OKLCH chroma ${ch.toFixed(3)}, >= 0.09)`);
  }
  if (palette.tags.style === 'pop') {
    soft('pop-bright', edL >= 0.85, `pop series: editor.background luminance ${fmt(edL)} should be >= 0.85 (bright surfaces)`);
    soft('pop-has-bands', Object.keys(bands).length >= 2, 'pop series should define at least 2 chrome bands (flashy chrome)');
  }
  if (palette.tags.tone === 'dim') {
    soft('tone-dim-range', edL >= 0.72 && edL <= 0.82, `dim tone: editor.background luminance ${fmt(edL)} should be 0.72-0.82 (slightly darker than the bright series, still a light theme)`);
  }

  // ---- body text
  const fg = bg('editor.foreground', editorBg);
  const fgRatio = contrast(fg, editorBg);
  hard('fg-bg', fgRatio >= T.fgBg, `editor.foreground on background ${fmt(fgRatio)}:1 (>= ${T.fgBg})`);
  const high = palette.tags.contrast === 'high';
  if (high) soft('fg-high', fgRatio >= T.fgMinHighContrast, `high-contrast theme: body text ${fmt(fgRatio)}:1 (target >= ${T.fgMinHighContrast})`);
  else soft('fg-not-glaring', fgRatio <= T.fgMaxStandard, `body text ${fmt(fgRatio)}:1 (target <= ${T.fgMaxStandard} to avoid glare)`);

  // ---- syntax tokens
  const commentColor = palette.neutral.comment.toLowerCase();
  const seen = new Map(); // color -> label
  for (const rule of theme.tokenColors) {
    const f = rule.settings?.foreground;
    if (!f) continue;
    const scopes = [].concat(rule.scope ?? []);
    const isComment = scopes.some((s) => s === 'comment' || s.startsWith('comment') || s.startsWith('punctuation.definition.comment'));
    if (!seen.has(f.toLowerCase() + isComment)) seen.set(f.toLowerCase() + isComment, { f, name: rule.name, isComment });
  }
  for (const { f, name, isComment } of seen.values()) {
    const r = contrast(f, editorBg);
    if (isComment) hard(`syntax-comment-${name}`, r >= T.comment, `${name} (${f}) ${fmt(r)}:1 (>= ${T.comment})`);
    else hard(`syntax-${name}`, r >= T.syntax, `${name} (${f}) ${fmt(r)}:1 (>= ${T.syntax})`);
    if (high && !isComment) soft(`syntax-hc-${name}`, r >= T.syntaxHighContrast, `${name} ${fmt(r)}:1 (high-contrast target >= ${T.syntaxHighContrast})`);
  }
  const commentRatio = contrast(commentColor, editorBg);
  hard('comment-subdued', commentRatio < fgRatio, `comment (${fmt(commentRatio)}:1) must be weaker than body text (${fmt(fgRatio)}:1)`);

  // Rendered tokens from real grammars (all samples).
  if (renderedTokens) {
    const failures = new Map();
    for (const sample of renderedTokens) {
      for (const line of sample.lines) {
        for (const tok of line) {
          if (!tok.content.trim()) continue;
          const isComment = tok.color.toLowerCase() === commentColor;
          const min = isComment ? T.comment : T.syntax;
          const r = contrast(tok.color, editorBg);
          if (r < min) failures.set(tok.color, `${tok.color} ${fmt(r)}:1 in ${sample.file} ("${tok.content.trim().slice(0, 20)}")`);
        }
      }
    }
    hard('rendered-tokens', failures.size === 0, failures.size ? `rendered tokens below threshold: ${[...failures.values()].join('; ')}` : 'every rendered token in samples/ meets contrast');
  }

  // ---- UI text pairs [fgKey, bgKey, min, label]
  const pairs = [
    ['sideBar.foreground', 'sideBar.background', T.uiText],
    ['sideBarTitle.foreground', 'sideBar.background', T.uiText],
    ['sideBarSectionHeader.foreground', 'sideBarSectionHeader.background', T.uiText],
    ['activityBar.foreground', 'activityBar.background', T.uiText],
    ['activityBar.inactiveForeground', 'activityBar.background', T.uiMuted],
    ['tab.activeForeground', 'tab.activeBackground', T.uiText],
    ['tab.inactiveForeground', 'tab.inactiveBackground', T.uiText],
    ['tab.unfocusedInactiveForeground', 'tab.unfocusedInactiveBackground', T.uiMuted],
    ['statusBar.foreground', 'statusBar.background', T.uiText],
    ['statusBarItem.remoteForeground', 'statusBarItem.remoteBackground', T.uiText],
    ['titleBar.activeForeground', 'titleBar.activeBackground', T.uiText],
    ['titleBar.inactiveForeground', 'titleBar.inactiveBackground', T.uiMuted],
    ['panelTitle.activeForeground', 'panel.background', T.uiText],
    ['panelTitle.inactiveForeground', 'panel.background', T.uiText],
    ['menu.foreground', 'menu.background', T.uiText],
    ['input.foreground', 'input.background', T.uiText],
    ['input.placeholderForeground', 'input.background', T.uiMuted],
    ['button.foreground', 'button.background', T.uiText],
    ['button.secondaryForeground', 'button.secondaryBackground', T.uiText],
    ['badge.foreground', 'badge.background', T.uiText],
    ['activityBarBadge.foreground', 'activityBarBadge.background', T.uiText],
    ['editorSuggestWidget.foreground', 'editorSuggestWidget.background', T.uiText],
    ['editorHoverWidget.foreground', 'editorHoverWidget.background', T.uiText],
    ['notifications.foreground', 'notifications.background', T.uiText],
    ['quickInput.foreground', 'quickInput.background', T.uiText],
    ['breadcrumb.foreground', 'breadcrumb.background', T.uiText],
    ['editorLineNumber.foreground', 'editor.background', T.uiMuted],
    ['editorLineNumber.activeForeground', 'editor.background', T.uiText],
    ['editorInlayHint.foreground', 'editorInlayHint.background', T.uiText],
    ['descriptionForeground', 'sideBar.background', T.uiText],
    ['textLink.foreground', 'editor.background', T.uiText],
    ['list.highlightForeground', 'sideBar.background', T.uiText],
    ['gitDecoration.modifiedResourceForeground', 'sideBar.background', T.uiText],
    ['gitDecoration.addedResourceForeground', 'sideBar.background', T.uiText],
    ['gitDecoration.deletedResourceForeground', 'sideBar.background', T.uiText],
    ['gitDecoration.conflictingResourceForeground', 'sideBar.background', T.uiText],
    ['gitDecoration.ignoredResourceForeground', 'sideBar.background', T.uiMuted],
    ['list.errorForeground', 'sideBar.background', T.uiText],
    ['list.warningForeground', 'sideBar.background', T.uiText],
  ];
  for (const [fk, bk, min] of pairs) {
    if (!C[fk] || !C[bk]) { hard(`ui-${fk}`, false, `missing key ${!C[fk] ? fk : bk}`); continue; }
    const b = composite(parseHex(C[bk]), editorBg);
    const r = contrast(composite(parseHex(C[fk]), b), b);
    hard(`ui-${fk}`, r >= min, `${fk} on ${bk} ${fmt(r)}:1 (>= ${min})`);
  }

  // list selection text over sidebar
  for (const bk of ['list.activeSelectionBackground', 'list.inactiveSelectionBackground', 'list.hoverBackground']) {
    const fgk = bk.replace('Background', 'Foreground');
    const b = composite(parseHex(C[bk]), sideBg);
    const r = contrast(C[fgk] ?? C['sideBar.foreground'], b);
    hard(`ui-${bk}`, r >= T.uiText, `text on ${bk} ${fmt(r)}:1 (>= ${T.uiText})`);
  }

  // ---- selection / find legibility
  const selBg = composite(parseHex(C['editor.selectionBackground']), editorBg);
  const selR = contrast(C['editor.foreground'], selBg);
  hard('selection-text', selR >= T.selectionText, `editor text on selection ${fmt(selR)}:1 (>= ${T.selectionText})`);
  const findBg = composite(parseHex(C['editor.findMatchBackground']), editorBg);
  const findR = contrast(C['editor.foreground'], findBg);
  hard('find-text', findR >= T.selectionText, `editor text on current find match ${fmt(findR)}:1 (>= ${T.selectionText})`);
  const lhBg = composite(parseHex(C['editor.lineHighlightBackground']), editorBg);
  for (const [name, hex] of Object.entries(palette.syntax)) {
    if (['punctuation', 'invalid'].includes(name)) continue;
    const r = contrast(hex, lhBg);
    if (r < T.syntax) hard(`linehl-${name}`, false, `syntax.${name} on current-line highlight ${fmt(r)}:1 (>= ${T.syntax})`);
  }
  const cmtOnLine = contrast(palette.neutral.comment, lhBg);
  hard('linehl-comment', cmtOnLine >= T.comment, `comment on current-line highlight ${fmt(cmtOnLine)}:1 (>= ${T.comment})`);
  const synOnSel = [...Object.entries(palette.syntax).filter(([k]) => !['punctuation', 'invalid'].includes(k)), ['comment', palette.neutral.comment]].map(([k, h]) => [k, contrast(h, selBg)]).filter(([, r]) => r < 4);
  soft('syntax-on-selection', synOnSel.length === 0, synOnSel.length ? `syntax colors hard to read on selection (< 4:1): ${synOnSel.map(([k, r]) => `${k} ${fmt(r)}`).join(', ')}` : 'syntax colors stay legible on selection (>= 4:1)');
  hard('linehl-text', contrast(C['editor.foreground'], lhBg) >= T.fgBg - 1, `body text on current line ${fmt(contrast(C['editor.foreground'], lhBg))}:1`);

  // ---- non-text UI
  for (const k of ['focusBorder', 'editorError.foreground', 'editorWarning.foreground', 'editorInfo.foreground']) {
    const r = contrast(C[k], editorBg);
    hard(`nontext-${k}`, r >= T.nonText, `${k} ${fmt(r)}:1 (>= ${T.nonText})`);
  }

  // ---- terminal
  const termBg = bg('terminal.background', editorBg);
  for (const k of Object.keys(C).filter((k) => /^terminal\.ansi/.test(k))) {
    const white = /White$/.test(k);
    const min = white ? T.ansiWhite : T.ansi;
    const r = contrast(C[k], termBg);
    hard(`ansi-${k}`, r >= min, `${k} ${fmt(r)}:1 (>= ${min})`);
  }

  // ---- Soft: distinguishability
  const core = ['keyword', 'string', 'number', 'function', 'type', 'variable', 'constant'].map((k) => [k, palette.syntax[k]]);
  core.push(['comment', palette.neutral.comment]);
  const close = [];
  const cvdClose = [];
  for (let i = 0; i < core.length; i++) {
    for (let j = i + 1; j < core.length; j++) {
      const [a, ha] = core[i], [b, hb] = core[j];
      const d = oklabDistance(ha, hb);
      if (d < T.coreDistance) close.push(`${a}/${b} ${d.toFixed(3)}`);
      for (const kind of CVD_KINDS) {
        const dc = oklabDistance(simulateCvd(ha, kind), simulateCvd(hb, kind));
        if (dc < T.cvdDistance) cvdClose.push(`${a}/${b}@${kind} ${dc.toFixed(3)}`);
      }
    }
  }
  soft('core-distinct', close.length === 0, close.length ? `core roles too similar (OKLab < ${T.coreDistance}): ${close.join(', ')}` : `core syntax roles are distinct (>= ${T.coreDistance})`);
  soft('core-cvd', cvdClose.length === 0, cvdClose.length ? `indistinguishable under color-vision simulation (< ${T.cvdDistance}): ${[...new Set(cvdClose)].join(', ')}` : `core roles stay distinct under protan/deutan (>= ${T.cvdDistance})`);

  // Roles that commonly sit next to each other in real code (structure vs annotation, keys vs keywords, tags vs types).
  const ADJACENT = [['comment', 'punctuation'], ['comment', 'operator'], ['tag', 'type'], ['tag', 'keyword'], ['property', 'keyword'], ['property', 'decorator'], ['property', 'variable'], ['attribute', 'string'], ['attribute', 'number'], ['attribute', 'tag'], ['decorator', 'keyword'], ['function', 'regex'], ['constant', 'decorator'], ['type', 'tag'], ['string', 'escape'], ['property', 'string'], ['property', 'function'], ['tag', 'attribute']];
  const roleColor = (r) => (r === 'comment' ? palette.neutral.comment : palette.syntax[r]);
  const adjDist = (a, b) => Math.min(oklabDistance(roleColor(a), roleColor(b)) * 1, ...CVD_KINDS.map((k) => oklabDistance(simulateCvd(roleColor(a), k), simulateCvd(roleColor(b), k)) * (T.adjacentDistance / T.adjacentCvdDistance)));
  const adjClose = ADJACENT.map(([a, b]) => [a, b, adjDist(a, b)]).filter(([, , d]) => d < T.adjacentDistance);
  soft('adjacent-distinct', adjClose.length === 0, adjClose.length ? `commonly adjacent roles too similar (OKLab < ${T.adjacentDistance}, or < ${T.adjacentCvdDistance} under protan/deutan; value shown is the normalized minimum): ${adjClose.map(([a, b, d]) => `${a}/${b} ${d.toFixed(3)}`).join(', ')}` : `commonly adjacent role pairs are distinct (>= ${T.adjacentDistance})`);

  const st = palette.status;
  const sets = [
    ['status error/warning/info', [['error', st.error], ['warning', st.warning], ['info', st.info]]],
    ['status error/success', [['error', st.error], ['success', st.success]]],
    ['ANSI red/green/yellow', [['red', palette.terminal.red], ['green', palette.terminal.green], ['yellow', palette.terminal.yellow]]],
    ['diff added/removed/modified', [['added', palette.diff.added], ['removed', palette.diff.removed], ['modified', palette.diff.modified]]],
  ];
  for (const [label, items] of sets) {
    const bad = [];
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      for (const kind of CVD_KINDS) {
        const dc = oklabDistance(simulateCvd(items[i][1], kind), simulateCvd(items[j][1], kind));
        if (dc < T.statusCvdDistance) bad.push(`${items[i][0]}/${items[j][0]}@${kind} ${dc.toFixed(3)}`);
      }
    }
    soft(`cvd-${label}`, bad.length === 0, bad.length ? `${label} confusable under CVD (< ${T.statusCvdDistance}): ${bad.join(', ')}` : `${label} distinguishable under CVD`);
  }

  // surfaces distinguishable
  const dist = (k, over = editorBg) => oklabDistance(composite(parseHex(C[k]), over), editorBg);
  soft('selection-visible', dist('editor.selectionBackground') >= T.selectionDistance, `selection vs background ΔOK ${dist('editor.selectionBackground').toFixed(3)} (>= ${T.selectionDistance})`);
  soft('find-visible', dist('editor.findMatchBackground') >= T.selectionDistance, `find match vs background ΔOK ${dist('editor.findMatchBackground').toFixed(3)} (>= ${T.selectionDistance})`);
  soft('linehl-visible', dist('editor.lineHighlightBackground') >= T.lineHighlightDistance, `current line vs background ΔOK ${dist('editor.lineHighlightBackground').toFixed(3)} (>= ${T.lineHighlightDistance})`);
  const sideDist = oklabDistance(sideBg, editorBg);
  soft('sidebar-distinct', palette.tags.chrome === 'bordered' || sideDist >= 0.03, `sidebar vs editor ΔOK ${sideDist.toFixed(3)} (flat chrome needs >= 0.03 to separate surfaces)`);

  // list states over the sidebar: hover < inactive selection < active selection must be visibly stepped
  const listC = (k) => composite(parseHex(C[k]), sideBg);
  const hv = listC('list.hoverBackground'), ia = listC('list.inactiveSelectionBackground'), ac = listC('list.activeSelectionBackground');
  const stepHI = oklabDistance(hv, ia), stepIA = oklabDistance(ia, ac);
  soft('list-states', stepHI >= 0.012 && stepIA >= 0.015, `list hover→inactive ΔOK ${stepHI.toFixed(3)} (>= 0.012), inactive→active ΔOK ${stepIA.toFixed(3)} (>= 0.015)`);

  // ANSI: each bright variant must differ visibly from its normal color (the preview's "bred bgre" row)
  const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
  const ansiSame = ansiNames.map((n) => [n, oklabDistance(palette.terminal[n], palette.terminal['bright' + n[0].toUpperCase() + n.slice(1)])]).filter(([, d]) => d < 0.03);
  soft('ansi-bright-distinct', ansiSame.length === 0, ansiSame.length ? `ANSI bright variants too close to normal (OKLab < 0.03): ${ansiSame.map(([n, d]) => `${n} ${d.toFixed(3)}`).join(', ')}` : 'ANSI bright variants are distinct from normal colors');

  // chroma
  const maxC = T.chroma[palette.tags.saturation];
  const over = Object.entries(palette.syntax).filter(([k, h]) => !['invalid'].includes(k) && oklchChroma(h) > maxC).map(([k, h]) => `${k} ${oklchChroma(h).toFixed(3)}`);
  soft('chroma', over.length === 0, over.length ? `saturation too high for "${palette.tags.saturation}" (max ${maxC}): ${over.join(', ')}` : `syntax chroma within "${palette.tags.saturation}" limit (${maxC})`);

  // colorfulness: not everything is the same hue family — at least 4 syntax hues spread
  return out;
}

export function summarize(results) {
  const hardFail = results.filter((r) => r.level === 'hard' && !r.ok);
  const softFail = results.filter((r) => r.level === 'soft' && !r.ok);
  return { hardFail, softFail, hardTotal: results.filter((r) => r.level === 'hard').length, softTotal: results.filter((r) => r.level === 'soft').length };
}
