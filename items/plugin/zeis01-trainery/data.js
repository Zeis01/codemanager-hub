// Dane wtyczki „Trainer i kody” 2.0: opcje w stylu trainerów (przełączniki, suwaki, pola, przyciski) dla gier z CodeManagera.
// Opcja: { t: nazwa, d: opis, k: toggle|slider|number|text|button, on/off: polecenia przełącznika, c: polecenie ({v} = wartość),
//          min/max/step/v (start)/u (jednostka), srv: typy serwerów CodeManagera, copy: tylko do skopiowania }
// Sposób wykonania gry: exec: { mode: console|chat|type, open: klawisz konsoli, close: zamykać konsolę }
'use strict';

const T = (t, on, off, d) => ({ t, k: 'toggle', on, off: off === undefined ? on : off, d });
const S = (t, c, min, max, v, o = {}) => ({ t, k: 'slider', c, min, max, v, ...o });
const N = (t, c, v, d) => ({ t, k: 'number', c, v, d });
const B = (t, c, d) => ({ t, k: 'button', c, d });

const BETH_COMMON = [
  { title: 'Gracz', items: [
    T('Nieśmiertelność', 'tgm', 'tgm', 'Brak obrażeń, nieskończona wytrzymałość i magia / punkty akcji.'),
    T('Przenikanie przez ściany', 'tcl'), T('Wolna kamera', 'tfc'), T('Ukryj interfejs', 'tm'),
    B('Wylecz', 'player.restoreav health 1000'),
    S('Szybkość ruchu', 'player.setav speedmult {v}', 50, 500, 100, { u: '%', step: 10 }),
    S('Udźwig', 'player.setav carryweight {v}', 100, 10000, 300, { step: 100 }),
    B('Awans o poziom', 'player.advlevel'),
  ] },
  { title: 'Świat', items: [
    T('Zatrzymaj postacie (AI)', 'tai'), T('Postacie nie walczą', 'tcai'),
    S('Pora dnia', 'set gamehour to {v}', 0, 23, 12, { u: ':00' }),
    S('Upływ czasu', 'set timescale to {v}', 1, 100, 20),
    B('Zabij wrogów w pobliżu', 'killall'), B('Otwórz zamek (zaznaczony w konsoli)', 'unlock'),
  ] },
];

