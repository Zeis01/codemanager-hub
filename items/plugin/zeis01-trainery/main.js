// Wtyczka „Trainer i kody” 2.0 dla CodeManagera: opcje w stylu trainerów (przełączniki, suwaki, pola) dla gier z CodeManagera.
// Opcje działają przez konsole gier (CodeManager sam je otwiera i wpisuje polecenie – od wersji 2.1.7), konsole serwerów,
// pliki ustawień i mody-trainery. Wtyczka nie zmienia pamięci gry – do tego jest skaner pamięci w nakładce CodeManagera.
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const DATA = require('./data.js');

module.exports = function activate(api) {
  const U = api.util;
  const docs = appId => (U.winDir ? U.winDir('documents', appId) : U.documents());

  // ---------- przełączniki (pliki ustawień gier) ----------
  const TOGGLES = {
    // RimWorld: Prefs.xml → <devMode>
    rimworldDev: {
      title: 'Tryb deweloperski', desc: 'Menu z cheatami w grze (ikony na górnym pasku).',
      file() {
        const rel = ['Ludeon Studios', 'RimWorld by Ludeon Studios', 'Config', 'Prefs.xml'];
        const proton = U.protonUser && U.protonUser(294100);
        if (process.platform === 'linux' && !proton) return path.join(os.homedir(), '.config', 'unity3d', ...rel);
        return path.join(U.winDir ? U.winDir('locallow', 294100) : path.join(os.homedir(), 'AppData', 'LocalLow'), ...rel);
      },
      get(f) { const t = U.readText(f, ''); return /<devMode>\s*True\s*<\/devMode>/i.test(t); },
      set(f, on) {
        let t = U.readText(f, null); if (t == null) throw new Error('Nie znaleziono ustawień RimWorlda – uruchom grę raz i spróbuj ponownie.');
        t = /<devMode>/i.test(t) ? t.replace(/<devMode>\s*\w+\s*<\/devMode>/i, `<devMode>${on ? 'True' : 'False'}</devMode>`) : t.replace(/<\/PlayerPrefs>/i, `  <devMode>${on ? 'True' : 'False'}</devMode>\n</PlayerPrefs>`);
        fs.writeFileSync(f, t);
      },
    },
    // Wiedźmin 3: bin/config/base/general.ini → DBGConsoleOn=true
    witcherConsole: {
      title: 'Konsola deweloperska', desc: 'Dopisuje DBGConsoleOn=true do general.ini gry.',
      file(ctx) { return ctx.gamePath ? path.join(ctx.gamePath, 'bin', 'config', 'base', 'general.ini') : null; },
      get(f) { return /^\s*DBGConsoleOn\s*=\s*true/im.test(U.readText(f, '')); },
      set(f, on) {
        let t = U.readText(f, null); if (t == null) throw new Error('Nie znaleziono pliku general.ini w folderze gry.');
        t = t.replace(/^\s*DBGConsoleOn\s*=.*\r?\n?/gim, '');
        if (on) t = /^\[General\]/im.test(t) ? t.replace(/^\[General\]\s*\r?\n/im, m => `${m}DBGConsoleOn=true\r\n`) : `[General]\r\nDBGConsoleOn=true\r\n${t}`;
        fs.writeFileSync(f, t);
      },
    },
    // ETS2 / ATS: config.cfg → g_developer i g_console
    scsConsole: {
      title: 'Konsola deweloperska', desc: 'Ustawia g_developer i g_console na 1 w config.cfg.',
      file(ctx) {
        const name = ctx.gameId === 'ats' ? 'American Truck Simulator' : 'Euro Truck Simulator 2';
        const appId = ctx.gameId === 'ats' ? 270880 : 227300;
        const linux = path.join(os.homedir(), '.local', 'share', name, 'config.cfg');
        if (process.platform === 'linux' && fs.existsSync(linux)) return linux;
        return path.join(docs(appId), name, 'config.cfg');
      },
      get(f) { const t = U.readText(f, ''); return /uset g_developer "1"/.test(t) && /uset g_console "1"/.test(t); },
      set(f, on) {
        let t = U.readText(f, null); if (t == null) throw new Error('Nie znaleziono config.cfg – uruchom grę raz i spróbuj ponownie.');
        for (const k of ['g_developer', 'g_console']) { const line = `uset ${k} "${on ? 1 : 0}"`; t = new RegExp(`^uset ${k} ".*"`, 'm').test(t) ? t.replace(new RegExp(`^uset ${k} ".*"`, 'm'), line) : `${t.trimEnd()}\n${line}\n`; }
        fs.writeFileSync(f, t);
      },
    },
  };
  const backup = f => { const b = f + '.codemanager-bak'; if (!fs.existsSync(b)) fs.copyFileSync(f, b); };

  const { G, BLOCKED, UNITY_MODS } = DATA;
  // opcja z danych → element zakładki (CodeManager rysuje przełączniki, suwaki, pola i przyciski)
  function item(gameId, d, i, idx) {
    if (i.q || i.link) return { title: i.t, desc: i.d, search: i.q ? { q: i.q, src: i.src, label: 'Znajdź i zainstaluj' } : undefined, link: i.link };
    const srv = i.srv || d.server;
    const show = i.k === 'toggle' ? (i.on === i.off ? i.on : `${i.on}  /  ${i.off}`) : i.c;
    if (i.copy || (!d.exec && !(srv && srv.length))) return { title: i.t, desc: i.d, code: show };
    const base = d.exec || { mode: 'server' };
    const exec = { ...base, server: srv && srv.length ? srv : undefined };
    if (i.k === 'toggle') { exec.on = i.on; exec.off = i.off; } else exec.text = i.c;
    return { id: `${gameId}-${idx}`, title: i.t, desc: i.d, kind: i.k || 'button', exec, code: show, server: i.k === 'toggle' ? undefined : srv, min: i.min, max: i.max, step: i.step, value: i.v, unit: i.u, placeholder: i.placeholder };
  }
  function toggleItems(ctx, ids) {
    return (ids || []).map(id => {
      const T = TOGGLES[id]; const f = T.file(ctx); let on = false; try { on = !!f && fs.existsSync(f) && T.get(f); } catch { /* */ }
      return { title: T.title, desc: f ? `${T.desc} Plik: ${f}` : T.desc + ' (najpierw wskaż folder gry)', toggle: { id: 'toggle:' + id, on } };
    });
  }
  const SCANNER = { title: 'Skaner pamięci', items: [{ title: 'Pieniądze, amunicja, zdrowie – dowolna wartość', desc: 'W grze naciśnij skrót nakładki (domyślnie Alt+Z) → Skaner pamięci. Wpisz wartość widoczną na ekranie, zmień ją w grze i zawęź wyniki, a potem ustaw albo zamroź wartość.' }] };
  const WARN = 'Używaj opcji w grze jednoosobowej albo na własnym serwerze. W grach sieciowych z ochroną przed oszustami (EAC, BattlEye) grozi to banem.';

  api.addGamePanel({
    id: 'trainer', title: 'Trainer i kody', games: null,
    data(ctx) {
      const id = ctx.gameId;
      if (BLOCKED.includes(id)) return { intro: 'To gra sieciowa z ochroną przed oszustami. Trainer i skaner pamięci są dla niej celowo wyłączone – mogłyby spowodować bana konta.', sections: [] };
      const d = G[id];
      if (!d) {
        const thunder = UNITY_MODS.includes(id);
        return { intro: 'Ta gra nie ma konsoli z kodami. Użyj skanera pamięci w nakładce albo zainstaluj mod-trainer.', warning: WARN, sections: [
          { title: 'Mody-trainery', items: [{ title: 'Menu cheatów', desc: 'Wyszukaj mod z menu cheatów i zainstaluj go jak zwykły mod.', search: { q: thunder ? 'cheat menu' : 'cheat', label: 'Znajdź i zainstaluj' } }, { title: 'Trainer', search: { q: 'trainer', label: 'Znajdź i zainstaluj' } }] },
          SCANNER,
        ] };
      }
      const sections = [];
      if ((d.toggles || []).length) sections.push({ title: 'Przełączniki', note: 'Zmieniają pliki ustawień gry (kopia zapasowa obok pliku: .codemanager-bak). Działają po ponownym uruchomieniu gry.', items: toggleItems(ctx, d.toggles) });
      for (const s of d.sections || []) sections.push({ title: s.title, note: s.note, items: (s.items || []).map((i, n) => item(id, d, i, `${s.title}-${n}`)) });
      sections.push(SCANNER);
      return { intro: d.intro, warning: d.warning || WARN, sections };
    },
    run(ctx, action, payload) {
      const m = /^toggle:(\w+)$/.exec(action || ''); if (!m || !TOGGLES[m[1]]) throw new Error('Nieznana akcja.');
      const T = TOGGLES[m[1]]; const f = T.file(ctx); if (!f || !fs.existsSync(f)) throw new Error('Nie znaleziono pliku ustawień gry' + (f ? ': ' + f : '.') + ' Uruchom grę raz i spróbuj ponownie.');
      backup(f); T.set(f, !!(payload && payload.on));
      api.log(`${T.title}: ${payload && payload.on ? 'włączono' : 'wyłączono'} (${f})`);
      return { msg: `${T.title}: ${payload && payload.on ? 'włączono' : 'wyłączono'}. Uruchom grę ponownie.`, refresh: true };
    },
  });
};
