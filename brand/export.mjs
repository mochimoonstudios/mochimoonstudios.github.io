// Regenerates img/ from brand/logo.js: node brand/export.mjs   (needs Google Chrome)
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9950 + Math.floor(Math.random() * 40);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(path.join(tmpdir(), 'mmlogo-'))}`, '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
try {
  let url = null;
  for (let i = 0; i < 50 && !url; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = l.find((t) => t.type === 'page'); if (pg) url = pg.webSocketDebuggerUrl; } catch {} if (!url) await sleep(200); }
  ws = new WebSocket(url); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } };
  await send('Page.enable'); await send('Page.navigate', { url: 'file://' + path.join(root, 'brand/export.html') }); await sleep(600);
  const r = await send('Runtime.evaluate', { expression: 'JSON.stringify(OUT)', returnByValue: true });
  const out = JSON.parse(r.result.value);
  for (const [n, data] of Object.entries(out)) { writeFileSync(path.join(root, 'img', n), Buffer.from(data.split(',')[1], 'base64')); console.log('saved img/' + n); }
} finally { chrome.kill(); }
