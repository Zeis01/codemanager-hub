// Dane wtyczki „Trainer i kody”: kody konsoli, kody oszustw, tryby deweloperskie i mody-trainery dla gier w CodeManagerze.
// Pozycja: { t: tytuł, d: opis, c: kod do wpisania, srv: typy serwerów CodeManagera, q: wyszukiwanie moda, src: serwis, link }
'use strict';

const BETH = (money, extra = []) => [
  { title: 'Podstawowe', note: 'Konsola: klawisz ~ (tylda) albo ` w grze. Kody wyłączają osiągnięcia Steam w tej sesji.', items: [
    { t: 'Nieśmiertelność', d: 'Brak obrażeń, nieskończona wytrzymałość i magia.', c: 'tgm' },
    { t: 'Przechodzenie przez ściany', d: 'Latanie i przenikanie przez obiekty.', c: 'tcl' },
    { t: 'Wolna kamera', c: 'tfc' },
    { t: 'Ukryj interfejs', d: 'Do zrzutów ekranu.', c: 'tm' },
    { t: 'Pieniądze', d: money.d, c: `player.additem 0000000f ${money.n}` },
    { t: 'Udźwig', d: 'Nieograniczony ekwipunek.', c: 'player.setav carryweight 9999' },
    { t: 'Szybszy ruch', c: 'player.setav speedmult 200' },
    { t: 'Awans o poziom', c: 'player.advlevel' },
    { t: 'Otwórz zamek', d: 'Najpierw kliknij drzwi/skrzynię w konsoli.', c: 'unlock' },
    { t: 'Szukaj ID przedmiotu', d: 'Wyświetla ID do użycia w player.additem.', c: 'help "żelazny miecz" 4' },
    ...extra,
  ] },
];

