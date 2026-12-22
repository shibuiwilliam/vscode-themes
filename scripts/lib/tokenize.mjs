// Tokenize samples/ with a theme via shiki (TextMate grammars) so checks and previews
// reflect what VS Code actually renders for TextMate scopes.
import { readFileSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createHighlighter } from 'shiki';
import { ROOT } from './theme.mjs';

export const LANG_BY_EXT = {
  '.ts': 'typescript', '.tsx': 'tsx', '.py': 'python', '.go': 'go', '.rs': 'rust', '.json': 'json',
  '.yaml': 'yaml', '.md': 'markdown', '.html': 'html', '.css': 'css', '.diff': 'diff', '.sh': 'bash',
};

export function loadSamples() {
  const dir = join(ROOT, 'samples');
  return readdirSync(dir)
    .filter((f) => LANG_BY_EXT[extname(f)])
    .sort()
    .map((f) => ({ file: f, lang: LANG_BY_EXT[extname(f)], code: readFileSync(join(dir, f), 'utf8').replace(/\n$/, '') }));
}

let highlighterCache = null;
export async function getHighlighter(themes) {
  const langs = [...new Set(Object.values(LANG_BY_EXT))];
  // Highlighter is cheap to recreate per theme set; keep one per call-site.
  highlighterCache = await createHighlighter({ themes, langs });
  return highlighterCache;
}

/** Returns [{file, lang, lines:[[{content,color,fontStyle}]]}] for one theme object. */
export async function tokenizeSamples(theme, samples = loadSamples()) {
  const clone = structuredClone(theme); // shiki normalizes theme objects in place
  const t = { ...clone, name: 'hiyori-active', settings: clone.tokenColors };
  const hl = await getHighlighter([t]);
  const fg = theme.colors['editor.foreground'];
  const out = samples.map((s) => {
    const { tokens } = hl.codeToTokens(s.code, { lang: s.lang, theme: 'hiyori-active' });
    return {
      file: s.file,
      lang: s.lang,
      lines: tokens.map((line) => line.map((tok) => ({ content: tok.content, color: (tok.color ?? fg).slice(0, 7), fontStyle: tok.fontStyle ?? 0 }))),
    };
  });
  hl.dispose();
  return out;
}
