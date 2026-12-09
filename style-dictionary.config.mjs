// Builds CSS variables (--eff-*), JS and JSON from tokens/ for Light and Dark themes.
import StyleDictionary from 'style-dictionary';

const base = ['tokens/primitives.json', 'tokens/dimension.json', 'tokens/typography.json', 'tokens/text-styles.json', 'tokens/elevation.json'];
const isSemantic = (t) => t.filePath.includes('color.');

for (const theme of ['light', 'dark']) {
  const sd = new StyleDictionary({
    source: [...base, `tokens/color.${theme}.json`],
    log: { verbosity: 'silent', warnings: 'disabled' },
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: 'eff',
        buildPath: 'build/css/',
        files: theme === 'light'
          ? [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true, selector: ':root, [data-theme="light"]' } }]
          : [{ destination: 'tokens.dark.css', format: 'css/variables', filter: isSemantic, options: { outputReferences: true, selector: '[data-theme="dark"]' } }],
      },
      js: {
        transformGroup: 'js',
        buildPath: 'build/js/',
        files: [{ destination: `tokens.${theme}.js`, format: 'javascript/es6' }, { destination: `tokens.${theme}.d.ts`, format: 'typescript/es6-declarations' }],
      },
      json: {
        transformGroup: 'js',
        buildPath: 'build/json/',
        files: [{ destination: `tokens.${theme}.json`, format: 'json/nested' }],
      },
    },
  });
  await sd.buildAllPlatforms();
}
console.log('build/ written');