module.exports = {
  skyrimse: { intro: 'Kody konsoli Skyrima. Działają w Special i Anniversary Edition.', sections: [
    ...BETH({ d: '1000 sztuk złota.', n: 1000 }, [
      { t: 'Dusze smoków', c: 'player.modav dragonsouls 10' },
      { t: 'Umiejętność +', d: 'Zamień smithing na inną umiejętność (onehanded, destruction, sneak…).', c: 'player.advskill smithing 1000' },
      { t: 'Zmień wygląd postaci', d: 'Zapisz grę przed użyciem.', c: 'showracemenu' },
      { t: 'Pokój testowy ze wszystkimi przedmiotami', c: 'coc qasmoke' },
      { t: 'Ożyw wybraną postać', c: 'resurrect' },
    ]),
    { title: 'Mody-trainery', items: [{ t: 'Menu cheatów w grze (Cheat Room / AddItemMenu)', d: 'Menu z przedmiotami, zaklęciami i ustawieniami bez wpisywania kodów.', q: 'additem menu', src: 'nexus' }] },
  ] },
  fallout4: { intro: 'Kody konsoli Fallouta 4.', sections: [
    ...BETH({ d: '1000 kapsli.', n: 1000 }, [
      { t: 'Wytrychy', c: 'player.additem 0000000a 100' },
      { t: 'Stymulanty', c: 'player.additem 00023736 50' },
      { t: 'Rdzenie fuzyjne', c: 'player.additem 00075fe4 10' },
      { t: 'Wszystkie znaczniki na mapie', c: 'tmm 1' },
      { t: 'Zmień wygląd postaci', c: 'showlooksmenu player 1' },
      { t: 'Punkty akcji', c: 'player.setav actionpoints 9999' },
    ]),
    { title: 'Mody-trainery', items: [{ t: 'Cheat Terminal', d: 'Terminal w Pip-Boyu z przedmiotami, perkami i ustawieniami.', q: 'Cheat Terminal', src: 'nexus' }] },
  ] },
  witcher3: { intro: 'Wiedźmin 3 ma ukrytą konsolę deweloperską. Włącz ją przełącznikiem poniżej, potem w grze naciśnij ~ (albo F2).', toggles: ['witcherConsole'], sections: [
    { title: 'Kody konsoli', items: [
      { t: 'Nieśmiertelność', c: 'god' }, { t: 'Pieniądze', d: '10 000 koron.', c: 'addmoney(10000)' }, { t: 'Doświadczenie', c: 'addexp(5000)' }, { t: 'Ustaw poziom', c: 'setlevel(30)' },
      { t: 'Wylecz Geralta', c: 'healme' }, { t: 'Zabij wrogów w pobliżu', c: 'killall' }, { t: 'Płotka bez zmęczenia', c: 'staminapony' },
      { t: 'Wszystkie drogowskazy', d: 'Odblokowuje szybką podróż.', c: 'ShowAllFT(1)' }, { t: 'Pogoda: słońce', c: 'changeweather(WT_Clear)' }, { t: 'Reset umiejętności', c: 'cleardevelop' },
      { t: 'Miecz Aerondight', c: "additem('Aerondight EP2')" },
    ] },
  ] },
  cyberpunk2077: { intro: 'Kody wpisuje się w konsoli Cyber Engine Tweaks (CET). Najpierw zainstaluj CET, w grze otwórz nakładkę klawiszem ustawionym przy pierwszym uruchomieniu.', sections: [
    { title: 'Wymagane', items: [{ t: 'Cyber Engine Tweaks', d: 'Konsola i nakładka dla modów.', q: 'Cyber Engine Tweaks', src: 'nexus' }] },
    { title: 'Kody (konsola CET)', items: [
      { t: 'Pieniądze', d: '100 000 eurodolarów.', c: 'Game.AddToInventory("Items.money", 100000)' },
      { t: 'Poziom', c: 'Game.SetLevel("Level", 50, 1)' }, { t: 'Reputacja', c: 'Game.SetLevel("StreetCred", 50, 1)' },
      { t: 'Punkty atrybutów', c: 'Game.AddDevelopmentPoints("Primary", 5)' }, { t: 'Punkty atutów', c: 'Game.AddDevelopmentPoints("Secondary", 5)' },
      { t: 'Pogoda: słońce', c: 'Game.GetWeatherSystem():SetWeather("24h_weather_sunny", 0, 5)' },
    ] },
    { title: 'Mody-trainery', items: [{ t: 'Simple Menu', d: 'Menu cheatów (nieśmiertelność, przedmioty, teleport) w nakładce CET.', q: 'Simple Menu', src: 'nexus' }] },
  ] },
  gta5: { intro: 'Kody tylko do trybu fabularnego – wpisz je na klawiaturze w czasie gry albo wybierz numer w telefonie (1-999-…).', warning: 'W GTA Online nie używaj kodów ani trainerów – grozi to banem konta.', sections: [
    { title: 'Postać', items: [
      { t: 'Nieśmiertelność (5 min)', c: 'PAINKILLER' }, { t: 'Zdrowie i pancerz', c: 'TURTLE' }, { t: 'Broń i amunicja', c: 'TOOLUP' },
      { t: 'Obniż poziom poszukiwania', c: 'LAWYERUP' }, { t: 'Podnieś poziom poszukiwania', c: 'FUGITIVE' }, { t: 'Superskok', c: 'HOPTOIT' },
      { t: 'Szybki bieg', c: 'CATCHME' }, { t: 'Szybkie pływanie', c: 'GOTGILLS' }, { t: 'Spowolnione celowanie', c: 'DEADEYE' }, { t: 'Spadochron', c: 'SKYDIVE' },
    ] },
    { title: 'Pojazdy', items: [
      { t: 'Helikopter Buzzard', c: 'BUZZOFF' }, { t: 'Motocykl PCJ-600', c: 'ROCKET' }, { t: 'Samochód Comet', c: 'COMET' }, { t: 'Rapid GT', c: 'RAPIDGT' },
      { t: 'Samolot kaskaderski', c: 'BARNSTORM' }, { t: 'Rower BMX', c: 'BANDIT' }, { t: 'Limuzyna', c: 'VINEWOOD' }, { t: 'Śliskie drogi', c: 'SNOWDAY' },
    ] },
    { title: 'Świat', items: [{ t: 'Zmień pogodę', c: 'MAKEITRAIN' }, { t: 'Zwolnione tempo', c: 'SLOWMO' }, { t: 'Opadanie z nieba', c: 'SKYFALL' }] },
    { title: 'Mody-trainery', items: [{ t: 'Menyoo PC', d: 'Rozbudowany trainer do trybu fabularnego (wymaga Script Hook V).', link: 'https://www.gta5-mods.com/scripts/menyoo-pc-sp' }, { t: 'Simple Trainer for GTA V', link: 'https://www.gta5-mods.com/scripts/simple-trainer-for-gtav' }] },
  ] },
  gtasa: { intro: 'Kody wpisz na klawiaturze w czasie gry.', sections: [{ title: 'Kody', items: [
    { t: 'Zdrowie, pancerz i 250 000 $', c: 'HESOYAM' }, { t: 'Nieskończone zdrowie', c: 'BAGUVIX' }, { t: 'Bez poszukiwania', c: 'AEZAKMI' }, { t: 'Nieskończona amunicja', c: 'FULLCLIP' },
    { t: 'Broń – zestaw 1', c: 'LXGIWYL' }, { t: 'Broń – zestaw 2', c: 'PROFESSIONALSKIT' }, { t: 'Broń – zestaw 3', c: 'UZUMYMW' }, { t: 'Plecak odrzutowy', c: 'ROCKETMAN' },
    { t: 'Czołg Rhino', c: 'AIWPRTON' }, { t: 'Wysadź wszystkie auta', c: 'CPKTNWT' },
  ] }] },
  gta4: { intro: 'Wybierz numer w telefonie Nico.', sections: [{ title: 'Kody (telefon)', items: [
    { t: 'Zdrowie i pancerz', c: '482-555-0100' }, { t: 'Broń – zestaw 1', c: '486-555-0150' }, { t: 'Broń – zestaw 2', c: '486-555-0100' },
    { t: 'Usuń poszukiwanie', c: '267-555-0100' }, { t: 'Podnieś poszukiwanie', c: '267-555-0150' }, { t: 'Helikopter Annihilator', c: '359-555-0100' },
  ] }] },
  minecraft: { intro: 'Polecenia czatu (świat z włączonymi kodami) albo konsoli serwera. Na serwerze CodeManagera wyślesz je przyciskiem „Na serwer”.', sections: [
    { title: 'Tryb i świat', items: [
      { t: 'Tryb kreatywny', c: '/gamemode creative @p', srv: ['minecraft'] }, { t: 'Tryb przetrwania', c: '/gamemode survival @p', srv: ['minecraft'] },
      { t: 'Dzień', c: '/time set day', srv: ['minecraft'] }, { t: 'Bez deszczu', c: '/weather clear', srv: ['minecraft'] },
      { t: 'Zatrzymaj cykl dnia', c: '/gamerule doDaylightCycle false', srv: ['minecraft'] }, { t: 'Zachowaj ekwipunek po śmierci', c: '/gamerule keepInventory true', srv: ['minecraft'] },
      { t: 'Pokojowy poziom trudności', c: '/difficulty peaceful', srv: ['minecraft'] },
    ] },
    { title: 'Gracz', items: [
      { t: 'Diamenty', c: '/give @p minecraft:diamond 64', srv: ['minecraft'] }, { t: 'Doświadczenie', c: '/xp add @p 30 levels', srv: ['minecraft'] },
      { t: 'Widzenie w ciemności', c: '/effect give @p minecraft:night_vision 99999 0 true', srv: ['minecraft'] }, { t: 'Regeneracja', c: '/effect give @p minecraft:regeneration 600 2', srv: ['minecraft'] },
      { t: 'Ulecz', c: '/effect give @p minecraft:instant_health 1 10', srv: ['minecraft'] }, { t: 'Znajdź wioskę', c: '/locate structure minecraft:village_plains' },
    ] },
  ] },
  valheim: null,
  terraria: { intro: 'Terraria nie ma konsoli. Trainery to mody tModLoadera. Tryb Podróży (Journey) w grze daje też powielanie przedmiotów i nieśmiertelność.', sections: [
    { title: 'Mody-trainery', items: [{ t: 'Cheat Sheet', d: 'Przeglądarka przedmiotów, NPC i narzędzia.', q: 'Cheat Sheet' }, { t: "HERO's Mod", d: 'Panel administratora: przedmioty, czas, pogoda, nieśmiertelność.', q: "HERO's Mod" }] },
  ] },
  stardew: { intro: 'Kody wpisuje się w oknie konsoli SMAPI (otwiera się razem z grą). Wygodniej jest użyć moda z menu.', sections: [
    { title: 'Mody-trainery', items: [{ t: 'CJB Cheats Menu', d: 'Menu cheatów pod klawiszem P.', q: 'CJB Cheats Menu', src: 'nexus' }, { t: 'CJB Item Spawner', d: 'Dowolny przedmiot pod klawiszem I.', q: 'CJB Item Spawner', src: 'nexus' }] },
    { title: 'Konsola SMAPI', items: [
      { t: 'Pieniądze', c: 'player_setmoney 99999' }, { t: 'Diamenty', c: 'player_add name "Diamond" 10' }, { t: 'Godzina 6:00', c: 'world_settime 0600' },
      { t: 'Zatrzymaj czas', c: 'world_freezetime 1' }, { t: 'Poziom rolnictwa', c: 'player_setlevel farming 10' }, { t: 'Pełna energia', c: 'player_setstamina 270' },
    ] },
  ] },
  rimworld: { intro: 'Tryb deweloperski RimWorlda daje menu z cheatami (natychmiastowe budowanie, przedmioty, tryb Boga). Włącz go przełącznikiem albo w grze: Opcje → Tryb deweloperski.', toggles: ['rimworldDev'], sections: [
    { title: 'Po włączeniu trybu deweloperskiego', items: [
      { t: 'Tryb Boga', d: 'Ikona na górnym pasku – budowanie bez materiałów i natychmiast.' }, { t: 'Akcje deweloperskie', d: 'Ikona narzędzi: przedmioty, zdarzenia, leczenie, pogoda.' },
    ] },
    { title: 'Mody-trainery', items: [{ t: 'Character Editor', d: 'Edycja kolonistów, umiejętności i cech.', q: 'Character Editor' }] },
  ] },
  sevendays: { intro: 'Konsola: F1. Na serwerze CodeManagera część poleceń wyślesz przyciskiem „Na serwer”.', sections: [{ title: 'Kody', items: [
    { t: 'Tryb debugowania', d: 'Nieśmiertelność i latanie (H, Q/Z).', c: 'dm' }, { t: 'Menu kreatywne', d: 'Wszystkie przedmioty pod klawiszem U.', c: 'cm' },
    { t: 'Doświadczenie', c: 'giveselfxp 10000' }, { t: 'Dzień', c: 'settime day', srv: ['sevendays'] }, { t: 'Zrzut zaopatrzenia', c: 'spawnairdrop', srv: ['sevendays'] },
    { t: 'Zabij wszystkich wrogów', c: 'killall', srv: ['sevendays'] },
  ] }] },
  projectzomboid: { intro: 'Polecenia administratora – na serwerze CodeManagera wyślesz je przyciskiem „Na serwer”. Zamień „nick” na nazwę gracza. W grze jednoosobowej uruchom grę z opcją -debug (menu debugowania).', sections: [{ title: 'Polecenia serwera', items: [
    { t: 'Nieśmiertelność', c: 'godmod "nick"', srv: ['projectzomboid'] }, { t: 'Niewidzialność dla zombie', c: 'invisible "nick"', srv: ['projectzomboid'] },
    { t: 'Przechodzenie przez ściany', c: 'noclip "nick"', srv: ['projectzomboid'] }, { t: 'Daj przedmiot', c: 'additem "nick" "Base.Axe" 1', srv: ['projectzomboid'] },
    { t: 'Doświadczenie', c: 'addxp "nick" Woodwork=5', srv: ['projectzomboid'] }, { t: 'Rola administratora', c: 'setaccesslevel "nick" admin', srv: ['projectzomboid'] },
    { t: 'Deszcz – start', c: 'startrain', srv: ['projectzomboid'] }, { t: 'Deszcz – stop', c: 'stoprain', srv: ['projectzomboid'] }, { t: 'Helikopter', c: 'chopper', srv: ['projectzomboid'] },
    { t: 'Ogłoszenie', c: 'servermsg "Restart za 5 minut"', srv: ['projectzomboid'] },
  ] }] },
  subnautica: { intro: 'Konsola: najpierw F3 i odznacz „Disable Console”, potem Shift+Enter. W trybie przetrwania kody wyłączają osiągnięcia.', sections: [{ title: 'Kody', items: [
    { t: 'Budowanie bez surowców', c: 'nocost' }, { t: 'Szybkie budowanie', c: 'fastbuild' }, { t: 'Bez obrażeń', c: 'nodamage' }, { t: 'Bez potrzeby tlenu', c: 'nooxygen' },
    { t: 'Bez głodu i pragnienia', c: 'nosurvival' }, { t: 'Odblokuj wszystkie plany', c: 'unlockall' }, { t: 'Tytan', c: 'item titanium 10' }, { t: 'Seaglide', c: 'item seaglide 1' },
    { t: 'Południe', c: 'daynight 0.5' },
  ] }] },
  factorio: { intro: 'Konsola: ~ (tylda). Polecenia /c wyłączają osiągnięcia w tym zapisie.', warning: 'Po pierwszym poleceniu /c gra pyta o potwierdzenie – wpisz je drugi raz.', sections: [{ title: 'Polecenia', items: [
    { t: 'Edytor mapy', d: 'Tryb edytora z dowolnymi przedmiotami.', c: '/editor' },
    { t: 'Płyty żelaza', c: '/c game.player.insert{name="iron-plate", count=200}' }, { t: 'Odblokuj całe badania', c: '/c game.player.force.research_all_technologies()' },
    { t: 'Szybszy bieg', c: '/c game.player.character_running_speed_modifier = 2' }, { t: 'Szybsze ręczne wytwarzanie', c: '/c game.player.force.manual_crafting_speed_modifier = 10' },
  ] }] },
  hoi4: { intro: 'Konsola: ~ (tylda). Nie działa w trybie Ironman.', sections: [{ title: 'Kody', items: [
    { t: 'Natychmiastowa budowa', c: 'ic' }, { t: 'Badanie jednym kliknięciem', c: 'research_on_icon_click' }, { t: 'Siła polityczna', c: 'pp 500' },
    { t: 'Rezerwy ludzkie', c: 'manpower 1000000' }, { t: 'Graj innym państwem', c: 'tag GER' }, { t: 'AI nic nie robi', c: 'ai' },
  ] }] },
  dst: { intro: 'Konsola: ~ (tylda). Na serwerze z innymi graczami polecenia działają tylko dla administratora.', sections: [{ title: 'Kody', items: [
    { t: 'Nieśmiertelność', c: 'c_godmode()' }, { t: 'Darmowe wytwarzanie', c: 'c_freecrafting()' }, { t: 'Złoto', c: 'c_give("goldnugget", 40)' }, { t: 'Szybszy ruch', c: 'c_speedmult(3)' },
    { t: 'Pomiń dzień', c: 'c_skip(1)' }, { t: 'Odkryj mapę', c: 'TheWorld.minimap.MiniMap:ShowArea(0, 0, 0, 10000)' },
  ] }] },
  garrysmod: { intro: 'Konsola: ~ (włącz w Opcjach → Zaawansowane). Na serwerze polecenia sv_ wymagają uprawnień administratora.', sections: [{ title: 'Polecenia', items: [
    { t: 'Włącz kody', c: 'sv_cheats 1', srv: ['garrysmod'] }, { t: 'Nieśmiertelność', c: 'god' }, { t: 'Nie umrzesz (obrażenia działają)', c: 'buddha' },
    { t: 'Przechodzenie przez ściany', c: 'noclip' }, { t: 'Cała broń', c: 'impulse 101' }, { t: 'Zmień mapę', c: 'changelevel gm_construct', srv: ['garrysmod'] },
  ] }] },
  l4d2: { intro: 'Konsola: ~ (włącz w Opcjach → Klawiatura → Zaawansowane). Działa na własnym serwerze albo w grze lokalnej.', sections: [{ title: 'Polecenia', items: [
    { t: 'Włącz kody', c: 'sv_cheats 1', srv: ['l4d2'] }, { t: 'Nieśmiertelność', c: 'god 1', srv: ['l4d2'] }, { t: 'Ulecz', c: 'give health' }, { t: 'Strzelba', c: 'give autoshotgun' },
    { t: 'Przywołaj Tanka', c: 'z_spawn tank' }, { t: 'Zatrzymaj hordy (reżyser AI)', c: 'director_stop', srv: ['l4d2'] }, { t: 'Przechodzenie przez ściany', c: 'noclip' },
  ] }] },
  ets2: { intro: 'Po włączeniu konsoli otwierasz ją klawiszem ~ (tylda).', toggles: ['scsConsole'], sections: [{ title: 'Polecenia', items: [
    { t: 'Godzina 12:00', c: 'g_set_time 12' }, { t: 'Bez ruchu ulicznego', c: 'g_traffic 0' }, { t: 'Przyspiesz czas symulacji', c: 'warp 2' }, { t: 'Normalny czas', c: 'warp 1' },
  ] }] },
  ats: null,
  mysummercar: { intro: 'Trainery do My Summer Car działają przez MSCLoader.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Developer Toolset', d: 'Teleport, pieniądze, statystyki i naprawa auta.', q: 'Developer Toolset', src: 'nexus' }] }] },
  hollowknight: { intro: 'Trainery do Hollow Knight działają przez Modding API.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Debug Mod', d: 'Nieśmiertelność, przedmioty, umiejętności i teleport.', q: 'Debug Mod' }] }] },
  lethalcompany: { intro: 'Menu administratora jako mod z Thunderstore (BepInEx). Używaj tylko w grze z osobami, które się zgadzają.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Imperium', d: 'Menu dla twórców: przedmioty, potwory, pogoda, nieśmiertelność.', q: 'Imperium', src: 'thunderstore' }] }] },
};

