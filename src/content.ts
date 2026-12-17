export type Lang = 'pl' | 'en';

export const SITE = 'https://vxh.pl';
export const TOOL_URL = {
  faceit: 'https://faceitbanner.vxh.pl/',
  faceitDocs: 'https://faceitbanner.vxh.pl/docs/',
  lol: 'https://lolbanner.vxh.pl/',
  overlays: 'https://overlays.vxh.pl/',
  overlaysGuide: 'https://overlays.vxh.pl/docs/obs',
  overlaysGuideEn: 'https://overlays.vxh.pl/en/docs/obs',
  overlaysRepo: 'https://github.com/skullboypl/Overlays-VXH',
  livedelay:'https://livedelay.vxh.pl/',
  livedelayEn: 'https://livedelay.vxh.pl/en/',
  livedelayApp: 'https://livedelay.vxh.pl/opoznienie-bez-obs/',
  livedelayAppEn: 'https://livedelay.vxh.pl/en/stream-delay-without-obs/',
  livedelayRepo: 'https://github.com/skullboypl/livedelay-obs',
  livedelayAppRepo: 'https://github.com/skullboypl/livedelay-standalone-app',
  livedelayDownload: 'https://github.com/skullboypl/livedelay-obs/releases/latest',
  livedelayAppDownload: 'https://github.com/skullboypl/livedelay-standalone-app/releases/latest',
  intmouse: 'https://intmouse.vxh.pl/',
  intmouseRepo: 'https://github.com/skullboypl/intmouse',
  intmouseDownload: 'https://github.com/skullboypl/intmouse/releases/latest',
  pliki: 'https://pliki.vxh.pl/',
  plikiGuide: 'https://pliki.vxh.pl/pl/wyslij-plik-wifi',
  plikiGuideEn: 'https://pliki.vxh.pl/en/send-file-wifi',
  plikiRepo: 'https://github.com/skullboypl/pliki.vxh.pl',
  linki: 'https://linki.vxh.pl/',
  chat: 'https://chat.vxh.pl/',
  chatHow: 'https://chat.vxh.pl/pl/jak-dziala',
  chatHowEn: 'https://chat.vxh.pl/en/jak-dziala',
  chatRepo: 'https://github.com/skullboypl/private-room-chat',
  fpsblindtest: 'https://fpsblindtest.vxh.pl/',
  fpsblindtestEn: 'https://fpsblindtest.vxh.pl/en/',
  fpsblindtestAbout: 'https://fpsblindtest.vxh.pl/o-tescie-fps.html',
  fpsblindtestAboutEn: 'https://fpsblindtest.vxh.pl/en/about-fps-test.html',
} as const;

export const SMOOTHWIZARD = {
  url: 'https://smoothwizard.com/',
  logo: 'https://smoothwizard.com/wp-content/uploads/2023/12/SmoothWizard-Logo-e1701539638732.png',
  pl: { label: 'Polecamy:', sub: 'Zyskaj FPSy jednym kliknięciem', menu: 'Zwiększ swoje FPS', group: 'Polecamy' },
  en: { label: 'Recommended:', sub: 'Gain FPS with one click', menu: 'Boost your FPS', group: 'Recommended' },
} as const;

export const SKULLMEDIA = {
  url: 'https://uslugi.skullmedia.pl/',
  pl: { label: 'Polecamy:', menu: 'Zamów projekt IT', title: 'Zamów swój projekt IT', sub: 'Strony WWW, aplikacje web i mobile, overlaye i narzędzia na zamówienie', cta: 'Wyceń projekt' },
  en: { label: 'Recommended:', menu: 'Order an IT project', title: 'Order your IT project', sub: 'Websites, web and mobile apps, overlays and tools built to order', cta: 'Get a quote' },
} as const;

export const REPO = 'https://github.com/skullboypl/vxh-obs-overlay-hub';

export const LINKS = {
  services: 'https://uslugi.skullmedia.pl/',
  donate: 'https://donate.skullmedia.pl/',
  hub: 'https://linki.skullmedia.pl/',
  socials: [
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UCty2SOdhdkf8b5FbQFeBvkA' },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@skullboypl' },
    { id: 'twitch', label: 'Twitch', url: 'https://www.twitch.tv/skullboypl' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/skullboy_pl/' },
    { id: 'spotify', label: 'Spotify', url: 'https://open.spotify.com/artist/2PkMLa3mU4oIIMwsZFMuTq' },
    { id: 'discord', label: 'Discord', url: 'https://discord.skullmedia.pl/' },
    { id: 'github', label: 'GitHub', url: 'https://github.com/skullboypl' },
  ],
} as const;

export const PROMO = {
  pl: {
    title: 'Potrzebujesz strony, aplikacji albo własnego overlayu?',
    text: 'SkullMedia robi strony WWW, aplikacje web i mobile oraz narzędzia na zamówienie. Te generatory też stąd.',
    services: 'Zobacz usługi',
    donateTitle: 'Podoba Ci się VXH?',
    donateText: 'Narzędzia są darmowe. Jeśli Ci pomogły, możesz wesprzeć ich rozwój.',
    donate: 'Wesprzyj (Donate)',
    follow: 'Obserwuj',
    sideTitle: 'SkullMedia',
    sideText: 'Strony, aplikacje i overlaye na zamówienie.',
    donateShort: 'Donate',
  },
  en: {
    title: 'Need a website, an app or a custom overlay?',
    text: 'SkullMedia builds websites, web and mobile apps and custom tools on request. These generators come from there too.',
    services: 'See services',
    donateTitle: 'Like VXH?',
    donateText: 'The tools are free. If they helped you, you can support their development.',
    donate: 'Support (Donate)',
    follow: 'Follow',
    sideTitle: 'SkullMedia',
    sideText: 'Websites, apps and overlays on request.',
    donateShort: 'Donate',
  },
} as const;

export const FACEIT_SOLO = ['Prime', 'Showcase', 'Spotlight', 'Broadcast', 'Rail', 'Focus', 'Orbit', 'Halo', 'Pulse', 'Ticker', 'Slab', 'Gauge', 'Card', 'Reel', 'Ribbon', 'Tower', 'Dials', 'Marquee'];
export const FACEIT_VERSUS = ['Duel', 'Edge', 'Faceoff', 'Clash', 'Tug', 'Rivals', 'Tally', 'Overlay', 'Ladder', 'Matchup', 'Scoreboard', 'Cycle', 'Surge'];
export const LOL_LAYOUTS = ['Prime', 'Broadcast', 'Compact', 'Showcase', 'Split', 'Minimal', 'Tower', 'Scoreboard'];

export const LOL_LAYOUT_META = [
  { id: 'crest', name: 'Prime', size: '820 × 180', pl: 'Pełny profil ranked', en: 'Full ranked profile' },
  { id: 'lane', name: 'Broadcast', size: '980 × 130', pl: 'Pasek transmisyjny', en: 'Broadcast bar' },
  { id: 'compact', name: 'Compact', size: '620 × 140', pl: 'Obok kamerki', en: 'Next to your webcam' },
  { id: 'card', name: 'Showcase', size: '360 × 340', pl: 'Karta gracza', en: 'Player card' },
  { id: 'split', name: 'Split', size: '760 × 200', pl: 'Dwie strony rankingu', en: 'Two sides of the ranking' },
  { id: 'minimal', name: 'Minimal', size: '640 × 120', pl: 'Czysta typografia', en: 'Clean typography' },
  { id: 'tower', name: 'Tower', size: '290 × 420', pl: 'Układ pionowy', en: 'Vertical layout' },
  { id: 'scoreboard', name: 'Scoreboard', size: '820 × 210', pl: 'Wyniki na pierwszym planie', en: 'Results up front' },
] as const;

export type Faq = { q: string; a: string };
export type Section = { h2: string; p?: string[]; ul?: string[]; ol?: string[] };
export type Cta = { label: string; href: string };
export type PageId = 'home' | 'faceit' | 'faceitLayouts' | 'overlays' | 'lol' | 'lolLayouts' | 'livedelay' | 'intmouse' | 'pliki' | 'chat' | 'fpsblindtest' | 'obsGuide' | 'streamlabs' | 'browserSource' | 'faq' | 'about';
export type Kind = 'home' | 'article' | 'layouts' | 'faq' | 'about';

export type Page = {
  id: PageId;
  kind: Kind;
  title: string;
  description: string;
  h1: string;
  lead: string;
  eyebrow?: string;
  image?: string;
  cta?: Cta[];
  sections?: Section[];
  faq?: Faq[];
  related?: PageId[];
  app?: 'faceit' | 'lol';
  layoutGroups?: { name: string; items: string[]; tool: 'faceit' | 'lol' }[];
};

export const PATHS: Record<PageId, Record<Lang, string>> = {
  home: { pl: '', en: '' },
  faceit: { pl: 'faceit/', en: 'faceit/' },
  faceitLayouts: { pl: 'faceit/uklady/', en: 'faceit/layouts/' },
  overlays: { pl: 'overlays/', en: 'overlays/' },
  lol: { pl: 'lol/', en: 'lol/' },
  lolLayouts: { pl: 'lol/uklady/', en: 'lol/layouts/' },
  livedelay: { pl: 'livedelay/', en: 'livedelay/' },
  intmouse: { pl: 'intmouse/', en: 'intmouse/' },
  pliki: { pl: 'pliki/', en: 'pliki/' },
  chat: { pl: 'chat/', en: 'chat/' },
  fpsblindtest: { pl: 'fps-blind-test/', en: 'fps-blind-test/' },
  obsGuide: { pl: 'obs/jak-dodac-baner-do-obs/', en: 'obs/how-to-add-a-banner-to-obs/' },
  streamlabs: { pl: 'obs/streamlabs/', en: 'obs/streamlabs/' },
  browserSource: { pl: 'obs/browser-source-ustawienia/', en: 'obs/browser-source-settings/' },
  faq: { pl: 'faq/', en: 'faq/' },
  about: { pl: 'o-vxh/', en: 'about/' },
};

export const urlFor = (id: PageId, lang: Lang) => `/${lang === 'en' ? 'en/' : ''}${PATHS[id][lang]}`;

