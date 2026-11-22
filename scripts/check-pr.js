// Sprawdza zgłoszenie (pull request) do katalogu: czyta pliki jako DANE przez `git show` – nigdy nie uruchamia kodu ze zgłoszenia.
// Użycie: node scripts/check-pr.js <gałąź-bazowa> <gałąź-zgłoszenia> <login-autora>  → wynik JSON na stdout
'use strict';
const { execFileSync } = require('child_process');
const { validateItem, TYPES } = require('./validate');

const [base, head, author] = process.argv.slice(2);
const git = (...a) => execFileSync('git', a, { maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const show = (ref, p) => { try { return git('show', `${ref}:${p}`); } catch { return null; } };
const out = { ok: false, auto: false, errors: [], warnings: [], dir: null, type: null, name: null };
try {
  const mb = git('merge-base', base, head).toString().trim();
  const changes = git('diff', '--name-status', '--no-renames', mb, head).toString().trim().split('\n').filter(Boolean).map(l => { const [st, ...p] = l.split('\t'); return { st, path: p.join('\t') }; });
  if (!changes.length) throw new Error('Zgłoszenie nie zmienia żadnych plików.');
  const dirs = new Set();
  for (const c of changes) {
    const m = c.path.match(/^items\/([a-z]+)\/([a-z0-9-]+)\/([^/]+)$/);
    if (!m) throw new Error('Zgłoszenie może zmieniać tylko pliki w folderze items/<typ>/<id>/ (zmieniono: ' + c.path + ').');
    if (!TYPES[m[1]]) throw new Error('Nieznany typ: ' + m[1]);
    if (c.st === 'D' && m[3] === 'item.json') throw new Error('Usuwanie dodatków robi właściciel katalogu.');
    dirs.add(`items/${m[1]}/${m[2]}`);
  }
  if (dirs.size !== 1) throw new Error('Jedno zgłoszenie = jeden dodatek.');
  const dir = [...dirs][0]; out.dir = dir;
  const [, type, id] = dir.split('/');
  const itemBuf = show(head, `${dir}/item.json`); if (!itemBuf) throw new Error('Brak item.json.');
  let item; try { item = JSON.parse(itemBuf.toString('utf8')); } catch (e) { throw new Error('item.json: niepoprawny JSON.'); }
  out.type = item.type; out.name = item.name;
  if (item.type !== type || item.id !== id) throw new Error('Typ i id w item.json muszą odpowiadać folderowi ' + dir + '.');
  const prev = show(base, `${dir}/item.json`);
  if (prev) { try { const p = JSON.parse(prev.toString('utf8')); if (String(p.author).toLowerCase() !== String(author).toLowerCase()) throw new Error(`Ten dodatek należy do ${p.author} – zmieniać go może tylko autor.`); } catch (e) { if (/należy/.test(e.message)) throw e; } }
  const listing = git('ls-tree', '--name-only', `${head}:${dir}`).toString().trim().split('\n').filter(n => n && n !== 'item.json');
  const files = {}; for (const n of listing) files[n] = show(head, `${dir}/${n}`);
  const v = validateItem(item, files, { author });
  out.ok = v.ok; out.errors = v.errors; out.warnings = v.warnings; out.auto = v.ok && !v.manual;
} catch (e) { out.errors.push(e.message); }
process.stdout.write(JSON.stringify(out, null, 2));
