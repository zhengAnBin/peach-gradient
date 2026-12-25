import fs from 'node:fs';
import { build } from 'esbuild';

// Keep the full project license in the copyable component and the standalone demo.
const license = fs.readFileSync('LICENSE', 'utf8').trim();
const notices = new Map();
for (const name of ['react', 'react-dom', 'scheduler']) {
  const text = fs.readFileSync(`node_modules/${name}/LICENSE`, 'utf8').trim();
  if (!notices.has(text)) notices.set(text, []);
  notices.get(text).push(name);
}
const banner = Array.from(notices, ([text, names]) =>
  `/*! ${names.join(', ')}\n${text}\n*/`
).join('\n');
const result = await build({
  entryPoints: ['demo.tsx'],
  write: false,
  bundle: true,
  minify: true,
  legalComments: 'inline',
  banner: { js: banner },
  define: { 'process.env.NODE_ENV': '"production"' },
});
const js = result.outputFiles[0].text;
if (!js.includes(license)) throw new Error('PeachGradient.tsx must include the complete LICENSE notice.');
const template = fs.readFileSync('demo.html', 'utf8');
fs.writeFileSync('docs/index.html', template.replace('__JS__', () => js));