export const UI = {
  pl: {
    htmlLang: 'pl',
    tagline: 'Narzędzia i overlaye, które podkręcają Twój stream.',
    nav: { faceit: 'FACEIT Banner', overlays: 'Overlays', lol: 'LoL Banner', livedelay: 'Live Delay', intmouse: 'INTmouse', more: 'Inne narzędzia', obs: 'Poradniki OBS', faq: 'FAQ', about: 'O VXH' },
    langSwitch: 'EN',
    langSwitchLabel: 'English version',
    skip: 'Przejdź do treści',
    openTool: 'Otwórz generator',
    free: 'Darmowe',
    noAccount: 'Bez konta',
    noPlugins: 'Bez wtyczek',
    guides: 'Poradniki',
    relatedTitle: 'Zobacz też',
    faqTitle: 'Najczęstsze pytania',
    footerTools: 'Narzędzia',
    footerGuides: 'Poradniki',
    footerLegal: 'VXH to niezależny projekt społeczności. Nie jest powiązany z FACEIT ani z Riot Games i nie jest przez nie wspierany. FACEIT jest znakiem towarowym FACEIT Ltd. League of Legends jest znakiem towarowym Riot Games, Inc.',
    breadcrumbHome: 'VXH',
    layoutsCta: 'Wybierz układ w generatorze',
    solo: 'Układy solo',
    versus: 'Układy VERSUS',
  },
  en: {
    htmlLang: 'en',
    tagline: 'Tools and overlays that level up your stream.',
    nav: { faceit: 'FACEIT Banner', overlays: 'Overlays', lol: 'LoL Banner', livedelay: 'Live Delay', intmouse: 'INTmouse', more: 'More tools', obs: 'OBS guides', faq: 'FAQ', about: 'About VXH' },
    langSwitch: 'PL',
    langSwitchLabel: 'Wersja polska',
    skip: 'Skip to content',
    openTool: 'Open the generator',
    free: 'Free',
    noAccount: 'No account',
    noPlugins: 'No plugins',
    guides: 'Guides',
    relatedTitle: 'See also',
    faqTitle: 'Frequently asked questions',
    footerTools: 'Tools',
    footerGuides: 'Guides',
    footerLegal: 'VXH is an independent community project. It is not affiliated with or endorsed by FACEIT or Riot Games. FACEIT is a trademark of FACEIT Ltd. League of Legends is a trademark of Riot Games, Inc.',
    breadcrumbHome: 'VXH',
    layoutsCta: 'Pick a layout in the generator',
    solo: 'Solo layouts',
    versus: 'VERSUS layouts',
  },
} as const;

const faqObs = {
  pl: [
    { q: 'Jak dodać baner do OBS?', a: 'Dodaj źródło Browser (Przeglądarka), wklej link z generatora w polu URL i ustaw szerokość oraz wysokość takie, jak podaje generator. Nie potrzebujesz żadnych wtyczek.' },
    { q: 'Czy baner jest przezroczysty w OBS?', a: 'Tak. Widżet ma przezroczyste tło, a domyślny własny CSS źródła Browser w OBS go nie psuje. Nic nie musisz zmieniać.' },
    { q: 'Jaki rozmiar źródła Browser ustawić?', a: 'Taki, jaki pokazuje generator przy linku. Przy trybie AUTO w FACEIT Banner Studio baner dopasuje się do rozmiaru okna źródła.' },
  ],
  en: [
    { q: 'How do I add a banner to OBS?', a: 'Add a Browser source, paste the link from the generator into the URL field and set the width and height shown by the generator. No plugins are needed.' },
    { q: 'Is the banner transparent in OBS?', a: 'Yes. The widget has a transparent background and the default custom CSS of the OBS Browser source does not break it. You do not need to change anything.' },
    { q: 'What size should the Browser source be?', a: 'The size the generator shows next to the link. In AUTO mode in FACEIT Banner Studio the banner adapts to the size of the source window.' },
  ],
};

