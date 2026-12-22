// Dependency-free color utilities: parsing, alpha compositing, WCAG contrast,
// OKLab distance, and color-vision-deficiency simulation.

export function parseHex(hex) {
  if (typeof hex !== 'string') throw new Error(`not a color: ${hex}`);
  let h = hex.trim().replace(/^#/, '');
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(h)) throw new Error(`invalid hex color: ${hex}`);
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
    a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
  };
}

export function toHex({ r, g, b, a = 1 }) {
  const c = (v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0');
  const base = `#${c(r)}${c(g)}${c(b)}`;
  return a >= 1 ? base : base + c(a * 255);
}

/** Returns `hex` with alpha set to `alpha` (0..1), as #RRGGBBAA. */
export function withAlpha(hex, alpha) {
  const { r, g, b } = parseHex(hex);
  return toHex({ r, g, b, a: alpha });
}

/** Composite `fg` (may have alpha) over opaque `bg`. Returns opaque rgb object. */
export function composite(fg, bg) {
  const f = typeof fg === 'string' ? parseHex(fg) : fg;
  const b = typeof bg === 'string' ? parseHex(bg) : bg;
  const a = f.a ?? 1;
  return {
    r: f.r * a + b.r * (1 - a),
    g: f.g * a + b.g * (1 - a),
    b: f.b * a + b.b * (1 - a),
    a: 1,
  };
}

/** Mix two colors: t=0 -> a, t=1 -> b. Opaque output. */
export function mix(a, b, t) {
  const x = parseHex(a);
  const y = parseHex(b);
  return toHex({
    r: x.r + (y.r - x.r) * t,
    g: x.g + (y.g - x.g) * t,
    b: x.b + (y.b - x.b) * t,
  });
}

const lin = (v) => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const delin = (v) => {
  const s = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;
  return s * 255;
};

export function relLuminance(c) {
  const { r, g, b } = typeof c === 'string' ? parseHex(c) : c;
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG contrast. `fg` may carry alpha and is composited over `bg` first. */
export function contrast(fg, bg) {
  const b = typeof bg === 'string' ? parseHex(bg) : bg;
  const f = composite(fg, b);
  const l1 = relLuminance(f);
  const l2 = relLuminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function toOklab(c) {
  const { r, g, b } = typeof c === 'string' ? parseHex(c) : c;
  const R = lin(r), G = lin(g), B = lin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

export function oklabDistance(c1, c2) {
  const a = toOklab(c1), b = toOklab(c2);
  return Math.hypot(a.L - b.L, a.a - b.a, a.b - b.b);
}

export function oklchChroma(c) {
  const { a, b } = toOklab(c);
  return Math.hypot(a, b);
}

export function oklchHue(c) {
  const { a, b } = toOklab(c);
  return ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
}

// Machado et al. (2009) severity 1.0 matrices, applied in linear RGB.
const CVD = {
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

export function simulateCvd(hex, kind) {
  const { r, g, b } = typeof hex === 'string' ? parseHex(hex) : hex;
  const m = CVD[kind];
  const v = [lin(r), lin(g), lin(b)];
  const out = m.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
  return { r: delin(Math.min(1, Math.max(0, out[0]))), g: delin(Math.min(1, Math.max(0, out[1]))), b: delin(Math.min(1, Math.max(0, out[2]))), a: 1 };
}

export const CVD_KINDS = ['protan', 'deutan'];

/** OKLCH (L 0..1, C ~0..0.4, H degrees) -> hex, clipped to sRGB gamut by reducing chroma. */
export function fromOklch(L, C, H) {
  const conv = (c) => {
    const a = c * Math.cos((H * Math.PI) / 180), b = c * Math.sin((H * Math.PI) / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  };
  let c = C;
  let rgb = conv(c);
  while (rgb.some((v) => v < -0.0001 || v > 1.0001) && c > 0) { c -= 0.002; rgb = conv(Math.max(c, 0)); }
  return toHex({ r: delin(Math.min(1, Math.max(0, rgb[0]))), g: delin(Math.min(1, Math.max(0, rgb[1]))), b: delin(Math.min(1, Math.max(0, rgb[2]))) });
}