const G = {
  skyrimse: { exec: { mode: 'console', open: 'grave' }, intro: 'Opcje działają przez konsolę Skyrima – CodeManager sam ją otwiera i wpisuje polecenie. Wyłączają osiągnięcia w tej sesji.', sections: [
    ...BETH_COMMON,
    { title: 'Zasoby', items: [N('Złoto', 'player.additem 0000000f {v}', 1000), N('Wytrychy', 'player.additem 0000000a {v}', 50), N('Dusze smoków', 'player.modav dragonsouls {v}', 5), S('Poziom postaci', 'player.setlevel {v}', 1, 81, 30), B('Zmień wygląd postaci', 'showracemenu', 'Zapisz grę przed użyciem.')] },
    { title: 'Mody-trainery', items: [{ t: 'Menu przedmiotów w grze (AddItemMenu)', q: 'additem menu', src: 'nexus' }] },
  ] },
  fallout4: { exec: { mode: 'console', open: 'grave' }, intro: 'Opcje działają przez konsolę Fallouta 4.', sections: [
    ...BETH_COMMON,
    { title: 'Zasoby', items: [N('Kapsle', 'player.additem 0000000f {v}', 1000), N('Wytrychy', 'player.additem 0000000a {v}', 50), N('Stymulanty', 'player.additem 00023736 {v}', 20), N('Rdzenie fuzyjne', 'player.additem 00075fe4 {v}', 5), S('Punkty akcji', 'player.setav actionpoints {v}', 50, 1000, 100, { step: 10 }), B('Wszystkie znaczniki na mapie', 'tmm 1'), B('Zmień wygląd postaci', 'showlooksmenu player 1')] },
    { title: 'Mody-trainery', items: [{ t: 'Cheat Terminal', d: 'Terminal z cheatami w Pip-Boyu.', q: 'Cheat Terminal', src: 'nexus' }] },
  ] },
  witcher3: { exec: { mode: 'console', open: 'grave' }, toggles: ['witcherConsole'], intro: 'Najpierw włącz konsolę przełącznikiem poniżej i uruchom grę ponownie. Konsolę otwiera ~ albo F2 (zależnie od klawiatury).', sections: [
    { title: 'Gracz', items: [T('Nieśmiertelność', 'god'), B('Wylecz', 'healme'), B('Płotka bez zmęczenia', 'staminapony'), S('Poziom', 'setlevel({v})', 1, 100, 30), N('Doświadczenie', 'addexp({v})', 5000), B('Reset umiejętności', 'cleardevelop')] },
    { title: 'Zasoby', items: [N('Korony', 'addmoney({v})', 10000), B('Miecz Aerondight', "additem('Aerondight EP2')")] },
    { title: 'Świat', items: [B('Zabij wrogów w pobliżu', 'killall'), B('Odkryj drogowskazy', 'ShowAllFT(1)'), B('Pogoda: słońce', 'changeweather(WT_Clear)')] },
  ] },
  cyberpunk2077: { exec: { mode: 'type', submit: true }, intro: 'Opcje wpisują polecenia w konsoli Cyber Engine Tweaks. Najpierw w grze otwórz nakładkę CET (konsola musi być aktywna), potem użyj opcji.', sections: [
    { title: 'Wymagane', items: [{ t: 'Cyber Engine Tweaks', d: 'Konsola i nakładka dla modów.', q: 'Cyber Engine Tweaks', src: 'nexus' }] },
    { title: 'Zasoby', items: [N('Eurodolary', 'Game.AddToInventory("Items.money", {v})', 100000), S('Poziom', 'Game.SetLevel("Level", {v}, 1)', 1, 60, 50), S('Reputacja', 'Game.SetLevel("StreetCred", {v}, 1)', 1, 50, 50), N('Punkty atrybutów', 'Game.AddDevelopmentPoints("Primary", {v})', 5), N('Punkty atutów', 'Game.AddDevelopmentPoints("Secondary", {v})', 5)] },
    { title: 'Świat', items: [B('Pogoda: słońce', 'Game.GetWeatherSystem():SetWeather("24h_weather_sunny", 0, 5)')] },
    { title: 'Mody-trainery', items: [{ t: 'Simple Menu', d: 'Pełne menu cheatów w nakładce CET.', q: 'Simple Menu', src: 'nexus' }] },
  ] },
  gta5: { exec: { mode: 'console', open: 'grave', close: false }, intro: 'Kody trybu fabularnego – CodeManager otwiera okno kodów (~) i wpisuje kod.', warning: 'W GTA Online nie używaj kodów ani trainerów – grozi to banem konta.', sections: [
    { title: 'Gracz', items: [B('Nieśmiertelność (5 min)', 'PAINKILLER'), B('Zdrowie i pancerz', 'TURTLE'), B('Broń i amunicja', 'TOOLUP'), B('Obniż poziom poszukiwania', 'LAWYERUP'), B('Podnieś poziom poszukiwania', 'FUGITIVE'), B('Superskok', 'HOPTOIT'), B('Szybki bieg', 'CATCHME'), B('Szybkie pływanie', 'GOTGILLS'), B('Spowolnione celowanie', 'DEADEYE'), B('Spadochron', 'SKYDIVE')] },
    { title: 'Pojazdy', items: [B('Helikopter Buzzard', 'BUZZOFF'), B('Motocykl PCJ-600', 'ROCKET'), B('Samochód Comet', 'COMET'), B('Rapid GT', 'RAPIDGT'), B('Samolot kaskaderski', 'BARNSTORM'), B('Rower BMX', 'BANDIT'), B('Limuzyna', 'VINEWOOD'), B('Śliskie drogi', 'SNOWDAY')] },
    { title: 'Świat', items: [B('Zmień pogodę', 'MAKEITRAIN'), B('Zwolnione tempo', 'SLOWMO'), B('Spadanie z nieba', 'SKYFALL')] },
    { title: 'Mody-trainery', items: [{ t: 'Menyoo PC', d: 'Trainer do trybu fabularnego (wymaga Script Hook V).', link: 'https://www.gta5-mods.com/scripts/menyoo-pc-sp' }] },
  ] },
  gtasa: { exec: { mode: 'type' }, intro: 'CodeManager wpisuje kod na klawiaturze w czasie gry.', sections: [
    { title: 'Gracz', items: [B('Zdrowie, pancerz i 250 000 $', 'HESOYAM'), B('Nieskończone zdrowie', 'BAGUVIX'), B('Bez poszukiwania', 'AEZAKMI'), B('Nieskończona amunicja', 'FULLCLIP'), B('Plecak odrzutowy', 'ROCKETMAN')] },
    { title: 'Broń i pojazdy', items: [B('Broń – zestaw 1', 'LXGIWYL'), B('Broń – zestaw 2', 'PROFESSIONALSKIT'), B('Broń – zestaw 3', 'UZUMYMW'), B('Czołg Rhino', 'AIWPRTON'), B('Wysadź wszystkie auta', 'CPKTNWT')] },
  ] },
  gta4: { intro: 'Kody GTA IV wybiera się w telefonie Nico – skopiuj numer i zadzwoń.', sections: [{ title: 'Kody (telefon)', items: [
    { t: 'Zdrowie i pancerz', c: '482-555-0100', copy: true }, { t: 'Broń – zestaw 1', c: '486-555-0150', copy: true }, { t: 'Broń – zestaw 2', c: '486-555-0100', copy: true },
    { t: 'Usuń poszukiwanie', c: '267-555-0100', copy: true }, { t: 'Podnieś poszukiwanie', c: '267-555-0150', copy: true }, { t: 'Helikopter Annihilator', c: '359-555-0100', copy: true },
  ] }] },
  minecraft: { exec: { mode: 'chat', open: 't' }, server: ['minecraft'], intro: 'Na serwerze z CodeManagera opcje działają od razu przez konsolę serwera. W świecie jednoosobowym (z kodami) CodeManager wpisuje polecenie na czacie.', sections: [
    { title: 'Gracz', items: [
      T('Tryb kreatywny', '/gamemode creative @p', '/gamemode survival @p'), T('Bez obrażeń', '/effect give @p minecraft:resistance 99999 4 true', '/effect clear @p minecraft:resistance'),
      T('Widzenie w ciemności', '/effect give @p minecraft:night_vision 99999 0 true', '/effect clear @p minecraft:night_vision'), T('Szybkość', '/effect give @p minecraft:speed 99999 2 true', '/effect clear @p minecraft:speed'),
      T('Wysoki skok', '/effect give @p minecraft:jump_boost 99999 2 true', '/effect clear @p minecraft:jump_boost'), B('Ulecz', '/effect give @p minecraft:instant_health 1 10'), B('Najedz się', '/effect give @p minecraft:saturation 1 20'),
      N('Poziomy doświadczenia', '/xp add @p {v} levels', 30),
    ] },
    { title: 'Ekwipunek', items: [N('Diamenty', '/give @p minecraft:diamond {v}', 64), N('Żelazo', '/give @p minecraft:iron_ingot {v}', 64), N('Jedzenie (pieczone mięso)', '/give @p minecraft:cooked_beef {v}', 32), { t: 'Dowolny przedmiot', k: 'text', c: '/give @p minecraft:{v} 1', placeholder: 'np. netherite_sword' }] },
    { title: 'Świat', items: [
      S('Godzina', '/time set {v}', 0, 24000, 1000, { step: 500 }), B('Bez deszczu', '/weather clear'), T('Zatrzymaj cykl dnia', '/gamerule doDaylightCycle false', '/gamerule doDaylightCycle true'),
      T('Zachowaj ekwipunek po śmierci', '/gamerule keepInventory true', '/gamerule keepInventory false'), T('Bez potworów', '/difficulty peaceful', '/difficulty normal'), S('Szybkość tików (losowe zdarzenia)', '/gamerule randomTickSpeed {v}', 0, 50, 3),
    ] },
  ] },
  valheim: { exec: { mode: 'console', open: 'f5' }, intro: 'Konsola: F5. Jeśli się nie otwiera, dodaj -console w Steam → Właściwości → Opcje uruchamiania. Najpierw użyj „Włącz kody”.', sections: [
    { title: 'Najpierw', items: [B('Włącz kody', 'devcommands')] },
    { title: 'Gracz', items: [T('Nieśmiertelność', 'god'), T('Wrogowie cię nie widzą', 'ghost'), T('Latanie i darmowe budowanie (Z, B)', 'debugmode'), T('Budowanie bez surowców', 'nocost'), B('Ulecz', 'heal'), { t: 'Umiejętność', k: 'text', c: 'raiseskill {v} 100', placeholder: 'np. Swords' }] },
    { title: 'Zasoby', items: [N('Drewno', 'spawn Wood {v}', 50), N('Kamień', 'spawn Stone {v}', 50), N('Monety', 'spawn Coins {v}', 500), N('Żelazo', 'spawn Iron {v}', 20)] },
    { title: 'Świat', items: [S('Pora dnia', 'tod {v}', 0, 1, 0.5, { step: 0.05 }), B('Odkryj mapę', 'exploremap'), B('Zabij wrogów w pobliżu', 'killall')] },
  ] },
  sevendays: { exec: { mode: 'console', open: 'f1' }, server: ['sevendays'], intro: 'Konsola: F1. Opcje świata działają też na serwerze z CodeManagera.', sections: [
    { title: 'Gracz', items: [T('Tryb debugowania (nieśmiertelność, latanie)', 'dm'), T('Menu kreatywne (klawisz U)', 'cm'), N('Doświadczenie', 'giveselfxp {v}', 10000)] },
    { title: 'Świat', items: [{ ...B('Dzień', 'settime day'), srv: ['sevendays'] }, { ...B('Noc', 'settime night'), srv: ['sevendays'] }, { ...B('Zrzut zaopatrzenia', 'spawnairdrop'), srv: ['sevendays'] }, { ...B('Zabij wszystkich wrogów', 'killall'), srv: ['sevendays'] }] },
  ] },
  projectzomboid: { exec: { mode: 'server' }, server: ['projectzomboid'], intro: 'Opcje działają na serwerze Project Zomboid uruchomionym w CodeManagerze. Wpisz swój nick u góry.', sections: [
    { title: 'Gracz', items: [T('Nieśmiertelność', 'godmod "{nick}" -true', 'godmod "{nick}" -false'), T('Niewidzialność dla zombie', 'invisible "{nick}" -true', 'invisible "{nick}" -false'), T('Przechodzenie przez ściany', 'noclip "{nick}" -true', 'noclip "{nick}" -false'), B('Rola administratora', 'setaccesslevel "{nick}" admin'), { t: 'Daj przedmiot', k: 'text', c: 'additem "{nick}" "{v}" 1', placeholder: 'np. Base.Axe' }, { t: 'Doświadczenie stolarki', k: 'number', c: 'addxp "{nick}" Woodwork={v}', v: 5 }] },
    { title: 'Świat', items: [B('Deszcz – start', 'startrain'), B('Deszcz – stop', 'stoprain'), B('Helikopter', 'chopper'), N('Horda zombie', 'createhorde {v}', 20), { t: 'Ogłoszenie', k: 'text', c: 'servermsg "{v}"', placeholder: 'Restart za 5 minut' }] },
  ] },
  subnautica: { exec: { mode: 'console', open: 'shift+enter', close: false }, intro: 'Najpierw włącz konsolę w grze: F3 i odznacz „Disable Console”. CodeManager otwiera ją skrótem Shift+Enter.', sections: [
    { title: 'Gracz', items: [T('Bez obrażeń', 'nodamage'), T('Bez potrzeby tlenu', 'nooxygen'), T('Bez głodu i pragnienia', 'nosurvival'), T('Budowanie bez surowców', 'nocost'), T('Szybkie budowanie', 'fastbuild')] },
    { title: 'Zasoby', items: [N('Tytan', 'item titanium {v}', 10), N('Miedź', 'item copper {v}', 10), B('Seaglide', 'item seaglide 1'), B('Odblokuj wszystkie plany', 'unlockall'), { t: 'Dowolny przedmiot', k: 'text', c: 'item {v} 1', placeholder: 'np. lithium' }] },
    { title: 'Świat', items: [S('Pora dnia', 'daynight {v}', 0, 1, 0.5, { step: 0.05 })] },
  ] },
  factorio: { exec: { mode: 'console', open: 'grave', close: false }, intro: 'Polecenia /c wyłączają osiągnięcia w tym zapisie. Pierwsze polecenie gra każe potwierdzić – użyj opcji drugi raz.', sections: [
    { title: 'Gracz', items: [T('Tryb oszusta (darmowe wytwarzanie)', '/c game.player.cheat_mode = true', '/c game.player.cheat_mode = false'), S('Szybkość biegu', '/c game.player.character_running_speed_modifier = {v}', 0, 5, 1, { step: 0.5 }), S('Szybkość ręcznego wytwarzania', '/c game.player.force.manual_crafting_speed_modifier = {v}', 0, 20, 5)] },
    { title: 'Zasoby', items: [N('Płyty żelaza', '/c game.player.insert{name="iron-plate", count={v}}', 200), N('Płyty miedzi', '/c game.player.insert{name="copper-plate", count={v}}', 200), B('Odblokuj całe badania', '/c game.player.force.research_all_technologies()'), B('Edytor mapy', '/editor')] },
    { title: 'Świat', items: [S('Prędkość gry', '/c game.speed = {v}', 0.25, 10, 1, { step: 0.25, u: '×' })] },
  ] },
  hoi4: { exec: { mode: 'console', open: 'grave' }, intro: 'Konsola nie działa w trybie Ironman.', sections: [
    { title: 'Państwo', items: [T('Natychmiastowa budowa', 'ic'), T('Badanie jednym kliknięciem', 'research_on_icon_click'), N('Siła polityczna', 'pp {v}', 500), N('Rezerwy ludzkie', 'manpower {v}', 1000000), { t: 'Graj innym państwem', k: 'text', c: 'tag {v}', placeholder: 'np. GER' }] },
    { title: 'Świat', items: [T('AI nic nie robi', 'ai')] },
  ] },
  dst: { exec: { mode: 'console', open: 'grave', close: false }, intro: 'Na serwerze z innymi graczami polecenia działają tylko dla administratora.', sections: [
    { title: 'Gracz', items: [T('Nieśmiertelność', 'c_godmode()'), T('Darmowe wytwarzanie', 'c_freecrafting()'), S('Szybkość ruchu', 'c_speedmult({v})', 1, 5, 2, { step: 0.5 })] },
    { title: 'Zasoby', items: [N('Złoto', 'c_give("goldnugget", {v})', 40), N('Drewno', 'c_give("log", {v})', 40), { t: 'Dowolny przedmiot', k: 'text', c: 'c_give("{v}", 10)', placeholder: 'np. cutgrass' }] },
    { title: 'Świat', items: [B('Pomiń dzień', 'c_skip(1)'), B('Odkryj mapę', 'TheWorld.minimap.MiniMap:ShowArea(0, 0, 0, 10000)')] },
  ] },
  garrysmod: { exec: { mode: 'console', open: 'grave' }, server: ['garrysmod'], intro: 'Konsola: ~ (włącz w Opcjach → Zaawansowane). Najpierw włącz kody.', sections: [
    { title: 'Najpierw', items: [{ ...B('Włącz kody', 'sv_cheats 1'), srv: ['garrysmod'] }] },
    { title: 'Gracz', items: [T('Nieśmiertelność', 'god'), T('Nie umrzesz (obrażenia działają)', 'buddha'), T('Przenikanie przez ściany', 'noclip'), B('Cała broń', 'impulse 101')] },
    { title: 'Świat', items: [S('Prędkość gry', 'host_timescale {v}', 0.1, 5, 1, { step: 0.1, u: '×' }), { ...S('Grawitacja', 'sv_gravity {v}', 0, 1200, 600, { step: 50 }), srv: ['garrysmod'] }, { t: 'Zmień mapę', k: 'text', c: 'changelevel {v}', placeholder: 'gm_construct', srv: ['garrysmod'] }] },
  ] },
  l4d2: { exec: { mode: 'console', open: 'grave' }, server: ['l4d2'], intro: 'Konsola: ~ (włącz w Opcjach). Najpierw włącz kody.', sections: [
    { title: 'Najpierw', items: [{ ...B('Włącz kody', 'sv_cheats 1'), srv: ['l4d2'] }] },
    { title: 'Gracz', items: [T('Nieśmiertelność', 'god 1', 'god 0'), T('Przenikanie przez ściany', 'noclip'), B('Ulecz', 'give health'), B('Strzelba automatyczna', 'give autoshotgun'), B('Karabin M16', 'give rifle')] },
    { title: 'Świat', items: [T('Zatrzymaj hordy (reżyser AI)', 'director_stop', 'director_start'), B('Przywołaj Tanka', 'z_spawn tank'), S('Prędkość gry', 'host_timescale {v}', 0.1, 3, 1, { step: 0.1, u: '×' })] },
  ] },
  ets2: { exec: { mode: 'console', open: 'grave' }, toggles: ['scsConsole'], intro: 'Najpierw włącz konsolę przełącznikiem i uruchom grę ponownie.', sections: [
    { title: 'Świat', items: [S('Godzina', 'g_set_time {v}', 0, 23, 12, { u: ':00' }), T('Bez ruchu ulicznego', 'g_traffic 0', 'g_traffic 1'), S('Prędkość symulacji', 'warp {v}', 1, 10, 1, { u: '×' })] },
  ] },
  stardew: { intro: 'Stardew Valley nie ma konsoli w grze – kody wpisuje się w oknie SMAPI. Najwygodniej zainstalować menu cheatów.', sections: [
    { title: 'Mody-trainery', items: [{ t: 'CJB Cheats Menu', d: 'Menu cheatów pod klawiszem P.', q: 'CJB Cheats Menu', src: 'nexus' }, { t: 'CJB Item Spawner', d: 'Dowolny przedmiot pod klawiszem I.', q: 'CJB Item Spawner', src: 'nexus' }] },
    { title: 'Konsola SMAPI (do skopiowania)', items: [{ t: 'Pieniądze', c: 'player_setmoney 99999', copy: true }, { t: 'Diamenty', c: 'player_add name "Diamond" 10', copy: true }, { t: 'Zatrzymaj czas', c: 'world_freezetime 1', copy: true }, { t: 'Godzina 6:00', c: 'world_settime 0600', copy: true }] },
  ] },
  rimworld: { toggles: ['rimworldDev'], intro: 'Tryb deweloperski daje menu z cheatami (tryb Boga, natychmiastowe budowanie, przedmioty).', sections: [
    { title: 'Mody-trainery', items: [{ t: 'Character Editor', d: 'Edycja kolonistów, umiejętności i cech.', q: 'Character Editor' }] },
  ] },
  terraria: { intro: 'Terraria nie ma konsoli. Tryb Podróży w grze daje powielanie przedmiotów i nieśmiertelność, a pełne trainery to mody tModLoadera.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Cheat Sheet', d: 'Przedmioty, NPC i narzędzia.', q: 'Cheat Sheet' }, { t: "HERO's Mod", d: 'Panel administratora: przedmioty, czas, pogoda, nieśmiertelność.', q: "HERO's Mod" }] }] },
  mysummercar: { intro: 'Trainery do My Summer Car działają przez MSCLoader.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Developer Toolset', d: 'Teleport, pieniądze, statystyki i naprawa auta.', q: 'Developer Toolset', src: 'nexus' }] }] },
  hollowknight: { intro: 'Trainery do Hollow Knight działają przez Modding API.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Debug Mod', d: 'Nieśmiertelność, przedmioty, umiejętności i teleport.', q: 'Debug Mod' }] }] },
  lethalcompany: { intro: 'Menu administratora jako mod z Thunderstore. Używaj w grze z osobami, które się zgadzają.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Imperium', d: 'Przedmioty, potwory, pogoda, nieśmiertelność.', q: 'Imperium', src: 'thunderstore' }] }] },
  theforest: { intro: 'Konsolę The Forest włącza się wpisaniem „developermodeon” w menu głównym, potem w grze F1.', sections: [{ title: 'Kody (do skopiowania)', items: [{ t: 'Włącz konsolę (w menu głównym)', c: 'developermodeon', copy: true }, { t: 'Nieśmiertelność', c: 'godmode on', copy: true }, { t: 'Budowanie bez surowców', c: 'buildhack on', copy: true }, { t: 'Nieskończone przedmioty', c: 'itemhack on', copy: true }] }] },
  citiesskylines: { intro: 'Cities: Skylines ma wbudowane „mody” z nieograniczonymi pieniędzmi i odblokowanymi budynkami – włączysz je w menu Treści przed nową grą.', sections: [] },
  stormworks: { intro: 'W Stormworks nieograniczone pieniądze i paliwo włączysz w ustawieniach nowej gry (tryb własny).', sections: [] },
};
G.ats = { ...G.ets2 };
G.l4d = { ...G.l4d2, server: [] };
G.subnauticabz = { ...G.subnautica };

// gry sieciowe z ochroną przed oszustami – trainer celowo niedostępny
const BLOCKED = ['amongus', 'phasmophobia', 'hellletloose', 'squad', 'insurgencysandstorm', 'payday3', 'readyornot'];
// gry z modami na Thunderstore / BepInEx / MelonLoader – wyszukiwanie menu cheatów
const UNITY_MODS = ['repo', 'contentwarning', 'schedule1', 'cms2021', 'sotf', 'peopleplayground', 'mygarage', 'monbazou', 'thelongdrive', 'derailvalley', 'brickrigs', 'scrapmechanic', 'raft', 'mywintercar'];

module.exports = { G, BLOCKED, UNITY_MODS };
