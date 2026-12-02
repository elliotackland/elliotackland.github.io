// Token engine for this site: Style Dictionary turns the token JSON into CSS.
// Base tokens are used for resolution only and never published,
// the same rule as Oliva and Galatea: only semantic tokens reach the code.
import StyleDictionary from 'style-dictionary';

const modes = [
  { name: 'light',       file: 'semantic/light.json',       selector: ':root, [data-theme="light"]' },
  { name: 'dark',        file: 'semantic/dark.json',        selector: '[data-theme="dark"]' },
  { name: 'comfortable', file: 'semantic/comfortable.json', selector: ':root, [data-density="comfortable"]' },
  { name: 'compact',     file: 'semantic/compact.json',     selector: '[data-density="compact"]' },
];

for (const mode of modes) {
  const sd = new StyleDictionary({
    log: { verbosity: 'silent' },
    source: ['tokens/base/*.json', `tokens/${mode.file}`],
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: 'ea',
        buildPath: 'src/styles/tokens/',
        files: [{
          destination: `${mode.name}.css`,
          format: 'css/variables',
          filter: (token) => token.path[0] !== 'base',
          options: { selector: mode.selector, outputReferences: false },
        }],
      },
    },
  });
  await sd.buildAllPlatforms();
}
console.log('Tokens built: light, dark, comfortable, compact (base tokens unpublished)');
