import fs from 'node:fs';import { build } from 'esbuild';
const js=(await build({entryPoints:['demo.tsx'],write:false,bundle:true, minify:true,legalComments:'inline',define:{'process.env.NODE_ENV':'"production"'}})).outputFiles[0].text;
fs.writeFileSync('docs/index.html',fs.readFileSync('demo.html','utf-8').replace('__JS__',()=>js));
