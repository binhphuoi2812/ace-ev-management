import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

const required = [
  'index.html',
  'assets/css/app.css',
  'assets/js/app.js',
  'assets/js/xanh-data.js',
  'assets/js/theme.js',
  'assets/logo-ace.png',
  'vercel.json',
];

for (const rel of required) {
  if (!exists(rel)) throw new Error('missing ' + rel);
}

const html = read('index.html');
const css = read('assets/css/app.css');
const app = read('assets/js/app.js');
const theme = read('assets/js/theme.js');

if (!html.includes('Fleet ACE | Quản trị cho thuê xe')) throw new Error('title missing');
if (!html.includes('assets/css/app.css')) throw new Error('css link missing');
if (!html.includes('assets/js/app.js')) throw new Error('app js missing');
if (!html.includes('assets/js/xanh-data.js')) throw new Error('xanh data script missing');
if (!read('assets/js/xanh-data.js').includes('29982000')) throw new Error('xanh week total missing');
if (!html.includes('assets/js/theme.js')) throw new Error('theme js missing');
if (!html.includes('Inter')) throw new Error('Inter missing');
if (html.includes('Saira') || html.includes('Space Mono')) throw new Error('old display font still linked');
if (html.includes('data:font/ttf;base64')) throw new Error('embedded font still present');

if (!/265a65/i.test(css)) throw new Error('accent token missing');
if (!/c9a227/i.test(css)) throw new Error('gold token missing');
if (!/064d2d/i.test(css)) throw new Error('logo green missing');
if (!css.includes('tailwindcss') && !read('assets/css/input.css').includes('@import "tailwindcss"')) throw new Error('tailwind source missing');

if (!app.includes('Cửa hàng ACE')) throw new Error('ACE store copy missing');
if (!app.includes('2026-12-18')) throw new Error('demo date missing');
if (!app.includes("'admin'") || !app.includes('xemayoto') || !app.includes('bikhoa')) throw new Error('issued account missing');
if (!app.includes('Thông báo đến hạn')) throw new Error('due notices missing');
if (!app.includes('35 tr')) throw new Error('PDF fleet totals missing');
if (!app.includes('120 tr') || !app.includes('16 tr')) throw new Error('bike debt totals missing');
if (!app.includes('125 tr') || !app.includes('19 tr')) throw new Error('car debt totals missing');
if (!app.includes('4.840.000 đ') || !app.includes('8.700.000 đ')) throw new Error('combined renter debt missing');
if (!app.includes('class="app"') && !app.includes("class=\"app\"")) throw new Error('Keyride .app shell missing');
if (!app.includes('btn pri') && !app.includes("btn pri")) throw new Error('Keyride primary button missing');
if (!app.includes('class="pill ') && !app.includes('pill p-')) throw new Error('Keyride pills missing');
if (!app.includes('logo-ace.png')) throw new Error('logo path missing');
if (!app.includes('data-theme-toggle')) throw new Error('theme toggle missing');
if (!app.includes("['Thông báo đến hạn','bike/notifications']")) throw new Error('bike due notices missing');
if (!app.includes("['Thông báo đến hạn','car/notifications']")) throw new Error('car due notices missing');
if (app.includes("['Thông báo đến hạn','notifications']")) throw new Error('due notices still sit under overview');

if (!theme.includes('theme-ace')) throw new Error('theme-ace key missing');
if (!theme.includes('prefers-color-scheme')) throw new Error('system theme fallback missing');

console.log('smoke ok');
