// Sprawdzanie dodatków z katalogu społeczności (motywy, szablony serwerów, schematy bloczkowe, boty, wtyczki).
// Ten sam plik działa w CodeManagerze (przed wysłaniem i przed instalacją) i w repozytorium katalogu (GitHub Actions).
// Bez zależności – tylko Node.js. Nigdy nie wykonuje kodu z dodatku.
'use strict';

const TYPES = {
  theme: { name: 'Motyw', ext: /\.theme\.json$/i, maxFile: 64 * 1024, auto: true },
  template: { name: 'Szablon serwera', ext: /\.template\.json$/i, maxFile: 64 * 1024, auto: true },
  blocks: { name: 'Schemat bloczkowy', ext: /\.cmblocks$/i, maxFile: 1024 * 1024, auto: true },
  bot: { name: 'Bot Discord', ext: /\.bot\.json$/i, maxFile: 256 * 1024, auto: true },
  language: { name: 'Język', ext: /\.lang\.json$/i, maxFile: 1024 * 1024, auto: true },
  plugin: { name: 'Wtyczka', ext: /\.(js|json|md|txt|lua|png|svg)$/i, maxFile: 512 * 1024, maxFiles: 40, auto: false },
};
const COLOR_KEYS = ['bg0', 'bg1', 'bg2', 'bg3', 'bg4', 'line', 'line2', 'input', 'text', 'text2', 'text3', 'accent', 'accentStrong', 'onAccent', 'warn', 'error', 'info', 'sidebar', 'titlebar', 'folder'];
const BASES = ['classic', 'graphite', 'light', 'midnight', 'forest', 'contrast', 'kreda', 'kredaNoc', 'zorza'];
const COLOR = /^(#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(0|1|0?\.\d+)\s*)?\))$/i;
const SERVER_TYPES = ['minecraft', 'valheim', 'rust', 'cs2', 'l4d2', 'unturned', 'tf2', 'terraria', 'projectzomboid', 'dayz', 'armareforger', 'fivem', 'redm', 'mta', 'beammp', 'palworld', 'satisfactory', 'sevendays', 'garrysmod'];
const ID = /^[a-z0-9][a-z0-9-]{1,62}$/;
const SLUG = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,99}$/;
const FORBIDDEN_KEYS = /^(token|tokenEnc|secret|password|apiKey|webhook)$/i;

function slugify(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'dodatek'; }
function plainText(s, max) { return typeof s === 'string' && s.trim().length > 0 && s.length <= max && !/[<>]/.test(s) && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s); }
function hasForbidden(o, depth = 0) { if (!o || typeof o !== 'object' || depth > 20) return null; for (const [k, v] of Object.entries(o)) { if (FORBIDDEN_KEYS.test(k) && v) return k; const r = hasForbidden(v, depth + 1); if (r) return r; } return null; }
const parse = (txt, name) => { try { return JSON.parse(txt); } catch (e) { throw new Error(`${name}: niepoprawny JSON (${e.message})`); } };