// gry z tą samą treścią
module.exports.ats = { ...module.exports.ets2 };
// Valheim: konsola wymaga opcji uruchamiania -console
module.exports.valheim = { intro: 'Konsola: F5. Jeśli się nie otwiera, dodaj -console w Steam → Valheim → Właściwości → Opcje uruchamiania. Najpierw wpisz devcommands.', sections: [{ title: 'Kody', items: [
  { t: 'Włącz kody', c: 'devcommands' }, { t: 'Nieśmiertelność', c: 'god' }, { t: 'Wrogowie cię nie widzą', c: 'ghost' }, { t: 'Latanie i darmowe budowanie', d: 'Potem Z – latanie, B – budowanie bez surowców.', c: 'debugmode' },
  { t: 'Ulecz', c: 'heal' }, { t: 'Odkryj mapę', c: 'exploremap' }, { t: 'Drewno', c: 'spawn Wood 50' }, { t: 'Umiejętność', c: 'raiseskill Swords 100' },
  { t: 'Pora dnia', c: 'tod 0.5' }, { t: 'Zabij wrogów w pobliżu', c: 'killall' },
] }] };
// gry na BepInEx / MelonLoader bez własnej listy – wyszukiwanie menu cheatów
for (const id of ['repo', 'contentwarning', 'schedule1', 'cms2021', 'sotf', 'peopleplayground']) module.exports[id] = { intro: 'Trainery do tej gry to mody. Wyszukaj menu cheatów i zainstaluj je jak zwykły mod.', sections: [{ title: 'Mody-trainery', items: [{ t: 'Menu cheatów', q: 'cheat menu' }, { t: 'Trainer', q: 'trainer' }] }] };
