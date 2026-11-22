// Buduje index.json katalogu z folderów items/<typ>/<id>/ (sumy SHA-256 i rozmiary plików).
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { TYPES } = require('./validate');

const root = path.resolve(__dirname, '..');
const items = [];
for (const type of Object.keys(TYPES)) {
  const tdir = path.join(root, 'items', type); if (!fs.existsSync(tdir)) continue;
  for (const id of fs.readdirSync(tdir)) {
    const dir = path.join(tdir, id); const f = path.join(dir, 'item.json'); if (!fs.existsSync(f)) continue;
    let it; try { it = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { console.error('Pominięto (zły item.json): ' + dir); continue; }
    const files = (it.files || []).filter(n => fs.existsSync(path.join(dir, n))).map(n => { const b = fs.readFileSync(path.join(dir, n)); return { path: n, size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }; });
    items.push({ id, type, name: it.name, description: it.description, version: it.version, author: it.author, tags: it.tags || [], games: it.games || [], updated: it.updated || null, files, size: files.reduce((a, x) => a + x.size, 0) });
  }
}
items.sort((a, b) => String(b.updated || '').localeCompare(String(a.updated || '')));
const index = { v: 1, updated: new Date().toISOString(), count: items.length, items };
fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(index, null, 1) + '\n');
console.log(`index.json: ${items.length} dodatków`);