/** item: zawartość item.json; files: { nazwa: Buffer|string }; zwraca { ok, errors[], warnings[], manual } */
function validateItem(item, files, { author } = {}) {
  const errors = []; const warnings = [];
  const err = m => errors.push(m);
  if (!item || typeof item !== 'object') return { ok: false, errors: ['Brak item.json'], warnings, manual: true };
  const t = TYPES[item.type]; if (!t) err('Nieznany typ dodatku: ' + item.type);
  if (!ID.test(String(item.id || ''))) err('Identyfikator może mieć tylko małe litery, cyfry i myślniki (2–63 znaki).');
  if (!plainText(item.name, 60)) err('Nazwa: 1–60 znaków, bez < i >.');
  if (!plainText(item.description, 600)) err('Opis: 1–600 znaków, bez < i >.');
  if (!/^\d{1,4}(\.\d{1,4}){0,3}$/.test(String(item.version || ''))) err('Wersja w formacie np. 1.0 albo 1.2.3.');
  if (!plainText(item.author, 40)) err('Brak autora.');
  if (author && item.author && String(item.author).toLowerCase() !== String(author).toLowerCase()) err(`Autor w item.json (${item.author}) musi być kontem, które wysyła zgłoszenie (${author}).`);
  if (item.tags && (!Array.isArray(item.tags) || item.tags.length > 8 || item.tags.some(x => !plainText(x, 24)))) err('Tagi: najwyżej 8, każdy do 24 znaków.');
  if (item.games && (!Array.isArray(item.games) || item.games.some(x => !ID.test(String(x))))) err('Lista gier ma zły format.');
  const names = Object.keys(files || {});
  if (!Array.isArray(item.files) || !item.files.length) err('item.json musi wymieniać pliki dodatku (files).');
  else for (const f of item.files) if (!names.includes(f)) err('Brak pliku ' + f);
  for (const n of names) if (!(item.files || []).includes(n)) err('Plik spoza listy files: ' + n);
  if (t) {
    if (names.length > (t.maxFiles || 1)) err(`${t.name}: za dużo plików (najwyżej ${t.maxFiles || 1}).`);
    for (const n of names) {
      if (!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,80}$/.test(n) || n.includes('..')) err('Zła nazwa pliku: ' + n);
      if (!t.ext.test(n)) err(`${n}: niedozwolone rozszerzenie dla typu „${t.name}”.`);
      const buf = Buffer.isBuffer(files[n]) ? files[n] : Buffer.from(String(files[n]));
      if (buf.length > t.maxFile) err(`${n}: plik za duży (najwyżej ${Math.round(t.maxFile / 1024)} KB).`);
    }
  }
  const one = names.length === 1 ? (Buffer.isBuffer(files[names[0]]) ? files[names[0]].toString('utf8') : String(files[names[0]])) : null;
  try {
    if (item.type === 'theme' && one != null) {
      const th = parse(one, names[0]);
      if (!plainText(th.name, 40)) err('Motyw: brak nazwy (pole name).');
      if (th.type && !['dark', 'light'].includes(th.type)) err('Motyw: type musi być "dark" albo "light".');
      if (th.extends && !BASES.includes(th.extends)) err('Motyw: extends może wskazywać tylko motyw wbudowany (' + BASES.join(', ') + ').');
      if (!th.colors || typeof th.colors !== 'object') err('Motyw: brak kolorów (colors).');
      else for (const [k, v] of Object.entries(th.colors)) { if (!COLOR_KEYS.includes(k)) err('Motyw: nieznany kolor ' + k); else if (!COLOR.test(String(v).trim())) err(`Motyw: zła wartość koloru ${k}: ${v}`); }
      for (const k of Object.keys(th)) if (!['name', 'type', 'extends', 'colors', 'author', 'description', 'radius', 'layout', 'style', 'font', 'density', 'background', 'fonts'].includes(k)) err('Motyw: nieznane pole ' + k);
      if (th.layout != null && !['side', 'top'].includes(th.layout)) err('Motyw: layout musi być "side" albo "top".');
      if (th.style != null && !['kreda', 'zorza'].includes(th.style)) err('Motyw: nieznany styl ' + th.style);
      if (th.font != null && !['system', 'manrope', 'segoe', 'inter', 'sora'].includes(th.font)) err('Motyw: nieznana czcionka ' + th.font);
      if (th.density != null && !['compact', 'normal', 'roomy'].includes(th.density)) err('Motyw: gęstość to compact, normal albo roomy.');
      if (th.radius != null && !(typeof th.radius === 'number' && th.radius >= 0 && th.radius <= 20)) err('Motyw: radius 0–20.');
      if (th.background != null) { if (typeof th.background !== 'object') err('Motyw: background musi być obiektem.'); else if (th.background.image) err('Motyw ze zdjęciem tła nie może trafić do katalogu – udostępnij go bez zdjęcia.'); }
    }
    if (item.type === 'template' && one != null) {
      const tp = parse(one, names[0]);
      if (!SERVER_TYPES.includes(tp.type)) err('Szablon: nieobsługiwany typ serwera ' + tp.type);
      if (!plainText(tp.name, 80) || !plainText(tp.desc, 400)) err('Szablon: wymagane name (do 80 znaków) i desc (do 400).');
      if (tp.ram != null && !(Number.isInteger(tp.ram) && tp.ram >= 512 && tp.ram <= 65536)) err('Szablon: ram w MB (512–65536).');
      if (tp.variant != null && !/^[a-z0-9-]{1,30}$/.test(tp.variant)) err('Szablon: zły variant.');
      if (!Array.isArray(tp.steps) || tp.steps.length > 60) err('Szablon: steps musi być listą (najwyżej 60 kroków).');
      else for (const s of tp.steps) { const keys = Object.keys(s || {}); if (s && typeof s.framework === 'string' && keys.length === 1 && /^[a-z0-9-]{1,40}$/.test(s.framework)) continue; if (s && typeof s.modrinth === 'string' && SLUG.test(s.modrinth) && keys.every(k => ['modrinth', 'type'].includes(k)) && (!s.type || ['mod', 'plugin', 'datapack'].includes(s.type))) continue; err('Szablon: dozwolone kroki to { "framework": "…" } i { "modrinth": "slug" }.'); break; }
      for (const k of Object.keys(tp)) if (!['type', 'variant', 'ram', 'name', 'desc', 'steps', 'version'].includes(k)) err('Szablon: nieznane pole ' + k);
    }
    if (item.type === 'blocks' && one != null) {
      const g = parse(one, names[0]);
      if (!Array.isArray(g.nodes) || !Array.isArray(g.links)) err('Schemat: brak nodes/links.');
      else { if (g.nodes.length > 2000) err('Schemat: za dużo bloczków.'); if (g.nodes.some(n => !n || typeof n.type !== 'string' || typeof n.id !== 'string')) err('Schemat: uszkodzone bloczki.'); }
      if (g.target && !['lua', 'python', 'js'].includes(g.target)) err('Schemat: nieznany język.');
    }
    if (item.type === 'bot' && one != null) {
      const b = parse(one, names[0]);
      if (!Array.isArray(b.commands) || !Array.isArray(b.events)) err('Bot: wymagane listy commands i events.');
      const f = hasForbidden(b); if (f) err(`Bot zawiera pole „${f}” – usuń tokeny, hasła i webhooki przed udostępnieniem.`);
      if (b.guildId) warnings.push('ID serwera Discord zostanie usunięte przy instalacji.');
    }
    if (item.type === 'language' && one != null) {
      const L = parse(one, names[0]);
      if (!plainText(L.name, 40)) err('Język: brak nazwy (pole name, np. "Deutsch").');
      if (!/^[a-z]{2,3}(-[A-Z]{2})?$/.test(String(L.code || ''))) err('Język: pole code w formacie np. "de" albo "pt-BR".');
      else if (['pl', 'en'].includes(L.code)) err('Język: polski i angielski są wbudowane – wybierz inny kod.');
      if (!L.exact || typeof L.exact !== 'object' || Array.isArray(L.exact)) err('Język: brak tłumaczeń (exact).');
      else {
        const ent = Object.entries(L.exact);
        if (ent.length > 20000) err('Język: za dużo wpisów.');
        if (ent.some(([k, v]) => typeof v !== 'string' || k.length > 2000 || v.length > 2000)) err('Język: każde tłumaczenie musi być tekstem (do 2000 znaków).');
        const filled = ent.filter(([k, v]) => v.trim() && v !== k).length;
        if (filled < 50) err(`Język: przetłumaczono tylko ${filled} tekstów – dodaj więcej przed udostępnieniem.`);
      }
      if (L.patterns != null && (!Array.isArray(L.patterns) || L.patterns.length > 5000 || L.patterns.some(p => !Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || typeof p[1] !== 'string' || (p[0].match(/\{\}/g) || []).length !== (p[1].match(/\{\}/g) || []).length))) err('Język: patterns to lista par ["tekst {}", "translation {}"] z tą samą liczbą {}.');
      for (const k of Object.keys(L)) if (!['name', 'code', 'author', 'version', 'exact', 'patterns', 'base'].includes(k)) err('Język: nieznane pole ' + k);
    }
    if (item.type === 'plugin') {
      if (!names.includes('plugin.json')) err('Wtyczka: brak plugin.json.');
      else { const pj = parse(Buffer.isBuffer(files['plugin.json']) ? files['plugin.json'].toString('utf8') : String(files['plugin.json']), 'plugin.json'); if (!plainText(pj.name || '', 60)) err('plugin.json: brak nazwy.'); }
      warnings.push('Wtyczka to kod uruchamiany z pełnymi uprawnieniami – wymaga ręcznego sprawdzenia przed dodaniem do katalogu.');
    }
  } catch (e) { err(e.message); }
  return { ok: !errors.length, errors, warnings, manual: !t || !t.auto };
}

module.exports = { validateItem, TYPES, slugify, COLOR_KEYS, SERVER_TYPES };
