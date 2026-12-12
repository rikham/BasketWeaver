// Builds docs/index.html: the whole app in one offline file.
// Fonts and jsPDF from src/vendor are embedded, so the result needs no internet.
// Usage: node build.mjs      (no npm install needed)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
let html = readFileSync(join(src, 'index.html'), 'utf8');

// Inline the fonts as base64 data URLs.
const fontsCss = readFileSync(join(src, 'vendor', 'fonts.css'), 'utf8').replace(/url\(([^)]+\.woff2)\)/g, (_, file) => {
  const data = readFileSync(join(src, 'vendor', file.replace(/['"]/g, ''))).toString('base64');
  return `url(data:font/woff2;base64,${data})`;
});
const fontLink = '<link rel="stylesheet" href="vendor/fonts.css">';
if (!html.includes(fontLink)) throw new Error('Font link not found in src/index.html');
html = html.replace(fontLink, () => `<style>\n${fontsCss}\n</style>`);

// Inline the shared sign code (color styles, fonts, custom design renderer).
const sharedTag = '<script src="signdesign.js"></script>';
if (!html.includes(sharedTag)) throw new Error('signdesign.js script tag not found in src/index.html');
const shared = readFileSync(join(src, 'signdesign.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
html = html.replace(sharedTag, () => `<script>\n${shared}\n</script>`);

// Inline jsPDF. "</script" inside it would end the tag early, so escape it.
const pdfTag = '<script src="vendor/jspdf.umd.min.js" defer></script>';
if (!html.includes(pdfTag)) throw new Error('jsPDF script tag not found in src/index.html');
const pdf = readFileSync(join(src, 'vendor', 'jspdf.umd.min.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
html = html.replace(pdfTag, () => `<script>/* jsPDF 2.5.1, MIT licence */\n${pdf}\n</script>`);

// Inline the Swish QR image (generated once with Swish’s own QR service).
const qrTag = 'src="vendor/swish-qr.svg"';
if (!html.includes(qrTag)) throw new Error('Swish QR image tag not found in src/index.html');
html = html.replace(qrTag, () => 'src="data:image/svg+xml;base64,' + readFileSync(join(src, 'vendor', 'swish-qr.svg')).toString('base64') + '"');

// The version number (VERSION file) goes under the logo. The short git hash, when git is available, shows as its tooltip.
const version = readFileSync(join(root, 'VERSION'), 'utf8').trim();
let hash = ''; try { hash = execSync('git rev-parse --short HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { }
if (!html.includes('__APP_VERSION__')) throw new Error('Version placeholder not found in src/index.html');
html = html.replace('v__APP_VERSION__</div>', () => 'v' + version + '</div>').replace('title="Version"', () => 'title="Version ' + version + (hash ? ' (' + hash + ')' : '') + '"');

// Nothing may load from the network in the built file.
const external = html.match(/(?:src|href)="https?:\/\/[^"]+"/);
if (external) throw new Error('Built file still loads from the internet: ' + external[0]);

mkdirSync(join(root, 'docs'), { recursive: true });
writeFileSync(join(root, 'docs', 'index.html'), html);
console.log(`Built docs/index.html (${Math.round(html.length / 1024)} KB)`);

// The sign designer is a second app: fonts and the shared sign code are embedded, so it also works offline.
if (existsSync(join(src, 'designer.html'))) {
  let d = readFileSync(join(src, 'designer.html'), 'utf8');
  if (!d.includes(fontLink)) throw new Error('Font link not found in src/designer.html');
  d = d.replace(fontLink, () => `<style>\n${fontsCss}\n</style>`);
  if (!d.includes(sharedTag)) throw new Error('signdesign.js script tag not found in src/designer.html');
  d = d.replace(sharedTag, () => `<script>\n${shared}\n</script>`);
  const dExternal = d.match(/(?:src|href)="https?:\/\/[^"]+"/);
  if (dExternal) throw new Error('designer.html still loads from the internet: ' + dExternal[0]);
  writeFileSync(join(root, 'docs', 'designer.html'), d);
  console.log(`Built docs/designer.html (${Math.round(d.length / 1024)} KB)`);
}

// The phone trail recorder is one standalone file with no dependencies; it ships next to the app.
const tracker = readFileSync(join(src, 'tracker.html'), 'utf8');
const trackerExternal = tracker.match(/(?:src|href)="https?:\/\/[^"]+"/);
if (trackerExternal) throw new Error('tracker.html still loads from the internet: ' + trackerExternal[0]);
writeFileSync(join(root, 'docs', 'tracker.html'), tracker);
console.log(`Copied docs/tracker.html (${Math.round(tracker.length / 1024)} KB)`);
