#!/usr/bin/env node
// Palette authoring helper.
//   node scripts/color-tool.mjs contrast <fg> <bg>        WCAG ratio (alpha ok on fg)
//   node scripts/color-tool.mjs info <hex>...             OKLCH, luminance
//   node scripts/color-tool.mjs oklch <L> <C> <H>         (three separate args, e.g. oklch 0.55 0.15 260) make a hex (L 0-1, C 0-0.4, H 0-360), gamut-clipped
//   node scripts/color-tool.mjs ramp <H> <C> <L1,L2,...>  same hue/chroma at several lightness values
//   node scripts/color-tool.mjs distance <hex> <hex>      OKLab distance (+ under protan/deutan)
import { contrast, toOklab, oklchChroma, oklchHue, relLuminance, fromOklch, oklabDistance, simulateCvd } from './lib/color.mjs';

const [cmd, ...a] = process.argv.slice(2);
if (cmd === 'oklch' && (a.length !== 3 || a.some((v) => Number.isNaN(+v)))) { console.error('oklch needs three numeric args: oklch <L> <C> <H> (not one quoted string)'); process.exit(1); }
const f = (n, d = 3) => Number(n).toFixed(d);
switch (cmd) {
  case 'contrast': console.log(`${f(contrast(a[0], a[1]), 2)}:1`); break;
  case 'info':
    for (const h of a) console.log(`${h}  L=${f(toOklab(h).L)} C=${f(oklchChroma(h))} H=${f(oklchHue(h), 0)}  relLum=${f(relLuminance(h))}`);
    break;
  case 'oklch': console.log(fromOklch(+a[0], +a[1], +a[2])); break;
  case 'ramp': for (const L of a[2].split(',')) console.log(`L=${L} → ${fromOklch(+L, +a[1], +a[0])}`); break;
  case 'distance':
    console.log(`OKLab ${f(oklabDistance(a[0], a[1]))} | protan ${f(oklabDistance(simulateCvd(a[0], 'protan'), simulateCvd(a[1], 'protan')))} | deutan ${f(oklabDistance(simulateCvd(a[0], 'deutan'), simulateCvd(a[1], 'deutan')))}`);
    break;
  default: console.error('usage: contrast|info|oklch|ramp|distance (see header)'); process.exit(1);
}