export const PAGES: Record<Lang, Record<PageId, Page>> = {
  pl: {
    home: {
      id: 'home',
      kind: 'home',
      title: 'VXH – Visual eXtras Hub | Overlaye i banery do OBS dla streamerów',
      description: 'VXH – Visual eXtras Hub: darmowe banery FACEIT i LoL, animowane overlaye do OBS, LiveDelay (delay bez reconnecta), INTmouse - jedna mysz na kilku PC, oraz pliki przez WiFi, czat E2E i FPS Blind Test.',
      h1: 'Visual eXtras Hub dla streamerów',
      lead: 'Animowane overlaye do OBS (ekrany startu, przerwy i końca, ramki na kamerkę, efekty i paski), banery FACEIT i LoL z ELO i rangą, LiveDelay - delay bez zrywania streamu, INTmouse - jedna mysz na kilku PC, a do tego pliki przez WiFi, prywatny czat E2E i FPS Blind Test. Wszystko za darmo, w przeglądarce, bez konta.',
      eyebrow: 'VXH · Visual eXtras Hub',
      image: '/img/hero-bg.png',
      cta: [{ label: 'Zobacz wszystkie narzędzia', href: '#narzedzia' }, { label: 'Overlaye do OBS', href: '/overlays/' }],
      sections: [
        {
          h2: 'Jak to działa',
          ol: [
            'Wybierz narzędzie: baner FACEIT, overlaye, baner rangi LoL, LiveDelay albo INTmouse.',
            'Przy banerach wpisz nick i skopiuj link do źródła Browser, przy overlayach ustaw wygląd na podglądzie i skopiuj link. Przy LiveDelay weź wtyczkę do OBS albo aplikację. Przy INTmouse pobierz program na oba PC.',
            'Dopasuj wygląd do sceny albo układ monitorów - banery, delay i współdzielone wejście działają od razu.',
          ],
        },
        {
          h2: 'Dlaczego VXH',
          ul: [
            'Banery i overlaye działają w przeglądarce, bez konta i bez wtyczek.',
            'LiveDelay to wtyczka OBS i osobna aplikacja: Arm → Activate → Cut, bez reconnecta, plus lokalny multistream.',
            'INTmouse łączy kilka PC w sieci: mysz, klawiatura, schowek i pliki lokalnie, bez chmury.',
            'Do tego pliki.vxh.pl (pliki przez WiFi bez chmury), chat.vxh.pl (prywatne pokoje E2E), linki.vxh.pl (strona z linkami dla twórców) i FPS Blind Test (czy widzisz różnicę 60 a 240 FPS).',
            'Po polsku i po angielsku, z dokumentacją i poradnikami krok po kroku.',
          ],
        },
      ],
      faq: faqObs.pl,
      related: ['intmouse', 'livedelay', 'obsGuide', 'browserSource'],
    },
    faceit: {
      id: 'faceit',
      kind: 'article',
      app: 'faceit',
      title: 'Baner FACEIT do OBS: ELO, level i statystyki CS2 na streamie',
      description: 'Darmowy generator banerów FACEIT do OBS i Streamlabs. 18 układów solo, 13 układów VERSUS, ELO na żywo, level, statystyki CS2 i animacje. Bez konta i wtyczek.',
      h1: 'Baner FACEIT do OBS',
      lead: 'FACEIT Banner Studio pokazuje na Twoim streamie level, ELO, zmianę ELO, wygrane, porażki i statystyki z ostatnich meczów CS2.',
      eyebrow: 'FACEIT Banner Studio',
      image: '/img/faceit-art.png',
      cta: [{ label: 'Otwórz generator FACEIT', href: TOOL_URL.faceit }, { label: 'Zobacz układy', href: '/faceit/uklady/' }],
      sections: [
        {
          h2: 'Co pokazuje baner FACEIT',
          ul: [
            'Level, ELO i zmianę ELO w bieżącej sesji.',
            'Wygrane i porażki oraz cztery wybrane statystyki z ostatnich meczów CS2.',
            'Ranking regionu i kraju, ikonę Challenger i znaczek weryfikacji.',
            'Pasek postępu ELO do następnego levelu.',
          ],
        },
        {
          h2: 'Układy solo i tryb VERSUS',
          p: [
            'Wygląd FACEIT 2026 ma 18 układów solo, od klasycznego Prime po animowane Reel, Ticker i Marquee. Tryb VERSUS zestawia Ciebie z rywalem w 13 układach, między innymi Duel, Tug i Scoreboard.',
          ],
        },
        {
          h2: 'Rozmiar banera: AUTO, Zalecane, Ręcznie',
          p: ['AUTO dopasowuje baner do okna źródła w OBS. Zalecane daje rozmiar projektowy, a Ręcznie pozwala ustawić własne wartości w granicach limitów danego układu.'],
        },
        {
          h2: 'Jak dodać baner FACEIT do OBS',
          ol: [
            'Otwórz generator i wpisz swój nick FACEIT.',
            'Wybierz układ, kolor akcentu i statystyki.',
            'Skopiuj link i dodaj w OBS źródło Browser z tym adresem URL.',
          ],
        },
      ],
      faq: [
        { q: 'Czy baner FACEIT jest darmowy?', a: 'Tak. Generator jest darmowy, nie wymaga konta ani wtyczek.' },
        { q: 'Czy muszę logować się przez FACEIT?', a: 'Nie. Wystarczy wpisać nick. Widżet pobiera publiczne dane gracza.' },
        { q: 'Co się stanie po restarcie OBS?', a: 'Sesja jest zapisywana w danych przeglądarki OBS i po restarcie wraca przez 2 godziny. Potem liczy od zera.' },
        ...faqObs.pl.slice(0, 1),
      ],
      related: ['faceitLayouts', 'obsGuide', 'browserSource'],
    },
    faceitLayouts: {
      id: 'faceitLayouts',
      kind: 'layouts',
      title: 'Układy banera FACEIT: 18 solo i 13 VERSUS do OBS',
      description: 'Przegląd wszystkich układów banera FACEIT Banner Studio: 18 układów solo i 13 układów VERSUS z ELO, levelem i statystykami CS2.',
      h1: 'Układy banera FACEIT',
      lead: 'Wszystkie układy dostępne w FACEIT Banner Studio. Wybierz jeden w generatorze i podejrzyj go na żywo ze swoimi danymi.',
      eyebrow: 'FACEIT Banner Studio',
      cta: [{ label: 'Wybierz układ w generatorze', href: TOOL_URL.faceit }],
      layoutGroups: [
        { name: 'Układy solo (FACEIT 2026)', items: FACEIT_SOLO, tool: 'faceit' },
        { name: 'Układy VERSUS', items: FACEIT_VERSUS, tool: 'faceit' },
      ],
      related: ['faceit', 'obsGuide'],
    },
    overlays: {
      id: 'overlays',
      kind: 'article',
      title: 'VXH Overlays: darmowe animowane overlaye do OBS i Streamlabs',
      description: 'Darmowe animowane overlaye do OBS i Streamlabs: ekrany Zaraz startujemy, BRB i Koniec streama, efekty, ramki na kamerkę i paski. Konfigurator na żywo, bez konta i znaku wodnego.',
      h1: 'VXH Overlays - animowane overlaye do OBS',
      lead: 'Studio w przeglądarce z podglądem na żywo. Ustawiasz overlay, kopiujesz jeden link i wklejasz go w OBS albo Streamlabs jako źródło Browser Source. Wszystkie ustawienia siedzą w linku, bez konta i bez znaku wodnego.',
      eyebrow: 'VXH Overlays · Browser Source',
      cta: [
        { label: 'Otwórz studio', href: TOOL_URL.overlays },
        { label: 'Jak dodać do OBS', href: TOOL_URL.overlaysGuide },
        { label: 'Kod na GitHubie', href: TOOL_URL.overlaysRepo },
      ],
      sections: [
        {
          h2: 'Ekrany startu, przerwy i końca',
          ul: [
            'Zaraz startujemy, Przerwa / BRB i Koniec streama jako scena 1920×1080.',
            'Licznik w minutach od załadowania źródła albo do podanej godziny, z paskiem postępu.',
            'Miejsce na czat, sociale z ikonami i animacja tytułu (wjazd, fala, pop, neon, glitch).',
            '19 teł: 9 animowanych w CSS i 10 obrazków wygenerowanych przez AI, albo własny obrazek z linku.',
          ],
        },
        {
          h2: 'Efekty na cały ekran',
          p: [
            'Śnieg, deszcz, konfetti, unoszące się emoji, świetliki, płatki i liście, fajerwerki, gwiazdy i warp oraz ziarno filmowe z winietą. Efekt może zajmować cały ekran, jedną połowę albo same boki.',
          ],
        },
        {
          h2: 'Ramki na kamerkę i paski',
          ul: [
            'Neonowa ramka z gradientem, narożniki HUD i ramka z podpisem na nick.',
            'Ramki świąteczne: Boże Narodzenie, Zima, Sylwester, Walentynki, Wielkanoc, Halloween, 11 Listopada i Urodziny, każda w 5 wersjach: animowanej, realistycznej, 3D, kreskówkowej i neonowej. Do tego Ramka Pro z wieloma opcjami i Kamerka + FACEIT z banerem z FACEIT Bannera.',
            'Przewijany pasek z komunikatami i rotator sociali (Twitch, Kick, YouTube, TikTok, Discord i inne).',
          ],
        },
        {
          h2: 'Jak dodać overlay do OBS',
          ol: [
            'Otwórz overlays.vxh.pl, wybierz overlay i ustaw go na podglądzie.',
            'Kliknij Kopiuj przy linku do Browser Source.',
            'W OBS dodaj źródło Przeglądarka (Browser Source), wklej link i ustaw rozmiar podany pod podglądem, np. 1920×1080 dla ekranów i efektów albo 640×360 dla ramek.',
          ],
        },
        {
          h2: 'Zapisane ustawienia i kody VXH1-',
          p: [
            'Zapisane zestawy są tylko w localStorage tej przeglądarki, nic nie trafia na serwer. Żeby przenieść je na inny komputer, skopiuj kod udostępniania VXH1- i wklej go w zakładce Udostępnij / import. Kod studia jest open source na licencji MIT.',
          ],
        },
      ],
      faq: [
        { q: 'Czy VXH Overlays jest darmowy?', a: 'Tak. Bez konta, bez wtyczek i bez znaku wodnego. Kod jest open source na licencji MIT.' },
        { q: 'Gdzie są moje ustawienia?', a: 'W linku do Browser Source. Zapisane zestawy studio trzyma w localStorage przeglądarki, więc inna przeglądarka albo wyczyszczenie danych strony oznacza brak zapisów. Do przenoszenia służą kody VXH1-.' },
        { q: 'Czy działa w Streamlabs?', a: 'Tak. Działa w Streamlabs Desktop i w każdym programie ze źródłem Browser Source.' },
        { q: 'Jak zmienić overlay, który już jest w OBS?', a: 'Otwórz link do edycji, zmień ustawienia, skopiuj nowy link do Browser Source i podmień go we właściwościach źródła.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://overlays.vxh.pl/. Kod: https://github.com/skullboypl/Overlays-VXH.' },
      ],
      related: ['faceit', 'obsGuide', 'browserSource'],
    },
    livedelay: {
      id: 'livedelay',
      kind: 'article',
      title: 'LiveDelay: wtyczka OBS i aplikacja - delay i multistream | VXH',
      description: 'LiveDelay to darmowy silnik delayu i lokalnego multistreamu. Wtyczka do OBS Studio oraz aplikacja 0.1 obok Streamlabs, Meld Studio, XSplit i vMix. Arm → Activate → Cut bez reconnecta.',
      h1: 'LiveDelay - wtyczka OBS i aplikacja',
      lead: 'Jeden silnik w dwóch postaciach. Wtyczka siedzi w OBS Studio. Aplikacja 0.1 chodzi obok Streamlabs Desktop, Meld Studio, XSplit albo vMix i bierze stream po RTMP. Arm, Activate - widzowie są za tobą. Cut - wracasz na żywo. Połączenie się nie zrywa.',
      eyebrow: 'LiveDelay · wtyczka OBS + aplikacja',
      cta: [
        { label: 'Strona wtyczki i aplikacji', href: TOOL_URL.livedelay },
        { label: 'Pobierz wtyczkę OBS', href: TOOL_URL.livedelayDownload },
        { label: 'Pobierz aplikację', href: TOOL_URL.livedelayAppDownload },
      ],
      sections: [
        {
          h2: 'Co robi LiveDelay',
          ul: [
            'Delay włączany i wyłączany w trakcie transmisji - bez reconnecta.',
            'Lokalny multistream: Twitch, YouTube, Kick, Facebook albo własny RTMP/RTMPS, bez chmury pośrednika.',
            'Overlay dla widzów (LIVE / ARMING / ARMED / DELAY) i lokalne API pod Stream Deck (127.0.0.1:7799).',
          ],
        },
        {
          h2: 'Wtyczka do OBS',
          p: ['Dla OBS Studio 31 lub nowszego. Silnik jest wkompilowany we wtyczkę, więc nie ma drugiego programu na pasku. Natywny dok Qt, skróty Arm / Activate / Cut i przycisk Route OBS through LiveDelay.'],
        },
        {
          h2: 'Aplikacja bez OBS',
          p: ['Dla Streamlabs Desktop, Meld Studio, XSplit, vMix i każdego programu, który umie wysłać na własny serwer RTMP. Ten sam silnik, ładowany jako DLL. Serwer rtmp://127.0.0.1:1935/live, klucz ld0. Instalacja do folderu użytkownika, bez uprawnień administratora.'],
        },
        {
          h2: 'Jak zacząć',
          ol: [
            'OBS: na livedelay.vxh.pl pobierz wtyczkę, zamknij OBS i wklej w PowerShellu irm https://livedelay.vxh.pl/install.ps1 | iex. Potem Doki → LiveDelay.',
            'Bez OBS: pobierz aplikację 0.1 i wklej irm https://livedelay.vxh.pl/install-app.ps1 | iex. W programie streamingowym ustaw serwer rtmp://127.0.0.1:1935/live i klucz ld0.',
            'Na obu włączasz platformy i, kiedy chcesz, Arm → Activate → Cut.',
          ],
        },
        {
          h2: 'Oficjalna strona i kod',
          p: [
            'Dokumentacja, demo i FAQ: livedelay.vxh.pl. Wtyczka (GPL-2.0-or-later): github.com/skullboypl/livedelay-obs. Aplikacja: github.com/skullboypl/livedelay-standalone-app oraz livedelay.vxh.pl/opoznienie-bez-obs/.',
          ],
        },
      ],
      faq: [
        { q: 'Czym jest LiveDelay?', a: 'Darmowym silnikiem delayu i lokalnego multistreamu. Jest wtyczką do OBS Studio albo osobną aplikacją dla programów bez OBS. W obu przypadkach Arm → Activate → Cut przełącza opóźnienie bez zrywania połączenia.' },
        { q: 'Wtyczka czy aplikacja?', a: 'Streamujesz w OBS Studio 31+ - bierz wtyczkę. Streamlabs Desktop, Meld Studio, XSplit albo vMix - bierz aplikację 0.1. To ten sam silnik.' },
        { q: 'Czy wtyczka to osobny program?', a: 'Nie. We wtyczce proxy z buforem działa w środku OBS. Osobnym programem jest aplikacja dla osób bez OBS.' },
        { q: 'Jak podłączyć aplikację?', a: 'Serwer rtmp://127.0.0.1:1935/live, klucz ld0. Aplikacja rozsyła obraz dalej na platformy.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://livedelay.vxh.pl/ (EN: https://livedelay.vxh.pl/en/). Aplikacja: https://livedelay.vxh.pl/opoznienie-bez-obs/.' },
        { q: 'Ile kosztuje?', a: 'Nic. Kod wtyczki i aplikacji jest otwarty na GPL-2.0-or-later.' },
      ],
      related: ['obsGuide', 'browserSource', 'faq'],
    },
    intmouse: {
      id: 'intmouse',
      kind: 'article',
      title: 'INTmouse: jedna mysz i klawiatura na kilku komputerach | VXH',
      description: 'INTmouse łączy kilka PC w LAN: wspólna mysz i klawiatura, schowek, pliki, hasło i klawisz awaryjny. Alternatywa dla ShareMouse. Windows, open source.',
      h1: 'INTmouse - jedna mysz na kilku PC',
      lead: 'Przesuwasz kursor za krawędź ekranu i jesteś już na następnym komputerze. Wejście idzie UDP, a schowek i pliki TCP - lokalnie w Twojej sieci, bez chmury.',
      eyebrow: 'INTmouse · multi-PC input',
      cta: [
        { label: 'Strona intmouse.vxh.pl', href: TOOL_URL.intmouse },
        { label: 'Pobierz INTmouse', href: TOOL_URL.intmouseDownload },
        { label: 'Kod na GitHubie', href: TOOL_URL.intmouseRepo },
      ],
      sections: [
        {
          h2: 'Co robi INTmouse',
          ul: [
            'Wspólna mysz i klawiatura na kilku Windows PC w sieci lokalnej.',
            'Układ monitorów, zapętlanie krawędzi, skok skrótem i blokady (fullscreen, narożniki, lista programów).',
            'Schowek tekstowy, synchronizacja Caps/Num/Scroll Lock, wysyłanie plików.',
            'Hasło (SHA-256), lista dozwolonych IP, klawisz awaryjny i ikona w trayu.',
          ],
        },
        {
          h2: 'Dla kogo',
          p: [
            'Setup z dwoma (lub więcej) komputerami: gaming + streaming, praca + drugi ekran, albo biurko bez przełączania KVM. Streamerzy często mają osobny PC do OBS - INTmouse pozwala sterować obu jedną myszą.',
          ],
        },
        {
          h2: 'Jak zacząć',
          ol: [
            'Pobierz wydanie z GitHuba albo wejdź na intmouse.vxh.pl.',
            'Uruchom tę samą wersję na obu komputerach i otwórz w zaporze TCP 6555 oraz UDP 1046.',
            'Ustaw to samo hasło, ułóż monitory w zakładce układu i włącz udostępnianie.',
          ],
        },
        {
          h2: 'Licencja i status',
          p: [
            'Kod jest open source. Wersja darmowa łączy dwa PC (po jednym monitorze). Okres próbny 7 dni i INTmouse Pro zdejmują limity. Beta: Windows; Linux i macOS w planach.',
          ],
        },
      ],
      faq: [
        { q: 'Czym jest INTmouse?', a: 'Programem do współdzielenia myszy i klawiatury między komputerami w LAN. Alternatywa dla ShareMouse: lokalny ruch, bez konta do podstawowego użycia.' },
        { q: 'Czy potrzebuję chmury?', a: 'Nie. Ruch myszy i klawiatury zostaje w Twojej sieci. Serwer używany jest tylko do licencji, okresu próbnego i aktualizacji.' },
        { q: 'Na jakim systemie działa?', a: 'Dziś na Windows. Linux i macOS są w planach.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://intmouse.vxh.pl/. Wydania: https://github.com/skullboypl/intmouse/releases/latest.' },
        { q: 'Ile kosztuje?', a: 'Darmowy plan na dwa PC (po jednym monitorze). Pro: miesiąc 9,99 zł albo rok 89 zł. 7 dni pełnej próby raz na komputer.' },
      ],
      related: ['pliki', 'chat', 'livedelay'],
    },
    pliki: {
      id: 'pliki',
      kind: 'article',
      title: 'pliki.vxh.pl: wyślij plik przez WiFi bez aplikacji i bez chmury | VXH',
      description: 'pliki.vxh.pl przesyła pliki między telefonem, komputerem i tabletem w tej samej sieci WiFi. P2P przez WebRTC, bez instalacji, bez rejestracji i bez wysyłania do chmury.',
      h1: 'pliki.vxh.pl - pliki przez WiFi bez chmury',
      lead: 'Otwierasz stronę na dwóch urządzeniach w tej samej sieci, wybierasz odbiorcę i upuszczasz plik. Dane idą bezpośrednio między urządzeniami, a serwer tylko pomaga je znaleźć.',
      eyebrow: 'pliki.vxh.pl · transfer w LAN',
      cta: [
        { label: 'Wyślij plik na pliki.vxh.pl', href: TOOL_URL.pliki },
        { label: 'Poradniki', href: TOOL_URL.plikiGuide },
        { label: 'Kod na GitHubie', href: TOOL_URL.plikiRepo },
      ],
      sections: [
        {
          h2: 'Co robi pliki.vxh.pl',
          ul: [
            'Wysyła zdjęcia, filmy i dokumenty między telefonem, komputerem i tabletem w jednej sieci WiFi albo LAN.',
            'Działa w przeglądarce: bez aplikacji, bez konta, bez kabla USB i bez limitu chmury.',
            'Połączenie P2P przez WebRTC: pliki nie trafiają na serwer, ten służy tylko do znalezienia urządzeń w sieci.',
            'Android i iPhone w jednej sieci bez AirDropa. Duże filmy (MOV, MP4) odbierzesz stabilnie przez OPFS w Safari.',
            'Można zainstalować jako PWA. Odebrane pliki znikają po zamknięciu karty.',
          ],
        },
        {
          h2: 'Dla kogo',
          p: [
            'Dla każdego, kto chce szybko przerzucić plik z telefonu na komputer albo między dwoma komputerami w domu czy biurze. Streamerom przydaje się do wrzucania nagrań i zdjęć z telefonu na PC do montażu bez chmury.',
          ],
        },
        {
          h2: 'Jak zacząć',
          ol: [
            'Otwórz pliki.vxh.pl na dwóch urządzeniach w tej samej sieci WiFi.',
            'Wybierz drugie urządzenie z listy "Urządzenia w sieci".',
            'Kliknij zielony przycisk, przeciągnij pliki na urządzenie albo upuść je na stronie. Na drugim urządzeniu pojawią się w "Odebrane pliki".',
          ],
        },
      ],
      faq: [
        { q: 'Czym jest pliki.vxh.pl?', a: 'Darmową stroną do przesyłania plików między urządzeniami w tej samej sieci WiFi lub LAN, bezpośrednio w przeglądarce.' },
        { q: 'Czy pliki trafiają do chmury?', a: 'Nie. Transfer idzie P2P przez WebRTC w sieci lokalnej. Serwer pomaga tylko urządzeniom się odnaleźć.' },
        { q: 'Czy muszę coś instalować?', a: 'Nie. Wystarczy przeglądarka na obu urządzeniach. Stronę można też dodać do ekranu głównego jako PWA.' },
        { q: 'Czy działa między Androidem a iPhone?', a: 'Tak, wystarczy, że oba telefony są w tej samej sieci WiFi.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://pliki.vxh.pl/. Kod: https://github.com/skullboypl/pliki.vxh.pl.' },
      ],
      related: ['chat', 'intmouse', 'fpsblindtest'],
    },
    chat: {
      id: 'chat',
      kind: 'article',
      title: 'chat.vxh.pl: prywatne pokoje czatu z szyfrowaniem E2E | VXH',
      description: 'chat.vxh.pl to prywatne pokoje czatu z hasłem i szyfrowaniem E2E (AES-GCM). Bez konta, z linkami zaproszenia, wieloma rozmowami naraz i aplikacją PWA. Wiadomości nie są zapisywane.',
      h1: 'chat.vxh.pl - prywatne pokoje czatu E2E',
      lead: 'Ustawiasz nick, tworzysz pokój z hasłem i wysyłasz znajomym link zaproszenia. Hasło jest też kluczem szyfrowania, więc serwer przekazuje tylko zaszyfrowane dane.',
      eyebrow: 'chat.vxh.pl · czat E2E',
      cta: [
        { label: 'Otwórz chat.vxh.pl', href: TOOL_URL.chat },
        { label: 'Jak działa', href: TOOL_URL.chatHow },
        { label: 'Kod na GitHubie', href: TOOL_URL.chatRepo },
      ],
      sections: [
        {
          h2: 'Co robi chat.vxh.pl',
          ul: [
            'Prywatne pokoje z hasłem i szyfrowaniem E2E (AES-GCM, klucz liczony z hasła w przeglądarce).',
            'Linki zaproszenia do pokoju i czat grupowy w czasie rzeczywistym.',
            'Wiele rozmów naraz: na komputerze jako dymki u dołu ekranu, na telefonie na pełnym ekranie. Okienko Picture-in-Picture w Chrome i Edge.',
            'Zdjęcia kompresowane w przeglądarce i trzymane lokalnie, bez zapisu na dysku serwera.',
            'Bez konta: nick zostaje w przeglądarce. Instalacja jako PWA.',
          ],
        },
        {
          h2: 'Prywatność',
          p: [
            'Wiadomości nie są archiwizowane. Gdy ostatnia osoba wyjdzie z pokoju, kanał znika z serwera. Logi nie zawierają nicków, haseł ani treści rozmów. Czat nie jest moderowany: to projekt edukacyjny, a za treść odpowiadają uczestnicy.',
          ],
        },
        {
          h2: 'Jak zacząć',
          ol: [
            'Wejdź na chat.vxh.pl i ustaw nick.',
            'Utwórz pokój albo dołącz do istniejącego, podając jego nazwę i hasło.',
            'Wyślij znajomym link zaproszenia. Bez poprawnego hasła nikt nie odczyta wiadomości.',
          ],
        },
      ],
      faq: [
        { q: 'Czym jest chat.vxh.pl?', a: 'Lekkim czatem w przeglądarce z prywatnymi pokojami na hasło i szyfrowaniem E2E. Bez rejestracji.' },
        { q: 'Czy wiadomości są zapisywane?', a: 'Nie. Serwer przekazuje je tylko osobom online w pokoju, a pusty pokój jest usuwany.' },
        { q: 'Co jeśli zapomnę hasła pokoju?', a: 'Bez hasła nie dołączysz ponownie ani nie odczytasz starych wiadomości. Poproś twórcę pokoju o nowy link.' },
        { q: 'Czy działa na telefonie?', a: 'Tak. Na wąskim ekranie czat otwiera się na pełnym ekranie, można go też zainstalować jako PWA.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://chat.vxh.pl/. Kod: https://github.com/skullboypl/private-room-chat.' },
      ],
      related: ['pliki', 'intmouse', 'fpsblindtest'],
    },
    fpsblindtest: {
      id: 'fpsblindtest',
      kind: 'article',
      title: 'FPS Blind Test: sprawdź, czy widzisz różnicę 60, 120, 240 FPS | VXH',
      description: 'FPS Blind Test to darmowy test płynności w przeglądarce. Zgadnij FPS bez podpowiedzi albo porównaj dwie animacje A/B, także w scenie 3D. Od 30 do 600 FPS, wynik do pobrania jako PNG.',
      h1: 'FPS Blind Test - test płynności FPS',
      lead: 'Ślepa próba zamiast autosugestii: test pokazuje animację, a Ty zgadujesz, przy ilu klatkach działa, albo wybierasz płynniejszą z dwóch. Poziomy FPS dopasowują się do odświeżania Twojego monitora.',
      eyebrow: 'FPS Blind Test · test monitora',
      cta: [
        { label: 'Zacznij test na fpsblindtest.vxh.pl', href: TOOL_URL.fpsblindtest },
        { label: 'O teście FPS', href: TOOL_URL.fpsblindtestAbout },
      ],
      sections: [
        {
          h2: 'Tryby testu',
          ul: [
            'Zgadnij FPS: oglądasz animację i zgadujesz liczbę klatek na sekundę.',
            'Który płynniejszy?: dwie animacje obok siebie, wskazujesz płynniejszą (A/B).',
            'Debug FPS Slider: ręcznie ustawiasz FPS suwakiem od 2 do limitu monitora.',
            'Wersje 3D: zgadywanie w arenie z ruchem, skokiem i strzelaniem do celów, porównanie dwóch scen 3D i suwak 3D.',
          ],
        },
        {
          h2: 'Dlaczego to ma sens',
          p: [
            'Bez ślepej próby łatwo o autosugestię. Test pomaga sprawdzić, czy realnie odróżniasz 60, 120, 144, 240 albo 360 FPS, zanim kupisz monitor 144, 240 czy 360 Hz albo zaczniesz zbijać ustawienia w grach e-sportowych. Testowane wartości: 30, 60, 120, 144, 180, 240, 280, 360, 400, 480, 500 i 600 FPS.',
          ],
        },
        {
          h2: 'Jak zacząć',
          ol: [
            'Otwórz fpsblindtest.vxh.pl. Odświeżanie monitora wykryje się samo albo ustawisz je ręcznie.',
            'Wybierz tryb: Zgadnij FPS, Który płynniejszy? albo jedną z wersji 3D.',
            'Po rundzie zobacz podsumowanie i pobierz wynik jako PNG.',
          ],
        },
      ],
      faq: [
        { q: 'Czym jest FPS Blind Test?', a: 'Darmowym testem w przeglądarce, który sprawdza, czy widzisz różnicę między poziomami FPS, bez podawania ich z góry.' },
        { q: 'Czy na monitorze 60 Hz sprawdzę 240 FPS?', a: 'Nie w pełni. Monitor pokaże najwyżej tyle klatek, ile ma Hz, dlatego test pokazuje tylko wartości do limitu Twojego ekranu.' },
        { q: 'Czy trzeba coś instalować?', a: 'Nie, test działa w przeglądarce.' },
        { q: 'Gdzie jest oficjalna strona?', a: 'Na https://fpsblindtest.vxh.pl/ (EN: https://fpsblindtest.vxh.pl/en/).' },
      ],
      related: ['intmouse', 'pliki', 'chat'],
    },
    lol: {
      id: 'lol',
      kind: 'article',
      app: 'lol',
      title: 'Baner rangi LoL do OBS: Solo/Duo, Flex i LP na streamie',
      description: 'Darmowy generator banerów rangi League of Legends do OBS i Streamlabs. Ranga, LP, winrate i profil z Riot ID. 8 układów i pełna personalizacja.',
      h1: 'Baner rangi LoL do OBS',
      lead: 'LoL Banner Studio pokazuje na streamie rangę Solo/Duo i Flex, punkty ligi, winrate i profil gracza na podstawie Riot ID.',
      eyebrow: 'LoL Banner Studio',
      image: '/img/lol-art.png',
      cta: [{ label: 'Otwórz generator LoL', href: TOOL_URL.lol }, { label: 'Zobacz układy', href: '/lol/uklady/' }],
      sections: [
        {
          h2: 'Co pokazuje baner LoL',
          ul: [
            'Profil: ikonę przywoływacza i poziom konta.',
            'Rangę Solo/Duo i Flex: dywizję, LP i pasek postępu LP.',
            'Winrate, wygrane, porażki i łączną liczbę gier.',
          ],
        },
        {
          h2: 'Bezpieczne dane z oficjalnego API Riot',
          p: ['Dane pochodzą z oficjalnego Riot API przez serwerowy proxy. Klucz API nigdy nie trafia do przeglądarki ani do linku widżetu.'],
        },
        {
          h2: 'Personalizacja',
          p: ['8 układów, motywy w stylu Riot, własne kolory, trzy czcionki, przezroczystość, zaokrąglenie, skala, poświata i animacje. Każdy element profilu i rangi możesz włączyć lub ukryć.'],
        },
        {
          h2: 'Jak dodać baner LoL do OBS',
          ol: [
            'Wpisz Riot ID i wybierz serwer.',
            'Dopasuj układ i kolory w podglądzie.',
            'Skopiuj link i dodaj go w OBS jako źródło Browser.',
          ],
        },
      ],
      faq: [
        { q: 'Czy baner LoL jest darmowy?', a: 'Tak. Generator jest darmowy i nie wymaga konta.' },
        { q: 'Jakich danych potrzebuje baner?', a: 'Wystarczy Riot ID (nazwa i tag) oraz serwer. Dane rangi są publiczne.' },
        { q: 'Czy pokazuje Solo/Duo i Flex?', a: 'Tak, obie kolejki rankingowe.' },
      ],
      related: ['lolLayouts', 'obsGuide', 'browserSource'],
    },
    lolLayouts: {
      id: 'lolLayouts',
      kind: 'layouts',
      title: 'Układy banera LoL: 8 wyglądów rangi do OBS',
      description: 'Przegląd 8 układów LoL Banner Studio: Prime, Broadcast, Compact, Showcase, Split, Minimal, Tower i Scoreboard.',
      h1: 'Układy banera LoL',
      lead: 'Osiem układów banera rangi League of Legends. Wybierz jeden w generatorze i podejrzyj go ze swoim Riot ID.',
      eyebrow: 'LoL Banner Studio',
      cta: [{ label: 'Wybierz układ w generatorze', href: TOOL_URL.lol }],
      layoutGroups: [{ name: 'Układy LoL', items: LOL_LAYOUTS, tool: 'lol' }],
      related: ['lol', 'obsGuide'],
    },
    obsGuide: {
      id: 'obsGuide',
      kind: 'article',
      title: 'Jak dodać baner do OBS (źródło Browser) krok po kroku',
      description: 'Jak dodać baner FACEIT lub LoL do OBS Studio: źródło Browser, link z generatora, rozmiar i przezroczystość. Prosty poradnik krok po kroku.',
      h1: 'Jak dodać baner do OBS',
      lead: 'Baner z VXH działa jako źródło Browser, więc nie potrzebujesz wtyczek. Cała konfiguracja zajmuje chwilę.',
      eyebrow: 'Poradnik OBS',
      cta: [{ label: 'Generator FACEIT', href: TOOL_URL.faceit }, { label: 'Generator LoL', href: TOOL_URL.lol }],
      sections: [
        {
          h2: 'Krok po kroku',
          ol: [
            'Wejdź do generatora (FACEIT lub LoL), wpisz nick albo Riot ID i wybierz wygląd.',
            'Skopiuj link z generatora.',
            'W OBS w panelu Źródła kliknij plus i wybierz Browser (Przeglądarka).',
            'Wklej link w polu URL.',
            'Ustaw szerokość i wysokość takie, jak podaje generator, i zatwierdź.',
            'Przeciągnij baner w wybrane miejsce sceny.',
          ],
        },
        {
          h2: 'Wskazówki',
          ul: [
            'Przezroczystość działa od razu, więc nie zmieniaj domyślnego własnego CSS.',
            'Jeśli baner nie odświeża się po zmianie ustawień, kliknij Odśwież pamięć podręczną bieżącej strony we właściwościach źródła.',
            'Więcej o rozmiarze i FPS znajdziesz w poradniku o ustawieniach Browser Source.',
          ],
        },
      ],
      faq: faqObs.pl,
      related: ['streamlabs', 'browserSource', 'faceit', 'lol'],
    },
    streamlabs: {
      id: 'streamlabs',
      kind: 'article',
      title: 'Baner FACEIT i LoL w Streamlabs: źródło Browser krok po kroku',
      description: 'Jak dodać baner FACEIT lub LoL do Streamlabs Desktop jako Browser Source. Link z generatora, rozmiar i przezroczystość.',
      h1: 'Baner w Streamlabs',
      lead: 'W Streamlabs baner z VXH dodajesz tak samo jak w OBS, jako źródło Browser Source.',
      eyebrow: 'Poradnik Streamlabs',
      cta: [{ label: 'Generator FACEIT', href: TOOL_URL.faceit }, { label: 'Generator LoL', href: TOOL_URL.lol }],
      sections: [
        {
          h2: 'Krok po kroku',
          ol: [
            'Skopiuj link z generatora FACEIT lub LoL.',
            'W Streamlabs Desktop w sekcji Źródła dodaj nowe źródło i wybierz Browser Source.',
            'Wklej link w polu URL.',
            'Ustaw szerokość i wysokość z generatora.',
            'Zatwierdź i ustaw baner na scenie.',
          ],
        },
      ],
      faq: faqObs.pl.slice(0, 2),
      related: ['obsGuide', 'browserSource'],
    },
    browserSource: {
      id: 'browserSource',
      kind: 'article',
      title: 'Ustawienia Browser Source w OBS: rozmiar, FPS i przezroczystość',
      description: 'Jakie ustawienia Browser Source w OBS wybrać dla banera: szerokość, wysokość, FPS i przezroczystość tła.',
      h1: 'Ustawienia Browser Source dla banera',
      lead: 'Kilka ustawień źródła Browser decyduje o tym, jak ostry i płynny będzie baner na streamie.',
      eyebrow: 'Poradnik OBS',
      cta: [{ label: 'Generator FACEIT', href: TOOL_URL.faceit }],
      sections: [
        {
          h2: 'Rozmiar',
          p: ['Ustaw szerokość i wysokość taką, jaką podaje generator. W FACEIT Banner Studio tryb AUTO dopasuje baner do okna źródła, a Zalecane daje rozmiar projektowy układu.'],
        },
        {
          h2: 'FPS',
          p: ['Dla statycznych układów wystarczy domyślne 30 FPS. Dla animowanych układów (na przykład Ticker lub Reel) ustaw 60 FPS, jeśli chcesz płynniejszy ruch.'],
        },
        {
          h2: 'Przezroczystość',
          p: ['Widżet ma przezroczyste tło. Zostaw domyślny własny CSS źródła Browser w OBS i nie dodawaj własnego koloru tła.'],
        },
      ],
      faq: faqObs.pl,
      related: ['obsGuide', 'streamlabs'],
    },
    faq: {
      id: 'faq',
      kind: 'faq',
      title: 'FAQ: banery FACEIT i LoL do OBS i Streamlabs',
      description: 'Najczęstsze pytania o generatory banerów VXH: koszt, konto, OBS, Streamlabs, rozmiar, przezroczystość i dane.',
      h1: 'Najczęstsze pytania',
      lead: 'Odpowiedzi na pytania o generatory banerów FACEIT i LoL oraz o ich użycie w OBS i Streamlabs.',
      faq: [
        { q: 'Czy narzędzia VXH są darmowe?', a: 'Tak. Generatory banerów są darmowe i nie wymagają konta ani wtyczek.' },
        { q: 'Czy VXH jest powiązane z FACEIT lub Riot Games?', a: 'Nie. To niezależny projekt społeczności i nie jest wspierany przez FACEIT ani Riot Games.' },
        ...faqObs.pl,
        { q: 'Czy to działa w Streamlabs?', a: 'Tak, jako źródło Browser Source. Zobacz poradnik Streamlabs.' },
        { q: 'Skąd baner bierze dane?', a: 'Baner FACEIT pobiera publiczne dane gracza FACEIT, a baner LoL korzysta z oficjalnego API Riot przez serwerowy proxy.' },
      ],
      related: ['obsGuide', 'streamlabs'],
    },
    about: {
      id: 'about',
      kind: 'about',
      title: 'O VXH – Visual eXtras Hub',
      description: 'VXH – Visual eXtras Hub to zestaw darmowych narzędzi i overlayów dla streamerów, tworzony przez autora FACEIT Banner Studio i LoL Banner Studio.',
      h1: 'O VXH',
      lead: 'VXH to skrót od Visual eXtras Hub: miejsce na wizualne dodatki do streamu.',
      sections: [
        {
          h2: 'Czym jest VXH',
          p: ['VXH zbiera narzędzia, które pomagają streamerom pokazać widzom więcej: statystyki, rangę, ELO, delay, wspólne wejście i wygląd sceny. Są generatory FACEIT i LoL, VXH Overlays, LiveDelay oraz INTmouse.'],
        },
        {
          h2: 'Zasady',
          ul: ['Banery i overlaye darmowe bez konta; LiveDelay na GPL; INTmouse open source z planem darmowym i Pro.', 'Banery i overlaye bez wtyczek (Browser Source). LiveDelay to wtyczka OBS albo aplikacja. INTmouse to osobny program na Windows.', 'Niezależny projekt społeczności, niepowiązany z FACEIT ani Riot Games.'],
        },
        {
          h2: 'Kod i kontakt',
          p: ['FACEIT Banner Studio: MIT. VXH Overlays: MIT (github.com/skullboypl/Overlays-VXH). LiveDelay: GPL-2.0-or-later (livedelay.vxh.pl). INTmouse: github.com/skullboypl/intmouse, strona intmouse.vxh.pl.'],
        },
      ],
      related: ['faceit', 'overlays', 'lol', 'livedelay', 'intmouse'],
    },
  },
  en: {
    home: {
      id: 'home',
      kind: 'home',
      title: 'VXH – Visual eXtras Hub | OBS banners and overlays for streamers',
      description: 'VXH – Visual eXtras Hub: free FACEIT and LoL banners, animated OBS overlays, LiveDelay (delay without reconnecting), INTmouse - one mouse across several PCs, plus WiFi file transfer, E2E chat and FPS Blind Test.',
      h1: 'Visual eXtras Hub for streamers',
      lead: 'Animated OBS overlays (starting soon, BRB and ending screens, webcam frames, effects and tickers), FACEIT and LoL banners with ELO and rank, LiveDelay - delay without dropping the stream, INTmouse - one mouse across several PCs, plus WiFi file transfer, private E2E chat and FPS Blind Test. All free, in the browser, no account.',
      eyebrow: 'VXH · Visual eXtras Hub',
      image: '/img/hero-bg.png',
      cta: [{ label: 'See all tools', href: '#narzedzia' }, { label: 'OBS overlays', href: '/en/overlays/' }],
      sections: [
        {
          h2: 'How it works',
          ol: [
            'Pick a tool: the FACEIT banner, overlays, the LoL rank banner, LiveDelay or INTmouse.',
            'For banners, enter a name and copy the Browser source link; for overlays, set the look in the preview and copy the link. For LiveDelay, take the OBS plugin or the app. For INTmouse, install the program on both PCs.',
            'Match the look to your scene or arrange the monitors - banners, delay and shared input show up right away.',
          ],
        },
        {
          h2: 'Why VXH',
          ul: [
            'Banners and overlays run in the browser with no account and no plugins.',
            'LiveDelay is an OBS plugin and a separate app: Arm → Activate → Cut, no reconnect, plus local multistream.',
            'INTmouse links several PCs on your LAN: mouse, keyboard, clipboard and files stay local, no cloud relay.',
            'Available in English and Polish, with step-by-step docs and guides.',
          ],
        },
      ],
      faq: faqObs.en,
      related: ['intmouse', 'livedelay', 'obsGuide', 'browserSource'],
    },
    faceit: {
      id: 'faceit',
      kind: 'article',
      app: 'faceit',
      title: 'FACEIT banner for OBS: ELO, level and CS2 stats on stream',
      description: 'Free FACEIT banner generator for OBS and Streamlabs. 18 solo layouts, 13 VERSUS layouts, live ELO, level, CS2 stats and animations. No account or plugins.',
      h1: 'FACEIT banner for OBS',
      lead: 'FACEIT Banner Studio shows your level, ELO, ELO change, wins, losses and recent CS2 match stats on stream.',
      eyebrow: 'FACEIT Banner Studio',
      image: '/img/faceit-art.png',
      cta: [{ label: 'Open the FACEIT generator', href: TOOL_URL.faceit }, { label: 'See the layouts', href: '/en/faceit/layouts/' }],
      sections: [
        {
          h2: 'What the FACEIT banner shows',
          ul: [
            'Level, ELO and the ELO change in the current session.',
            'Wins, losses and four chosen stats from recent CS2 matches.',
            'Region and country ranking, the Challenger icon and the verified badge.',
            'An ELO progress bar to the next level.',
          ],
        },
        {
          h2: 'Solo layouts and VERSUS mode',
          p: ['The FACEIT 2026 look has 18 solo layouts, from the classic Prime to the animated Reel, Ticker and Marquee. VERSUS mode puts you against a rival in 13 layouts, including Duel, Tug and Scoreboard.'],
        },
        {
          h2: 'Banner size: AUTO, Recommended, Manual',
          p: ['AUTO fits the banner to the OBS source window. Recommended gives the design size, and Manual lets you set your own values within each layout’s limits.'],
        },
        {
          h2: 'How to add the FACEIT banner to OBS',
          ol: [
            'Open the generator and enter your FACEIT nickname.',
            'Pick a layout, an accent colour and your stats.',
            'Copy the link and add a Browser source in OBS with that URL.',
          ],
        },
      ],
      faq: [
        { q: 'Is the FACEIT banner free?', a: 'Yes. The generator is free and needs no account or plugins.' },
        { q: 'Do I have to log in with FACEIT?', a: 'No. Just enter your nickname. The widget reads public player data.' },
        { q: 'What happens after an OBS restart?', a: 'The session is stored in OBS browser data and comes back for 2 hours after a restart. After that it counts from zero.' },
        ...faqObs.en.slice(0, 1),
      ],
      related: ['faceitLayouts', 'obsGuide', 'browserSource'],
    },
    faceitLayouts: {
      id: 'faceitLayouts',
      kind: 'layouts',
      title: 'FACEIT banner layouts: 18 solo and 13 VERSUS for OBS',
      description: 'All FACEIT Banner Studio layouts: 18 solo and 13 VERSUS layouts with ELO, level and CS2 stats.',
      h1: 'FACEIT banner layouts',
      lead: 'Every layout in FACEIT Banner Studio. Pick one in the generator and preview it live with your data.',
      eyebrow: 'FACEIT Banner Studio',
      cta: [{ label: 'Pick a layout in the generator', href: TOOL_URL.faceit }],
      layoutGroups: [
        { name: 'Solo layouts (FACEIT 2026)', items: FACEIT_SOLO, tool: 'faceit' },
        { name: 'VERSUS layouts', items: FACEIT_VERSUS, tool: 'faceit' },
      ],
      related: ['faceit', 'obsGuide'],
    },
    overlays: {
      id: 'overlays',
      kind: 'article',
      title: 'VXH Overlays: free animated overlays for OBS and Streamlabs',
      description: 'Free animated overlays for OBS and Streamlabs: starting soon, BRB and ending screens, full-screen effects, webcam frames and tickers. Live configurator, no account, no watermark.',
      h1: 'VXH Overlays - animated overlays for OBS',
      lead: 'A browser studio with a live preview. Set up an overlay, copy one link and paste it into OBS or Streamlabs as a Browser Source. Every setting lives in the link, with no account and no watermark.',
      eyebrow: 'VXH Overlays · Browser Source',
      cta: [
        { label: 'Open the studio', href: TOOL_URL.overlays },
        { label: 'OBS setup guide', href: TOOL_URL.overlaysGuideEn },
        { label: 'Source on GitHub', href: TOOL_URL.overlaysRepo },
      ],
      sections: [
        {
          h2: 'Starting soon, break and ending screens',
          ul: [
            'Starting soon, Break / BRB and Stream ending as a 1920×1080 scene.',
            'Countdown in minutes from when the source loads, or until a set time, with a progress bar.',
            'A chat slot, socials with icons and title animations (slide in, wave, pop, neon, glitch).',
            '19 backgrounds: 9 animated in CSS and 10 AI-generated images, or your own image from a link.',
          ],
        },
        {
          h2: 'Full-screen effects',
          p: [
            'Snow, rain, confetti, floating emoji, fireflies, petals and leaves, fireworks, stars and warp, and film grain with a vignette. An effect can cover the whole screen, one half or just the sides.',
          ],
        },
        {
          h2: 'Webcam frames and widgets',
          ul: [
            'Neon gradient frame, HUD corners and a name tag frame.',
            'Holiday frames: Christmas, Winter, New Year\'s Eve, Valentine\'s Day, Easter, Halloween, 11 November (Polish Independence Day) and Birthday, each in 5 versions: animated, realistic, 3D, cartoon and neon. Plus Ramka Pro with lots of options and a webcam frame with a FACEIT Banner banner (ELO, stats).',
            'A scrolling ticker and a socials rotator (Twitch, Kick, YouTube, TikTok, Discord and more).',
          ],
        },
        {
          h2: 'How to add an overlay to OBS',
          ol: [
            'Open overlays.vxh.pl, pick an overlay and set it up in the preview.',
            'Click Copy next to the Browser Source link.',
            'In OBS add a Browser Source, paste the link and set the size shown under the preview, e.g. 1920×1080 for screens and effects or 640×360 for frames.',
          ],
        },
        {
          h2: 'Saved setups and VXH1- codes',
          p: [
            'Saved setups live only in this browser\'s localStorage; nothing goes to a server. To move them to another PC, copy a VXH1- share code and paste it in the Share / import tab. The studio code is open source under MIT.',
          ],
        },
      ],
      faq: [
        { q: 'Is VXH Overlays free?', a: 'Yes. No account, no plugins and no watermark. The code is open source under MIT.' },
        { q: 'Is the studio in English?', a: 'Yes. The studio and its docs come in 10 languages: English, Polish, German, Czech, Spanish, French, Portuguese, Russian, Turkish and Ukrainian. Pick one in the top right corner.' },
        { q: 'Where are my settings stored?', a: 'In the Browser Source link. Saved setups are kept in the browser\'s localStorage, so another browser or clearing site data means no saved setups. Use VXH1- codes to move them.' },
        { q: 'Does it work in Streamlabs?', a: 'Yes. It works in Streamlabs Desktop and in any app with a Browser Source.' },
        { q: 'Where is the official site?', a: 'At https://overlays.vxh.pl/. Code: https://github.com/skullboypl/Overlays-VXH.' },
      ],
      related: ['faceit', 'obsGuide', 'browserSource'],
    },
    livedelay: {
      id: 'livedelay',
      kind: 'article',
      title: 'LiveDelay: OBS plugin and app - delay and multistream | VXH',
      description: 'LiveDelay is a free delay and local-multistream engine. An OBS Studio plugin, and a 0.1 app beside Streamlabs, Meld Studio, XSplit and vMix. Arm → Activate → Cut without reconnecting.',
      h1: 'LiveDelay - OBS plugin and app',
      lead: 'One engine, two shapes. The plugin lives inside OBS Studio. The 0.1 app runs next to Streamlabs Desktop, Meld Studio, XSplit or vMix and takes the stream over RTMP. Arm, Activate - viewers fall behind. Cut - you are live again. The connection never drops.',
      eyebrow: 'LiveDelay · OBS plugin + app',
      cta: [
        { label: 'Plugin and app site', href: TOOL_URL.livedelayEn },
        { label: 'Download the OBS plugin', href: TOOL_URL.livedelayDownload },
        { label: 'Download the app', href: TOOL_URL.livedelayAppDownload },
      ],
      sections: [
        {
          h2: 'What LiveDelay does',
          ul: [
            'Turn delay on and off mid-broadcast - no reconnect.',
            'Local multistream to Twitch, YouTube, Kick, Facebook or any RTMP/RTMPS server, with no cloud relay.',
            'A viewer overlay (LIVE / ARMING / ARMED / DELAY) and a local API for Stream Deck (127.0.0.1:7799).',
          ],
        },
        {
          h2: 'The OBS plugin',
          p: ['For OBS Studio 31 or newer. The engine is compiled into the plugin, so there is no second program on the taskbar. A native Qt dock, Arm / Activate / Cut hotkeys, and a Route OBS through LiveDelay button.'],
        },
        {
          h2: 'The app without OBS',
          p: ['For Streamlabs Desktop, Meld Studio, XSplit, vMix and any program that can publish to a custom RTMP server. The same engine, loaded as a DLL. Server rtmp://127.0.0.1:1935/live, key ld0. Installs into your user folder, no administrator rights.'],
        },
        {
          h2: 'How to start',
          ol: [
            'OBS: on livedelay.vxh.pl download the plugin, close OBS and paste irm https://livedelay.vxh.pl/install.ps1 | iex into PowerShell. Then Docks → LiveDelay.',
            'Without OBS: download the 0.1 app and paste irm https://livedelay.vxh.pl/install-app.ps1 | iex. In the streaming program set the server to rtmp://127.0.0.1:1935/live and the key to ld0.',
            'On both, turn platforms on and, when you want, Arm → Activate → Cut.',
          ],
        },
        {
          h2: 'Official site and source',
          p: [
            'Docs, demo and FAQ: livedelay.vxh.pl. Plugin (GPL-2.0-or-later): github.com/skullboypl/livedelay-obs. App: github.com/skullboypl/livedelay-standalone-app and livedelay.vxh.pl/en/stream-delay-without-obs/.',
          ],
        },
      ],
      faq: [
        { q: 'What is LiveDelay?', a: 'A free delay and local-multistream engine. It is an OBS Studio plugin, or a separate app for programs that are not OBS. In both, Arm → Activate → Cut switches the delay without dropping the connection.' },
        { q: 'Plugin or app?', a: 'Streaming in OBS Studio 31+ - take the plugin. Streamlabs Desktop, Meld Studio, XSplit or vMix - take the 0.1 app. It is the same engine.' },
        { q: 'Is the plugin a separate program?', a: 'No. In the plugin the buffering proxy runs inside OBS. The separate program is the app for people without OBS.' },
        { q: 'How do I connect the app?', a: 'Server rtmp://127.0.0.1:1935/live, key ld0. The app fans the picture out to the platforms.' },
        { q: 'Where is the official site?', a: 'At https://livedelay.vxh.pl/en/ (Polish: https://livedelay.vxh.pl/). The app: https://livedelay.vxh.pl/en/stream-delay-without-obs/.' },
        { q: 'How much does it cost?', a: 'Nothing. The plugin and the app are open source under GPL-2.0-or-later.' },
      ],
      related: ['obsGuide', 'browserSource', 'faq'],
    },
    intmouse: {
      id: 'intmouse',
      kind: 'article',
      title: 'INTmouse: one mouse and keyboard across several PCs | VXH',
      description: 'INTmouse shares mouse and keyboard across PCs on your LAN, plus clipboard, files, password auth and a panic key. A ShareMouse-style tool. Windows, open source.',
      h1: 'INTmouse - one mouse across several PCs',
      lead: 'Push the cursor past the screen edge and you are on the next computer. Input rides UDP; clipboard and files ride TCP - all on your LAN, no cloud.',
      eyebrow: 'INTmouse · multi-PC input',
      cta: [
        { label: 'Site intmouse.vxh.pl', href: TOOL_URL.intmouse },
        { label: 'Download INTmouse', href: TOOL_URL.intmouseDownload },
        { label: 'Source on GitHub', href: TOOL_URL.intmouseRepo },
      ],
      sections: [
        {
          h2: 'What INTmouse does',
          ul: [
            'Shared mouse and keyboard across several Windows PCs on a local network.',
            'Monitor layout, edge wrap, hotkey jump and switch locks (fullscreen, corners, process list).',
            'Text clipboard, Caps/Num/Scroll Lock sync, and file transfer.',
            'Password (SHA-256), allow-list IPs, panic key and a tray icon.',
          ],
        },
        {
          h2: 'Who it is for',
          p: [
            'Dual-PC desks: gaming + streaming, work + second box, or a setup without a hardware KVM. Streamers often keep OBS on a separate machine - INTmouse lets one mouse drive both.',
          ],
        },
        {
          h2: 'How to start',
          ol: [
            'Download a release from GitHub or open intmouse.vxh.pl.',
            'Run the same version on both PCs and allow TCP 6555 and UDP 1046 in the firewall.',
            'Set the same password, arrange monitors in the layout tab and turn sharing on.',
          ],
        },
        {
          h2: 'Licence and status',
          p: [
            'The code is open source. The free plan links two PCs (one monitor each). A 7-day trial and INTmouse Pro remove the limits. Beta: Windows; Linux and macOS are planned.',
          ],
        },
      ],
      faq: [
        { q: 'What is INTmouse?', a: 'Software that shares mouse and keyboard between PCs on a LAN. A ShareMouse-style alternative: local traffic, no account required for basic use.' },
        { q: 'Do I need the cloud?', a: 'No. Mouse and keyboard stay on your network. The server is only used for licensing, trial and updates.' },
        { q: 'Which OS does it support?', a: 'Windows today. Linux and macOS are planned.' },
        { q: 'Where is the official site?', a: 'At https://intmouse.vxh.pl/. Releases: https://github.com/skullboypl/intmouse/releases/latest.' },
        { q: 'How much does it cost?', a: 'Free plan for two PCs (one monitor each). Pro: 9.99 PLN / month or 89 PLN / year. A 7-day full trial once per PC.' },
      ],
      related: ['pliki', 'chat', 'livedelay'],
    },
    pliki: {
      id: 'pliki',
      kind: 'article',
      title: 'pliki.vxh.pl: send files over WiFi with no app and no cloud | VXH',
      description: 'pliki.vxh.pl sends files between phones, computers and tablets on the same WiFi. Peer-to-peer over WebRTC, nothing to install, no sign-up, no cloud upload.',
      h1: 'pliki.vxh.pl - files over WiFi, no cloud',
      lead: 'Open the page on two devices on the same network, pick the receiver and drop a file. The data goes straight between the devices; the server only helps them find each other.',
      eyebrow: 'pliki.vxh.pl · LAN transfer',
      cta: [
        { label: 'Send a file on pliki.vxh.pl', href: TOOL_URL.pliki },
        { label: 'Guides', href: TOOL_URL.plikiGuideEn },
        { label: 'Source on GitHub', href: TOOL_URL.plikiRepo },
      ],
      sections: [
        {
          h2: 'What pliki.vxh.pl does',
          ul: [
            'Sends photos, videos and documents between phones, computers and tablets on one WiFi or LAN.',
            'Runs in the browser: no app, no account, no USB cable, no cloud limits.',
            'Peer-to-peer over WebRTC: files never reach the server, which is only used to find devices on the network.',
            'Android and iPhone on one network without AirDrop. Large videos (MOV, MP4) arrive reliably through OPFS in Safari.',
            'Installable as a PWA. Received files disappear when you close the tab.',
          ],
        },
        {
          h2: 'Who it is for',
          p: [
            'Anyone who wants to move a file from a phone to a computer, or between two computers at home or in the office, in a few seconds. Streamers use it to get clips and photos from the phone onto the editing PC without the cloud.',
          ],
        },
        {
          h2: 'Getting started',
          ol: [
            'Open pliki.vxh.pl on two devices on the same WiFi.',
            'Pick the other device from the "Devices on the network" list.',
            'Click the green button, drag files onto the device or drop them on the page. They show up under "Received files" on the other device.',
          ],
        },
      ],
      faq: [
        { q: 'What is pliki.vxh.pl?', a: 'A free page for sending files between devices on the same WiFi or LAN, right in the browser.' },
        { q: 'Do files go to the cloud?', a: 'No. Transfers are peer-to-peer over WebRTC on your local network. The server only helps devices find each other.' },
        { q: 'Do I need to install anything?', a: 'No. A browser on both devices is enough. You can also add it to your home screen as a PWA.' },
        { q: 'Does it work between Android and iPhone?', a: 'Yes, as long as both phones are on the same WiFi.' },
        { q: 'Where is the official site?', a: 'At https://pliki.vxh.pl/. Code: https://github.com/skullboypl/pliki.vxh.pl.' },
      ],
      related: ['chat', 'intmouse', 'fpsblindtest'],
    },
    chat: {
      id: 'chat',
      kind: 'article',
      title: 'chat.vxh.pl: private end-to-end encrypted chat rooms | VXH',
      description: 'chat.vxh.pl gives you private, password-protected chat rooms with end-to-end encryption (AES-GCM). No account, invite links, several chats at once and a PWA. Messages are not stored.',
      h1: 'chat.vxh.pl - private E2E chat rooms',
      lead: 'Set a nickname, create a room with a password and send friends an invite link. The password is also the encryption key, so the server only relays encrypted data.',
      eyebrow: 'chat.vxh.pl · E2E chat',
      cta: [
        { label: 'Open chat.vxh.pl', href: TOOL_URL.chat },
        { label: 'How it works', href: TOOL_URL.chatHowEn },
        { label: 'Source on GitHub', href: TOOL_URL.chatRepo },
      ],
      sections: [
        {
          h2: 'What chat.vxh.pl does',
          ul: [
            'Private rooms with a password and end-to-end encryption (AES-GCM, the key is derived from the password in your browser).',
            'Invite links and real-time group chat.',
            'Several chats at once: bubbles along the bottom on desktop, full screen on phones. Picture-in-Picture window in Chrome and Edge.',
            'Images are compressed in the browser and kept locally, never written to the server disk.',
            'No account: your nickname stays in the browser. Installable as a PWA.',
          ],
        },
        {
          h2: 'Privacy',
          p: [
            'Messages are not archived. When the last person leaves, the room disappears from the server. Logs hold no nicknames, passwords or message content. The chat is not moderated: it is an educational project and participants are responsible for what they write.',
          ],
        },
        {
          h2: 'Getting started',
          ol: [
            'Go to chat.vxh.pl and set a nickname.',
            'Create a room or join one by entering its name and password.',
            'Send friends the invite link. Without the right password nobody can read the messages.',
          ],
        },
      ],
      faq: [
        { q: 'What is chat.vxh.pl?', a: 'A lightweight browser chat with private, password-protected rooms and end-to-end encryption. No sign-up.' },
        { q: 'Are messages stored?', a: 'No. The server only relays them to people online in the room, and an empty room is deleted.' },
        { q: 'What if I forget the room password?', a: 'Without it you cannot rejoin or read old messages. Ask the room creator for a new link.' },
        { q: 'Does it work on phones?', a: 'Yes. On narrow screens the chat opens full screen, and you can install it as a PWA.' },
        { q: 'Where is the official site?', a: 'At https://chat.vxh.pl/. Code: https://github.com/skullboypl/private-room-chat.' },
      ],
      related: ['pliki', 'intmouse', 'fpsblindtest'],
    },
    fpsblindtest: {
      id: 'fpsblindtest',
      kind: 'article',
      title: 'FPS Blind Test: can you tell 60, 120 and 240 FPS apart? | VXH',
      description: 'FPS Blind Test is a free smoothness test in the browser. Guess the FPS with no hints or compare two animations A/B, also in a 3D scene. From 30 to 600 FPS, results as a PNG.',
      h1: 'FPS Blind Test - frame rate smoothness test',
      lead: 'A blind test instead of placebo: you watch an animation and guess its frame rate, or pick the smoother of two. FPS levels match your monitor refresh rate.',
      eyebrow: 'FPS Blind Test · monitor test',
      cta: [
        { label: 'Start the test on fpsblindtest.vxh.pl', href: TOOL_URL.fpsblindtestEn },
        { label: 'About the FPS test', href: TOOL_URL.fpsblindtestAboutEn },
      ],
      sections: [
        {
          h2: 'Test modes',
          ul: [
            'Guess the FPS: watch an animation and guess its frames per second.',
            'Which is smoother?: two animations side by side, you pick the smoother one (A/B).',
            'Debug FPS Slider: set the FPS by hand from 2 up to your monitor limit.',
            '3D versions: guessing in an arena with movement, jumping and target shooting, comparing two 3D scenes and a 3D slider.',
          ],
        },
        {
          h2: 'Why it makes sense',
          p: [
            'Without a blind test it is easy to fool yourself. The test shows whether you really tell 60, 120, 144, 240 or 360 FPS apart before you buy a 144, 240 or 360 Hz monitor or tune your esports game settings. Tested values: 30, 60, 120, 144, 180, 240, 280, 360, 400, 480, 500 and 600 FPS.',
          ],
        },
        {
          h2: 'Getting started',
          ol: [
            'Open fpsblindtest.vxh.pl. Your refresh rate is detected automatically, or you set it by hand.',
            'Pick a mode: Guess the FPS, Which is smoother? or one of the 3D versions.',
            'After a round, see the summary and download your result as a PNG.',
          ],
        },
      ],
      faq: [
        { q: 'What is FPS Blind Test?', a: 'A free browser test that checks whether you can see the difference between frame rates without being told which is which.' },
        { q: 'Can I test 240 FPS on a 60 Hz monitor?', a: 'Not really. A monitor shows at most as many frames as its refresh rate, so the test only offers values up to your screen limit.' },
        { q: 'Do I need to install anything?', a: 'No, it runs in the browser.' },
        { q: 'Where is the official site?', a: 'At https://fpsblindtest.vxh.pl/en/ (Polish: https://fpsblindtest.vxh.pl/).' },
      ],
      related: ['intmouse', 'pliki', 'chat'],
    },
    lol: {
      id: 'lol',
      kind: 'article',
      app: 'lol',
      title: 'LoL rank banner for OBS: Solo/Duo, Flex and LP on stream',
      description: 'Free League of Legends rank banner generator for OBS and Streamlabs. Rank, LP, win rate and profile from your Riot ID. 8 layouts and full customisation.',
      h1: 'LoL rank banner for OBS',
      lead: 'LoL Banner Studio shows your Solo/Duo and Flex rank, league points, win rate and profile on stream, based on your Riot ID.',
      eyebrow: 'LoL Banner Studio',
      image: '/img/lol-art.png',
      cta: [{ label: 'Open the LoL generator', href: TOOL_URL.lol }, { label: 'See the layouts', href: '/en/lol/layouts/' }],
      sections: [
        {
          h2: 'What the LoL banner shows',
          ul: [
            'Profile: summoner icon and account level.',
            'Solo/Duo and Flex rank: division, LP and an LP progress bar.',
            'Win rate, wins, losses and total games.',
          ],
        },
        {
          h2: 'Safe data from the official Riot API',
          p: ['Data comes from the official Riot API through a server-side proxy. The API key never reaches the browser or the widget link.'],
        },
        {
          h2: 'Customisation',
          p: ['8 layouts, Riot-inspired themes, custom colours, three fonts, opacity, corner radius, scale, glow and animations. You can toggle each profile and rank element.'],
        },
        {
          h2: 'How to add the LoL banner to OBS',
          ol: [
            'Enter your Riot ID and pick a server.',
            'Tune the layout and colours in the preview.',
            'Copy the link and add it in OBS as a Browser source.',
          ],
        },
      ],
      faq: [
        { q: 'Is the LoL banner free?', a: 'Yes. The generator is free and needs no account.' },
        { q: 'What data does the banner need?', a: 'Just your Riot ID (name and tag) and server. Rank data is public.' },
        { q: 'Does it show Solo/Duo and Flex?', a: 'Yes, both ranked queues.' },
      ],
      related: ['lolLayouts', 'obsGuide', 'browserSource'],
    },
    lolLayouts: {
      id: 'lolLayouts',
      kind: 'layouts',
      title: 'LoL banner layouts: 8 rank looks for OBS',
      description: 'The 8 LoL Banner Studio layouts: Prime, Broadcast, Compact, Showcase, Split, Minimal, Tower and Scoreboard.',
      h1: 'LoL banner layouts',
      lead: 'Eight layouts for the League of Legends rank banner. Pick one in the generator and preview it with your Riot ID.',
      eyebrow: 'LoL Banner Studio',
      cta: [{ label: 'Pick a layout in the generator', href: TOOL_URL.lol }],
      layoutGroups: [{ name: 'LoL layouts', items: LOL_LAYOUTS, tool: 'lol' }],
      related: ['lol', 'obsGuide'],
    },
    obsGuide: {
      id: 'obsGuide',
      kind: 'article',
      title: 'How to add a banner to OBS (Browser source) step by step',
      description: 'How to add a FACEIT or LoL banner to OBS Studio: Browser source, generator link, size and transparency. A simple step-by-step guide.',
      h1: 'How to add a banner to OBS',
      lead: 'A VXH banner works as a Browser source, so you need no plugins. The whole setup takes a minute.',
      eyebrow: 'OBS guide',
      cta: [{ label: 'FACEIT generator', href: TOOL_URL.faceit }, { label: 'LoL generator', href: TOOL_URL.lol }],
      sections: [
        {
          h2: 'Step by step',
          ol: [
            'Open a generator (FACEIT or LoL), enter your nickname or Riot ID and pick a look.',
            'Copy the link from the generator.',
            'In OBS, click the plus in the Sources panel and choose Browser.',
            'Paste the link into the URL field.',
            'Set the width and height shown by the generator and confirm.',
            'Drag the banner to where you want it on the scene.',
          ],
        },
        {
          h2: 'Tips',
          ul: [
            'Transparency works out of the box, so keep the default custom CSS.',
            'If the banner does not refresh after a settings change, click Refresh cache of current page in the source properties.',
            'For size and FPS, see the Browser source settings guide.',
          ],
        },
      ],
      faq: faqObs.en,
      related: ['streamlabs', 'browserSource', 'faceit', 'lol'],
    },
    streamlabs: {
      id: 'streamlabs',
      kind: 'article',
      title: 'FACEIT and LoL banner in Streamlabs: Browser source step by step',
      description: 'How to add a FACEIT or LoL banner to Streamlabs Desktop as a Browser Source. Generator link, size and transparency.',
      h1: 'Banner in Streamlabs',
      lead: 'In Streamlabs you add a VXH banner the same way as in OBS, as a Browser Source.',
      eyebrow: 'Streamlabs guide',
      cta: [{ label: 'FACEIT generator', href: TOOL_URL.faceit }, { label: 'LoL generator', href: TOOL_URL.lol }],
      sections: [
        {
          h2: 'Step by step',
          ol: [
            'Copy the link from the FACEIT or LoL generator.',
            'In Streamlabs Desktop, add a new source in the Sources section and choose Browser Source.',
            'Paste the link into the URL field.',
            'Set the width and height from the generator.',
            'Confirm and place the banner on your scene.',
          ],
        },
      ],
      faq: faqObs.en.slice(0, 2),
      related: ['obsGuide', 'browserSource'],
    },
    browserSource: {
      id: 'browserSource',
      kind: 'article',
      title: 'OBS Browser source settings: size, FPS and transparency',
      description: 'Which OBS Browser source settings to use for a banner: width, height, FPS and background transparency.',
      h1: 'Browser source settings for a banner',
      lead: 'A few Browser source settings decide how sharp and smooth the banner looks on stream.',
      eyebrow: 'OBS guide',
      cta: [{ label: 'FACEIT generator', href: TOOL_URL.faceit }],
      sections: [
        {
          h2: 'Size',
          p: ['Set the width and height the generator gives you. In FACEIT Banner Studio, AUTO fits the banner to the source window and Recommended gives the layout’s design size.'],
        },
        {
          h2: 'FPS',
          p: ['The default 30 FPS is enough for static layouts. For animated layouts (for example Ticker or Reel) set 60 FPS for smoother motion.'],
        },
        {
          h2: 'Transparency',
          p: ['The widget has a transparent background. Keep the default custom CSS of the OBS Browser source and do not add a background colour.'],
        },
      ],
      faq: faqObs.en,
      related: ['obsGuide', 'streamlabs'],
    },
    faq: {
      id: 'faq',
      kind: 'faq',
      title: 'FAQ: FACEIT and LoL banners for OBS and Streamlabs',
      description: 'Frequently asked questions about VXH banner generators: cost, account, OBS, Streamlabs, size, transparency and data.',
      h1: 'Frequently asked questions',
      lead: 'Answers about the FACEIT and LoL banner generators and using them in OBS and Streamlabs.',
      faq: [
        { q: 'Are the VXH tools free?', a: 'Yes. The banner generators are free and need no account or plugins.' },
        { q: 'Is VXH affiliated with FACEIT or Riot Games?', a: 'No. It is an independent community project and is not endorsed by FACEIT or Riot Games.' },
        ...faqObs.en,
        { q: 'Does it work in Streamlabs?', a: 'Yes, as a Browser Source. See the Streamlabs guide.' },
        { q: 'Where does the banner get its data?', a: 'The FACEIT banner reads public FACEIT player data, and the LoL banner uses the official Riot API through a server-side proxy.' },
      ],
      related: ['obsGuide', 'streamlabs'],
    },
    about: {
      id: 'about',
      kind: 'about',
      title: 'About VXH – Visual eXtras Hub',
      description: 'VXH – Visual eXtras Hub is a set of free tools and overlays for streamers, made by the author of FACEIT Banner Studio and LoL Banner Studio.',
      h1: 'About VXH',
      lead: 'VXH stands for Visual eXtras Hub: a home for visual add-ons for your stream.',
      sections: [
        {
          h2: 'What VXH is',
          p: ['VXH collects tools that help streamers show viewers more: stats, rank, ELO, delay, shared input and scene looks. There are FACEIT and LoL generators, VXH Overlays, LiveDelay and INTmouse.'],
        },
        {
          h2: 'Principles',
          ul: ['Banners and overlays free with no account; LiveDelay is GPL; INTmouse is open source with a free plan and Pro.', 'Banners and overlays need no plugins (Browser Source). LiveDelay is an OBS plugin or an app. INTmouse is a separate Windows program.', 'An independent community project, not affiliated with FACEIT or Riot Games.'],
        },
        {
          h2: 'Code',
          p: ['FACEIT Banner Studio: MIT. VXH Overlays: MIT (github.com/skullboypl/Overlays-VXH). LiveDelay: GPL-2.0-or-later (livedelay.vxh.pl). INTmouse: github.com/skullboypl/intmouse, site intmouse.vxh.pl.'],
        },
      ],
      related: ['faceit', 'overlays', 'lol', 'livedelay', 'intmouse'],
    },
  },
};
