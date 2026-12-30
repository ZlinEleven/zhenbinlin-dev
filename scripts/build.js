/**
 * Builds the site, then renders the page into dist/index.html so the full content is
 * in the HTML itself: it shows before JavaScript loads, and crawlers can read it.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverOut = path.join(root, 'node_modules', '.prerender');
const placeholder = '<div id="root"></div>';

process.env.BUILD_TIME = new Date().toISOString();

await build({ root });
await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: serverOut, emptyOutDir: true, copyPublicDir: false },
});

const { render } = await import(pathToFileURL(path.join(serverOut, 'entry-server.js')).href);
const htmlPath = path.join(dist, 'index.html');
const html = await fs.readFile(htmlPath, 'utf8');
if (!html.includes(placeholder)) {
  throw new Error(`Could not prerender: ${placeholder} is missing from index.html`);
}

const assets = await fs.readdir(path.join(dist, 'assets'));
const font = assets.find((name) => /^schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(name));
if (!font) throw new Error('Could not find the font file to preload');
const preload = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`;

// Function replacements, so "$" in the content is never treated as a pattern.
await fs.writeFile(
  htmlPath,
  html
    .replace(placeholder, () => `<div id="root">${render()}</div>`)
    .replace('</title>', () => `</title>\n    ${preload}`),
);
console.log('Prerendered dist/index.html');
