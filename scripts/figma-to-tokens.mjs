// Converts the Figma variables export (figma/variables.json) into DTCG token files in tokens/.
// Re-export from Figma with the snippet in figma/README.md, then run `npm run tokens`.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = JSON.parse(readFileSync(new URL('../figma/variables.json', import.meta.url)));
const out = new URL('../tokens/', import.meta.url);
mkdirSync(out, { recursive: true });

const TYPE = { C: 'color', F: 'number', S: 'string' };
const ref = (v) => (typeof v === 'string' && v.startsWith('{') ? v.replace(/\//g, '.') : v);

function set(tree, path, leaf) {
  const parts = path.split('/');
  let node = tree;
  for (const p of parts.slice(0, -1)) node = node[p] ??= {};
  node[parts.at(-1)] = leaf;
}
function dimType(name) {
  if (/^(spacing|radius|size|border-width)\//.test(name)) return 'dimension';
  if (/^motion\/duration\//.test(name)) return 'duration';
  if (/^motion\/easing\//.test(name)) return 'cubicBezier';
  return null;
}
function collection(name, modeIndex = 0) {
  const tree = {};
  for (const [path, [t, ...vals]] of Object.entries(src.out[name].vars)) {
    let v = ref(vals[modeIndex]);
    let type = TYPE[t];
    const dt = dimType(path);
    if (dt === 'dimension') { type = 'dimension'; v = `${v}px`; }
    if (dt === 'duration') { type = 'duration'; v = `${v}ms`; }
    if (dt === 'cubicBezier') { type = 'cubicBezier'; v = v === 'linear' ? [0, 0, 1, 1] : v.match(/[\d.]+/g).map(Number); }
    if (/^font\/(size|line-height)\//.test(path)) { type = 'dimension'; v = `${v}px`; }
    if (/^font\/family\//.test(path)) type = 'fontFamily';
    set(tree, path, { $value: v, $type: type });
  }
  return tree;
}
const write = (file, data) => writeFileSync(new URL(file, out), JSON.stringify(data, null, 2) + '\n');

write('primitives.json', collection('Primitives'));
write('dimension.json', collection('Dimension'));
write('typography.json', collection('Typography'));
write('color.light.json', collection('Color', 0));
write('color.dark.json', collection('Color', 1));

// Text styles -> composite typography tokens
const weight = { Regular: 400, Italic: 400, SemiBold: 600, Bold: 700 };
const text = {};
for (const [name, family, style, size, lh, ls] of src.ts) {
  set(text, 'text-style/' + name.toLowerCase().replace(/ /g, '-'), {
    $type: 'typography',
    $value: {
      fontFamily: family, fontWeight: weight[style] ?? 400, fontSize: `${size}px`,
      lineHeight: typeof lh === 'number' ? `${lh}px` : lh, letterSpacing: `${ls}px`,
      ...(style.includes('Italic') ? { fontStyle: 'italic' } : {}),
    },
  });
}
write('text-styles.json', text);

// Effect styles -> shadow tokens
const fx = {};
for (const [name, layers] of src.es) {
  set(fx, name.toLowerCase(), {
    $type: 'shadow',
    $value: layers.map(([x, y, blur, spread, color]) => ({ offsetX: `${x}px`, offsetY: `${y}px`, blur: `${blur}px`, spread: `${spread}px`, color })),
  });
}
write('elevation.json', fx);
console.log('tokens/ written');
