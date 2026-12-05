(() => {
  const {
    countries = {},
    officialBars,
    presets,
    areaCoords,
    alcoholCatalog = [],
    popularAlcoholSearches = []
  } = window.SG_BARS_DATA;

  // Ensure every official bar carries an explicit country code ('sg' default)
  officialBars.forEach(b => { if (!b.country) b.country = 'sg'; });

  const STORAGE_KEY = 'sg50_airbnb_pwa_v1';
  const MAP_THEME_STORAGE = 'sg50_map_theme';
  const COUNTRY_STORAGE = 'sg50_country_v1';
  const COUNTRY_ORDER = ['sg', 'my', 'bkk', 'hk', 'sh', 'tyo', 'osa'].filter(
    code => Object.prototype.hasOwnProperty.call(countries, code) && countries[code]
  );

  const COUNTRY_REGIONS = [
    { id: 'sea', label: 'Southeast Asia', codes: ['sg', 'my', 'bkk'] },
    { id: 'ea', label: 'East Asia', codes: ['hk', 'sh', 'tyo', 'osa'] }
  ];

  const COUNTRY_SHORT_CODES = {
    sg: 'SG',
    my: 'KL',
    bkk: 'BKK',
    hk: 'HK',
    sh: 'SH',
    tyo: 'TYO',
    osa: 'OSA'
  };

  const COUNTRY_META = {
    sg: { countryName: 'Singapore', keywords: 'singapore sg central tanjong pagar amoy duxton orchard' },
    my: { countryName: 'Malaysia', keywords: 'kuala lumpur kl malaysia petaling klcc bukit bintang bangsar' },
    bkk: { countryName: 'Thailand', keywords: 'bangkok bkk thailand silom sathorn chinatown langsuan thonglor sukhumvit asok' },
    hk: { countryName: 'Hong Kong', keywords: 'hong kong hk central soho wan chai tsim sha tsui kowloon' },
    sh: { countryName: 'China', keywords: 'shanghai sh china french concession jingan bund xintiandi' },
    tyo: { countryName: 'Japan', keywords: 'tokyo tyo japan ginza shinjuku shibuya roppongi ebisu' },
    osa: { countryName: 'Japan', keywords: 'osaka osa japan kitashinchi umeda shinsaibashi namba dotonbori' }
  };

  const JAPAN_FLAG_SVG = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" fill="#FFFFFF"/>
      <circle cx="16" cy="16" r="8.5" fill="#BC002D"/>
    </svg>`;

  // Crisp inline circular SVG flags (consistent across iOS, Android, macOS, Windows, Linux)
  const COUNTRY_FLAGS = {
    sg: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="16" fill="#EF3340"/>
      <rect y="16" width="32" height="16" fill="#FFFFFF"/>
      <circle cx="10.2" cy="8.2" r="4.6" fill="#FFFFFF"/>
      <circle cx="11.8" cy="8.2" r="3.9" fill="#EF3340"/>
      <g fill="#FFFFFF">
        <circle cx="13.5" cy="5.2" r="0.95"/>
        <circle cx="16.1" cy="7.1" r="0.95"/>
        <circle cx="15.1" cy="10.2" r="0.95"/>
        <circle cx="11.9" cy="10.2" r="0.95"/>
        <circle cx="10.9" cy="7.1" r="0.95"/>
      </g>
    </svg>`,
    my: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" fill="#FFFFFF"/>
      <rect y="0" width="32" height="2.29" fill="#CC0001"/>
      <rect y="4.57" width="32" height="2.29" fill="#CC0001"/>
      <rect y="9.14" width="32" height="2.29" fill="#CC0001"/>
      <rect y="13.71" width="32" height="2.29" fill="#CC0001"/>
      <rect y="18.29" width="32" height="2.29" fill="#CC0001"/>
      <rect y="22.86" width="32" height="2.29" fill="#CC0001"/>
      <rect y="27.43" width="32" height="2.29" fill="#CC0001"/>
      <rect width="18" height="18.29" fill="#010066"/>
      <circle cx="9.2" cy="10.5" r="3.85" fill="#FFCC00"/>
      <circle cx="10.5" cy="10.5" r="3.15" fill="#010066"/>
      <polygon fill="#FFCC00" points="13.7,7.8 14.0,9.3 14.9,8.0 14.5,9.5 15.9,8.8 14.8,10.0 16.4,9.9 14.9,10.5 16.4,11.1 14.8,11.0 15.9,12.2 14.5,11.5 14.9,13.0 14.0,11.7 13.7,13.2 13.4,11.7 12.5,13.0 12.9,11.5 11.5,12.2 12.6,11.0 11.0,11.1 12.4,10.5 11.0,9.9 12.6,10.0 11.5,8.8 12.9,9.5 12.5,8.0 13.4,9.3"/>
    </svg>`,
    bkk: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" fill="#F4F5F8"/>
      <rect y="0" width="32" height="5.33" fill="#A51931"/>
      <rect y="10.67" width="32" height="10.66" fill="#2D2A4A"/>
      <rect y="26.67" width="32" height="5.33" fill="#A51931"/>
    </svg>`,
    sh: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" fill="#DE2910"/>
      <polygon fill="#FFDE00" points="9.2,5.6 10.45,9.3 14.35,9.3 11.2,11.6 12.4,15.3 9.2,13 6,15.3 7.2,11.6 4.05,9.3 7.95,9.3"/>
      <g fill="#FFDE00">
        <circle cx="17.2" cy="5.8" r="1.25"/>
        <circle cx="19.6" cy="8.6" r="1.25"/>
        <circle cx="19.6" cy="12.6" r="1.25"/>
        <circle cx="17.2" cy="15.4" r="1.25"/>
      </g>
    </svg>`,
    tyo: JAPAN_FLAG_SVG,
    osa: JAPAN_FLAG_SVG,
    hk: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="32" height="32" fill="#DE2910"/>
      <g transform="translate(16 16)">
        <g transform="rotate(0)"><path d="M0 0 C-2.4 -3.2 -2.6 -7.6 0 -9.6 C2.7 -8.0 3.3 -4.6 1.5 -1.4 Z" fill="#FFFFFF"/><circle cx="0.3" cy="-5.2" r="0.85" fill="#DE2910"/></g>
        <g transform="rotate(72)"><path d="M0 0 C-2.4 -3.2 -2.6 -7.6 0 -9.6 C2.7 -8.0 3.3 -4.6 1.5 -1.4 Z" fill="#FFFFFF"/><circle cx="0.3" cy="-5.2" r="0.85" fill="#DE2910"/></g>
        <g transform="rotate(144)"><path d="M0 0 C-2.4 -3.2 -2.6 -7.6 0 -9.6 C2.7 -8.0 3.3 -4.6 1.5 -1.4 Z" fill="#FFFFFF"/><circle cx="0.3" cy="-5.2" r="0.85" fill="#DE2910"/></g>
        <g transform="rotate(216)"><path d="M0 0 C-2.4 -3.2 -2.6 -7.6 0 -9.6 C2.7 -8.0 3.3 -4.6 1.5 -1.4 Z" fill="#FFFFFF"/><circle cx="0.3" cy="-5.2" r="0.85" fill="#DE2910"/></g>
        <g transform="rotate(288)"><path d="M0 0 C-2.4 -3.2 -2.6 -7.6 0 -9.6 C2.7 -8.0 3.3 -4.6 1.5 -1.4 Z" fill="#FFFFFF"/><circle cx="0.3" cy="-5.2" r="0.85" fill="#DE2910"/></g>
      </g>
    </svg>`
  };

  // Register Service Worker for offline iPhone PWA installability
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Airbnb-style monochrome outline category rail
  const CATEGORIES = [
    { id: 'all', label: 'All bars', icon: '<path d="M5 4h14l-7 8.5L5 4zm7 8.5V20m-4 0h8" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'top50', label: '50 Best', icon: '<path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8-4.2-4.1 5.9-.9L12 3z" stroke-linejoin="round"/>' },
    { id: 'toprated', label: '4.6★+ Top', icon: '<path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4-3.9-3.8 5.4-.8L12 2z" stroke-linejoin="round"/><path d="M5 21h14" stroke-linecap="round"/>' },
    { id: 'speakeasy', label: 'Speakeasy', icon: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8m-3 3l2 2m-4-1l2 2" stroke-linecap="round"/>' },
    { id: 'hotel', label: 'Hotel bars', icon: '<path d="M4 20h16M6 20V5a1 1 0 011-1h10a1 1 0 011 1v15M10 8h1m2 0h1m-4 4h1m2 0h1m-3 8v-4h2v4" stroke-linecap="round"/>' },
    { id: 'ginza', label: 'Ginza', icon: '<path d="M6 5h12l-1.5 14a1 1 0 01-1 .9H8.5a1 1 0 01-1-.9L6 5z"/><circle cx="12" cy="13" r="2.8"/>' },
    { id: 'listening', label: 'Listening', icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 6.5a5.5 5.5 0 015.5 5.5" stroke-linecap="round"/>' },
    { id: 'rooftop', label: 'Rooftop', icon: '<path d="M3 20h18M5 20v-7h4v7m2 0V9h4v11m2 0v-5h3v5M16 5a2.5 2.5 0 01-3.4 2.3A2.5 2.5 0 0016 5z" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'heritage', label: 'Heritage', icon: '<path d="M3 10l9-6 9 6M5 10v10h14V10M9 20v-6h6v6" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'sustainable', label: 'Sustainable', icon: '<path d="M19 5C11 5 6 10 6 19c9 0 13-5 13-14zM6 19l6-6" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'world', label: "World's Best", icon: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/>' }
  ];

  // Broad category triggers (matches entire canonical alcohol bucket) vs specific sub-styles
  const BROAD_ALCOHOL_TRIGGERS = {
    champagne: ['champagne', 'champagne & sparkling', 'bubbly', 'bubbles', 'sparkling', 'sparkling wine'],
    whisky: ['whisky', 'whiskey', 'whiskies', 'whiskeys', 'whisky & bourbon', 'whisky, scotch & bourbon', 'dram', 'drams'],
    wine: ['wine', 'wines', 'vino', 'wine & natural wine'],
    gin: ['gin', 'gins', 'gin & martinis'],
    tequila: ['tequila', 'agave', 'tequila & mezcal', 'tequila, mezcal & agave'],
    rum: ['rum', 'rums', 'rhum', 'aged rum & tiki'],
    sake: ['sake', 'nihonshu', 'sake & shochu', 'sake, shochu & umeshu', 'sake, shochu & asian spirits', 'rice spirit', 'rice spirits'],
    amaro: ['amaro', 'amari', 'spritz', 'aperitivo', 'amaro & spritz', 'amaro, vermouth & spritz', 'vermouth'],
    cognac: ['cognac', 'brandy', 'cognac & sherry', 'cognac, brandy & sherry'],
    vodka: ['vodka', 'vodka & espresso martinis'],
    beer: ['beer', 'beers', 'craft beer', 'craft beer & draft', 'draft', 'draught'],
    mocktails: ['mocktail', 'mocktails', 'zero-proof', 'zero proof', 'zero-proof & mocktails', 'non-alcoholic', 'non alcoholic', 'alcohol-free', 'alcohol free']
  };

  // Synonym expansions for specific drink queries (e.g. "plum wine" -> matches "umeshu")
  const SUBSTYLE_SYNONYMS = {
    'plum wine': ['umeshu', 'plum wine', 'plum liqueur', 'japanese plum'],
    'umeshu': ['umeshu', 'plum wine', 'plum liqueur', 'japanese plum'],
    'scotch': ['scotch', 'islay', 'speyside', 'single malt'],
    'single malt': ['single malt', 'scotch', 'samaroli', 'laizhou'],
    'japanese whisky': ['japanese whisky', 'japanese whiskies', 'japanese single malt', 'japanese malt', 'yamazaki', 'hakushu', 'hibiki', 'suntory', 'nikka', 'yoichi', 'miyagikyo', 'taketsuru', 'chichibu', "ichiro's malt", 'ichiros malt', 'mizunara', 'toki', 'kakubin', 'komagatake'],
    'nikka': ['nikka', 'yoichi', 'miyagikyo', 'taketsuru', 'coffey malt', 'coffey grain'],
    'yoichi': ['yoichi', 'nikka single malt', 'nikka whisky'],
    'miyagikyo': ['miyagikyo', 'nikka single malt', 'nikka whisky'],
    'taketsuru': ['taketsuru', 'nikka'],
    'chichibu': ['chichibu', "ichiro's malt", 'ichiros malt', 'venture whisky'],
    'ichiros malt': ['ichiros malt', "ichiro's malt", 'chichibu', 'venture whisky'],
    "ichiro's malt": ['ichiros malt', "ichiro's malt", 'chichibu', 'venture whisky'],
    'yamazaki': ['yamazaki', 'suntory single malt', 'suntory whisky'],
    'hakushu': ['hakushu', 'suntory single malt', 'suntory whisky'],
    'hibiki': ['hibiki', 'suntory whisky', 'suntory blended'],
    'suntory': ['suntory', 'yamazaki', 'hakushu', 'hibiki', 'kakubin', 'toki', 'chita'],
    'kakubin': ['kakubin', 'suntory highball', 'kaku hi'],
    'mizunara': ['mizunara', 'japanese oak'],
    'highball': ['highball', 'highballs', 'kaku hi', 'whisky soda', 'whiskey soda', 'chu hi', 'chuhai'],
    'ki no bi': ['ki no bi', 'kinobi', 'kyoto dry gin', 'kyoto distillery'],
    'kinobi': ['ki no bi', 'kinobi', 'kyoto dry gin', 'kyoto distillery'],
    'roku': ['roku', 'roku gin', 'suntory gin'],
    'craft gin': ['craft gin', 'japanese gin', 'japanese craft gin', 'ki no bi', 'kinobi', 'roku', 'sakurao', 'botanical gin', 'small batch gin', 'artisanal gin', 'artisan gin', 'tanglin gin'],
    'shochu': ['shochu', 'honkaku', 'imo shochu', 'mugi shochu', 'kome shochu', 'kokuto shochu', 'soba shochu', 'awamori', 'chu hi', 'chuhai'],
    'awamori': ['awamori', 'kusu', 'okinawan rice spirit', 'okinawa spirit', 'ryukyu'],
    'junmai': ['junmai', 'junmai daiginjo', 'junmai ginjo', 'kimoto', 'yamahai'],
    'daiginjo': ['daiginjo', 'junmai daiginjo', 'ginjo'],
    'nihonshu': ['nihonshu', 'sake', 'junmai', 'daiginjo', 'ginjo'],
    'chu-hi': ['chu hi', 'chuhai', 'shochu highball', 'lemon sour'],
    'chuhai': ['chu hi', 'chuhai', 'shochu highball', 'lemon sour'],
    'matcha': ['matcha', 'green tea', 'uji tea', 'gyokuro'],
    'yuzu': ['yuzu', 'yuzushu', 'japanese citrus'],
    'yuzushu': ['yuzushu', 'yuzu sake', 'yuzu'],
    'hojicha': ['hojicha', 'houjicha', 'roasted green tea', 'roasted tea'],
    'houjicha': ['hojicha', 'houjicha', 'roasted green tea', 'roasted tea'],
    'chinese whisky': ['chinese single malt', 'laizhou', 'chinese whisky'],
    'baijiu': ['baijiu', 'huangjiu', 'shaoxing'],
    'huangjiu': ['huangjiu', 'shaoxing', 'baijiu'],
    'tuak': ['tuak', 'rice spirit', 'rice wine'],
    'pisco': ['pisco', 'brandy'],
    'jungle bird': ['jungle bird', 'rum'],
    'grower champagne': ['grower', 'blanc de blancs'],
    'natural wine': ['natural wine', 'natural wines', 'low-intervention', 'skin-contact', 'pét-nat', 'pet-nat', 'biodynamic'],
    'pet-nat': ['pét-nat', 'pet-nat'],
    'prosecco': ['prosecco', 'franciacorta'],
    'bourbon': ['bourbon', 'rye', 'american'],
    'old fashioned': ['old fashioned', 'bourbon', 'rye'],
    'g&t': ['g&t', 'gin & tonic', 'gin and tonic'],
    'espresso martini': ['espresso martini', 'kopi-o'],
    'negroni': ['negroni', 'campari', 'aperitivo'],
    'margarita': ['margarita', 'agave', 'tequila'],
    'craft beer': ['craft beer', 'ipa', 'draft', 'lager', 'guinness', 'ale', 'stout', 'wheat beer'],
    'sherry': ['sherry', 'amontillado', 'oloroso', 'fino'],
    'perfume trees': ['perfume trees', 'hong kong gin', 'hk gin', 'cantonese botanical'],
    'nip gin': ['n.i.p', 'nip gin', 'hong kong gin'],
    'two moons': ['two moons', 'hong kong gin'],
    'hong kong gin': ['hong kong gin', 'perfume trees', 'two moons', 'n.i.p'],
    'yuk bing siu': ['yuk bing siu', 'cantonese', 'rice wine', 'mui kwai lo'],
    'cantonese spirits': ['cantonese', 'yuk bing siu', 'mui kwai lo', 'shaoxing', 'baijiu'],
    'fernet hunter': ['fernet hunter', 'fernet', 'amaro'],
    'calvados': ['calvados', 'eau-de-vie', 'fruit brandy', 'pommeau'],
    'eau-de-vie': ['eau-de-vie', 'calvados', 'fruit brandy', 'grappa'],
    'mekhong': ['mekhong', 'thai spirit', 'thai rum', 'sangsom'],
    'sangsom': ['sangsom', 'thai rum', 'mekhong'],
    'phraya': ['phraya', 'thai rum', 'thai gold rum'],
    'chalong bay': ['chalong bay', 'thai cane rum', 'sugarcane rum', 'thai rum'],
    'thai rum': ['thai rum', 'chalong bay', 'phraya', 'mekhong', 'sangsom', 'sugarcane rum'],
    'thai gin': ['thai gin', 'saneha', 'iron balls', 'pokun', 'thai botanical'],
    'saneha': ['saneha', 'thai gin'],
    'iron balls': ['iron balls', 'thai gin'],
    'prakaan': ['prakaan', 'thai single malt', 'thai whisky'],
    'thai whisky': ['thai whisky', 'prakaan', 'thai single malt', 'mekhong'],
    'ya dong': ['ya dong', 'yadong', 'thai herbal', 'herbal spirit', 'sato'],
    'yadong': ['ya dong', 'yadong', 'thai herbal', 'herbal spirit'],
    'pandan': ['pandan', 'thai tea', 'lemongrass'],
    'lemongrass': ['lemongrass', 'kaffir lime', 'galangal', 'thai basil'],
    'thai honey': ['wild thai honey', 'thai honey', 'beeswax']
  };

  const DEFAULT_CRAWL_FALLBACKS = {
    sg: ['jigger-and-pony', 'bop', 'side-door', 'cat-bite-club'],
    my: ['kl-penrose', 'kl-ps150', 'kl-cabinet-8', 'kl-lavantha'],
    bkk: ['bkk-opium', 'bkk-god', 'bkk-asia-today', 'bkk-tep-bar'],
    sh: ['sh-speak-low', 'sh-coa', 'sh-bar-leone', 'sh-sober-company'],
    hk: ['hk-bar-leone', 'hk-coa', 'hk-penicillin', 'hk-the-old-man']
  };

  function buildDefaultCrawls() {
    const crawls = {};
    COUNTRY_ORDER.forEach(code => {
      const defaults = (countries[code] && countries[code].defaultCrawl) || DEFAULT_CRAWL_FALLBACKS[code] || [];
      crawls[code] = [...defaults];
    });
    if (!crawls.sg) {
      crawls.sg = [...((countries.sg && countries.sg.defaultCrawl) || DEFAULT_CRAWL_FALLBACKS.sg)];
    }
    return crawls;
  }

  const state = {
    country: 'sg', // default to Singapore
    countryMenuOpen: false, // Destination Picker modal open state
    countrySearch: '',
    records: {},
    customBars: [],
    crawls: buildDefaultCrawls(),
    tab: 'explore', // explore | wishlists | crawl | passport
    mapOpen: false,
    mapTheme: 'default', // default | night
    mapLayers: { showCrawl: false, onlyWishlist: false, onlyVisited: false },
    selectedMapId: null,
    detailId: null,
    filters: { search: '', cat: 'all', area: 'all', status: 'all', sort: 'rank', alcohol: '' },
    alcoholDraft: '',
    leaflet: {
      map: null,
      tileLayer: null,
      mapCountry: null,
      usingOsmFallback: false,
      markers: [],
      routeLine: null,
      userMarker: null,
      userCircle: null,
      geoWatchId: null,
      userPos: null
    },
    detailMiniMap: {
      map: null,
      layer: null
    }
  };

  function getCountryConfig(code) {
    const key = code || state.country;
    return (key && Object.prototype.hasOwnProperty.call(countries, key) && countries[key]) || countries.sg;
  }

  function getCrawl() {
    if (!Array.isArray(state.crawls[state.country])) {
      state.crawls[state.country] = [...(getCountryConfig().defaultCrawl || [])];
    }
    return state.crawls[state.country];
  }

  function setCrawl(next) {
    state.crawls[state.country] = Array.isArray(next) ? next : [];
  }

  function mergeSavedCrawls(savedCrawls, legacySgCrawl) {
    if (savedCrawls && typeof savedCrawls === 'object' && !Array.isArray(savedCrawls)) {
      Object.entries(savedCrawls).forEach(([code, list]) => {
        if (code === '__proto__' || code === 'constructor' || code === 'prototype') return;
        if (Array.isArray(list)) {
          state.crawls[code] = list.filter(id => typeof id === 'string');
        }
      });
      if (!Array.isArray(savedCrawls.sg) && Array.isArray(legacySgCrawl)) {
        state.crawls.sg = legacySgCrawl.filter(id => typeof id === 'string');
      }
    } else if (Array.isArray(legacySgCrawl)) {
      state.crawls.sg = legacySgCrawl.filter(id => typeof id === 'string');
    }
  }

  function loadState() {
    try {
      const savedCountry = localStorage.getItem(COUNTRY_STORAGE);
      if (savedCountry && COUNTRY_ORDER.includes(savedCountry)) {
        state.country = savedCountry;
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object' && !Array.isArray(p)) {
          if (p.records && typeof p.records === 'object' && !Array.isArray(p.records)) {
            state.records = p.records;
          }
          if (Array.isArray(p.customBars)) {
            state.customBars = p.customBars.map(b => ({ ...b, country: b.country || 'sg' }));
          }
          mergeSavedCrawls(p.crawls, p.crawl);
        }
      }
      const savedTheme = localStorage.getItem(MAP_THEME_STORAGE);
      if (savedTheme === 'night' || savedTheme === 'default') state.mapTheme = savedTheme;
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        records: state.records,
        customBars: state.customBars,
        crawl: state.crawls.sg || [],
        crawls: state.crawls
      }));
      localStorage.setItem(COUNTRY_STORAGE, state.country);
    } catch (e) {}
  }

  function getAllGlobalBars() { return [...officialBars, ...state.customBars]; }
  function getAllBars(countryCode) {
    const code = countryCode || state.country;
    return getAllGlobalBars().filter(b => (b.country || 'sg') === code);
  }
  function getBarById(id) { return getAllGlobalBars().find(b => b.id === id) || null; }
  function getRecord(id) { return state.records[id] || { visited: false, wishlist: false, rating: 0, notes: '', drink: '', visitDate: '' }; }
  function updateRecord(id, patch) { state.records[id] = { ...getRecord(id), ...patch }; saveState(); renderAll(); }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  const LEGACY_AI_PHOTOS = new Set(['art_deco', 'botanical', 'ginza', 'grand_hotel', 'heritage', 'hifi', 'korean', 'modern_classic', 'modern_shophouse', 'rooftop', 'speakeasy', 'spice']);
  function photoSrc(bar) {
    const fallback = getCountryConfig(bar.country || 'sg').defaultPhoto || 'jigger-and-pony';
    const p = bar.photo && !LEGACY_AI_PHOTOS.has(bar.photo) ? bar.photo : fallback;
    return `./assets/photos/${p}.jpg`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(window._toastT);
    window._toastT = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // ==================== ALCOHOL SEARCH ENGINE ====================
  function getCatalogItem(id) {
    return alcoholCatalog.find(c => c.id === id) || null;
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’‘`]/g, '')
      .replace(/[-–—]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegExp(str) {
    return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function hasWholePhrase(normHaystack, normNeedle) {
    if (!normHaystack || !normNeedle) return false;
    return new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(normNeedle)}(?:$|[^a-z0-9])`).test(normHaystack);
  }

  const WHOLE_3_TOKEN_RE = /^(?:gin|rum|rye|ipa|ale|tap|tea|dry|red|old|low|abv|g&t)$/;

  function hasPhrasePrefix(normHaystack, normNeedle) {
    if (!normHaystack || !normNeedle) return false;
    const escStr = escapeRegExp(normNeedle);
    const lastTok = normNeedle.split(/\s+/).pop() || '';
    if (lastTok.length <= 2) {
      return new RegExp(`(?:^|[^a-z0-9])${escStr}(?:$|[^a-z0-9])`).test(normHaystack);
    }
    if (WHOLE_3_TOKEN_RE.test(lastTok)) {
      return new RegExp(`(?:^|[^a-z0-9])${escStr}s?(?:$|[^a-z0-9])`).test(normHaystack);
    }
    return new RegExp(`(?:^|[^a-z0-9])${escStr}`).test(normHaystack);
  }

  const SUBSTYLE_SYNONYM_MAP = {};
  Object.entries(SUBSTYLE_SYNONYMS).forEach(([k, vals]) => {
    const nk = normalizeText(k);
    if (!SUBSTYLE_SYNONYM_MAP[nk]) SUBSTYLE_SYNONYM_MAP[nk] = [];
    vals.forEach(v => {
      const nv = normalizeText(v);
      if (nv && !SUBSTYLE_SYNONYM_MAP[nk].includes(nv)) SUBSTYLE_SYNONYM_MAP[nk].push(nv);
    });
  });

  function getSubstyleSynonyms(normQuery) {
    if (SUBSTYLE_SYNONYM_MAP[normQuery]) return SUBSTYLE_SYNONYM_MAP[normQuery];
    if (normQuery.length > 4 && normQuery.endsWith('s')) {
      const singular = normQuery.slice(0, -1);
      if (SUBSTYLE_SYNONYM_MAP[singular]) return SUBSTYLE_SYNONYM_MAP[singular];
    }
    if (normQuery.length > 5 && normQuery.endsWith('ies')) {
      const yForm = normQuery.slice(0, -3) + 'y';
      if (SUBSTYLE_SYNONYM_MAP[yForm]) return SUBSTYLE_SYNONYM_MAP[yForm];
    }
    return null;
  }

  function resolveAlcoholQuery(rawQuery) {
    if (rawQuery && typeof rawQuery === 'object' && rawQuery.norm) return rawQuery;
    const clean = String(rawQuery || '').trim();
    const norm = normalizeText(clean);
    if (!norm) return null;

    // 1. Check if it's a broad canonical category trigger (e.g. "champagne", "whisky", "sake")
    for (const [catId, triggers] of Object.entries(BROAD_ALCOHOL_TRIGGERS)) {
      if (catId === norm || triggers.some(t => normalizeText(t) === norm)) {
        const cat = getCatalogItem(catId);
        return {
          raw: clean,
          norm,
          mode: 'broad',
          catId,
          displayLabel: cat ? cat.label : clean,
          emoji: cat ? cat.emoji : '🍸'
        };
      }
    }

    // 2. Check if it maps to a category alias as a specific sub-style (e.g. "grower champagne", "umeshu", "mezcal")
    const normCandidates = [norm];
    if (norm.length > 5 && norm.endsWith('ies')) normCandidates.push(norm.slice(0, -3) + 'y');
    else if (norm.length > 4 && norm.endsWith('s')) normCandidates.push(norm.slice(0, -1));

    let matchedCat = null;
    // Pass 2a: exact normalized alias match (original query before singularized form)
    for (const cand of normCandidates) {
      for (const cat of alcoholCatalog) {
        if (cat.aliases.some(a => normalizeText(a) === cand)) {
          matchedCat = cat;
          break;
        }
      }
      if (matchedCat) break;
    }

    // Pass 2b: longest whole-phrase alias match
    if (!matchedCat) {
      let bestLen = 0;
      for (const cand of normCandidates) {
        for (const cat of alcoholCatalog) {
          for (const a of cat.aliases) {
            const na = normalizeText(a);
            if (na && na.length > bestLen && hasWholePhrase(cand, na)) {
              bestLen = na.length;
              matchedCat = cat;
            }
          }
        }
        if (matchedCat) break;
      }
    }

    // Pass 2c: longest >=4-char substring alias match
    if (!matchedCat) {
      let bestLen = 0;
      for (const cat of alcoholCatalog) {
        for (const a of cat.aliases) {
          const na = normalizeText(a);
          if (na.length >= 4 && na.length > bestLen && norm.includes(na)) {
            bestLen = na.length;
            matchedCat = cat;
          }
        }
      }
    }

    const titleCase = clean.replace(/(^|[\s\-/&])\w/g, ch => ch.toUpperCase());
    return {
      raw: clean,
      norm,
      mode: 'substyle',
      catId: matchedCat ? matchedCat.id : null,
      displayLabel: titleCase,
      emoji: matchedCat ? matchedCat.emoji : '🍸'
    };
  }

  function textMatchesSubstyle(haystack, normQuery) {
    const h = normalizeText(haystack);
    if (!h) return false;
    if (hasPhrasePrefix(h, normQuery)) return true;
    const syns = getSubstyleSynonyms(normQuery);
    if (syns && syns.some(s => hasPhrasePrefix(h, s))) return true;
    const tokens = normQuery.split(/\s+/).filter(t => t.length >= 2);
    if (tokens.length > 1 && tokens.some(t => t.length >= 3) && tokens.every(t => hasPhrasePrefix(h, t))) return true;
    return false;
  }

  function matchBarAlcohol(bar, rawQuery) {
    const parsed = typeof rawQuery === 'object' && rawQuery ? rawQuery : resolveAlcoholQuery(rawQuery);
    if (!parsed) return null;
    const alc = bar.alcohol || { specialties: {}, serves: {} };
    const specs = alc.specialties || {};
    const serves = alc.serves || {};

    if (parsed.mode === 'broad') {
      const catId = parsed.catId;
      if (specs[catId]) {
        const note = specs[catId];
        const exactMention = normalizeText(note).includes(parsed.norm) || parsed.norm !== 'champagne';
        return { tier: 'specialty', catId, note, exactMention, emoji: parsed.emoji };
      }
      if (serves[catId]) {
        const note = serves[catId];
        const exactMention = normalizeText(note).includes(parsed.norm) || parsed.norm !== 'champagne';
        return { tier: 'serves', catId, note, exactMention, emoji: parsed.emoji };
      }
      return null;
    }

    // Sub-style / specific craving match
    for (const [k, note] of Object.entries(specs)) {
      const text = `${k} ${note}`;
      if (textMatchesSubstyle(text, parsed.norm)) {
        const cat = getCatalogItem(k);
        return { tier: 'specialty', catId: k, note, exactMention: hasPhrasePrefix(normalizeText(text), parsed.norm), emoji: (cat && cat.emoji) || parsed.emoji };
      }
    }
    for (const [k, note] of Object.entries(serves)) {
      const text = `${k} ${note}`;
      if (textMatchesSubstyle(text, parsed.norm)) {
        const cat = getCatalogItem(k);
        return { tier: 'serves', catId: k, note, exactMention: hasPhrasePrefix(normalizeText(text), parsed.norm), emoji: (cat && cat.emoji) || parsed.emoji };
      }
    }
    // Check signature / summary / style for niche drink names (e.g. "Kaya Toast", "Sazerac", "Vesper", "Bellini")
    const fallbackText = `${bar.signature} ${bar.summary} ${bar.style}`;
    if (textMatchesSubstyle(fallbackText, parsed.norm)) {
      return { tier: 'serves', catId: parsed.catId, note: bar.signature || bar.style, exactMention: hasPhrasePrefix(normalizeText(fallbackText), parsed.norm), emoji: parsed.emoji };
    }
    return null;
  }

  function alcoholRelevanceScore(bar, match, parsedAlc) {
    const identity = normalizeText(`${bar.name} ${bar.style} ${bar.ribbon || ''}`);
    const matchIdentityTerm = term => (term.length <= 3 ? hasWholePhrase(identity, term) : hasPhrasePrefix(identity, term));
    const qWords = parsedAlc.norm.split(/\s+/).filter(w => w.length >= 3);
    const idMatchesQuery = matchIdentityTerm(parsedAlc.norm) || (qWords.length > 0 && qWords.every(matchIdentityTerm));
    const idMatchesCat = parsedAlc.catId ? (
      (parsedAlc.catId === 'champagne' && /champagne|spritz|wine|bubbles/.test(identity)) ||
      (parsedAlc.catId === 'whisky' && /whisky|whiskey|single cask|malt|highball|spirits/.test(identity)) ||
      (parsedAlc.catId === 'wine' && /wine|champagne/.test(identity)) ||
      (parsedAlc.catId === 'gin' && /\bgins?\b|\bmartini/.test(identity)) ||
      (parsedAlc.catId === 'sake' && /sake|nihonshu|shochu|awamori|umeshu|rice spirit|japanese/.test(identity)) ||
      (parsedAlc.catId === 'tequila' && /agave|tequila|mezcal/.test(identity)) ||
      (parsedAlc.catId === 'rum' && /rum|punch/.test(identity)) ||
      (parsedAlc.catId === 'amaro' && /spritz|italian|amaro/.test(identity)) ||
      (parsedAlc.catId === 'beer' && /beer/.test(identity)) ||
      (parsedAlc.catId === 'cognac' && /rare spirits|ginza/.test(identity))
    ) : false;
    const isDedicated = idMatchesQuery ? 2 : (idMatchesCat ? 1 : 0);
    const exactBonus = match.exactMention ? 1 : 0;
    const ratingScore = (bar.googleRating || 4.5) * 10 + (bar.asiaRank ? 1.5 : 0) + (bar.worldRank ? 1.5 : 0);
    return isDedicated * 1000 + exactBonus * 200 + ratingScore;
  }

  function countAlcoholMatches(bars, rawQuery) {
    const parsed = resolveAlcoholQuery(rawQuery);
    if (!parsed) return { specialty: [], serves: [], total: 0, parsed: null };
    const specialty = [];
    const serves = [];
    bars.forEach(b => {
      const m = matchBarAlcohol(b, parsed);
      if (m) {
        if (m.tier === 'specialty') specialty.push({ bar: b, match: m });
        else serves.push({ bar: b, match: m });
      }
    });
    const cmp = (a, b) => alcoholRelevanceScore(b.bar, b.match, parsed) - alcoholRelevanceScore(a.bar, a.match, parsed) || (b.bar.reviewCount || 0) - (a.bar.reviewCount || 0);
    specialty.sort(cmp);
    serves.sort(cmp);
    return { specialty, serves, total: specialty.length + serves.length, parsed };
  }

  // Exact WGS-84 -> GCJ-02 ("Mars coordinates") conversion for Amap (高德地图) accuracy in China
  function wgs84ToGcj02(lat, lng) {
    if (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271) {
      return { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
    }
    const PI = Math.PI;
    const A = 6378245.0;
    const EE = 0.00669342162296594323;
    const x = lng - 105.0;
    const y = lat - 35.0;

    let dLat = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
    dLat += (20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0 / 3.0;
    dLat += (20.0 * Math.sin(y * PI) + 40.0 * Math.sin(y / 3.0 * PI)) * 2.0 / 3.0;
    dLat += (160.0 * Math.sin(y / 12.0 * PI) + 320.0 * Math.sin(y * PI / 30.0)) * 2.0 / 3.0;

    let dLng = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
    dLng += (20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0 / 3.0;
    dLng += (20.0 * Math.sin(x * PI) + 40.0 * Math.sin(x / 3.0 * PI)) * 2.0 / 3.0;
    dLng += (150.0 * Math.sin(x / 12.0 * PI) + 300.0 * Math.sin(x / 30.0 * PI)) * 2.0 / 3.0;

    const radLat = (lat / 180.0) * PI;
    let magic = Math.sin(radLat);
    magic = 1 - EE * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / (((A * (1 - EE)) / (magic * sqrtMagic)) * PI);
    dLng = (dLng * 180.0) / ((A / sqrtMagic) * Math.cos(radLat) * PI);

    return { lat: +(lat + dLat).toFixed(6), lng: +(lng + dLng).toFixed(6) };
  }

  function usesAmap(barOrCode) {
    const code = typeof barOrCode === 'string'
      ? barOrCode
      : ((barOrCode && barOrCode.country) || state.country);
    return getCountryConfig(code).navProvider === 'amap';
  }

  function navProviderName(barOrCode) {
    const code = typeof barOrCode === 'string'
      ? barOrCode
      : ((barOrCode && barOrCode.country) || state.country);
    return getCountryConfig(code).navName || 'Google Maps';
  }

  function amapSafeLabel(str) {
    return String(str || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // City-aware Navigation & Map URLs: Amap (高德地图) for China, Google Maps for Singapore, KL, Tokyo & Osaka
  function placeMapUrl(b) {
    if (usesAmap(b)) {
      const g = wgs84ToGcj02(b.lat, b.lng);
      const label = encodeURIComponent(amapSafeLabel(b.name));
      return `https://uri.amap.com/marker?position=${g.lng},${g.lat}&name=${label}&src=sh50bars&coordinate=gaode&callnative=1`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.address}`)}`;
  }

  function dirMapUrl(b, fromBar) {
    if (usesAmap(b)) {
      const g = wgs84ToGcj02(b.lat, b.lng);
      const toParam = `${g.lng},${g.lat},${encodeURIComponent(amapSafeLabel(b.name))}`;
      let fromParam = '';
      if (fromBar && typeof fromBar.lat === 'number' && typeof fromBar.lng === 'number') {
        const fg = wgs84ToGcj02(fromBar.lat, fromBar.lng);
        fromParam = `from=${fg.lng},${fg.lat},${encodeURIComponent(amapSafeLabel(fromBar.name))}&`;
      }
      return `https://uri.amap.com/navigation?${fromParam}to=${toParam}&mode=walk&src=sh50bars&callnative=1`;
    }
    const originParam = fromBar ? `&origin=${encodeURIComponent(`${fromBar.name}, ${fromBar.address}`)}` : '';
    return `https://www.google.com/maps/dir/?api=1${originParam}&destination=${encodeURIComponent(`${b.name}, ${b.address}`)}&travelmode=walking`;
  }

  function crawlMapUrl(bars) {
    if (usesAmap(bars[0] || state.country)) {
      if (!bars.length) {
        const c = getCountryConfig().map.center;
        const g = wgs84ToGcj02(c[0], c[1]);
        return `https://uri.amap.com/search?keyword=${encodeURIComponent('cocktail bar')}&center=${g.lng},${g.lat}&city=310000&src=sh50bars&callnative=1`;
      }
      if (bars.length === 1) return placeMapUrl(bars[0]);
      if (bars.length === 2) return dirMapUrl(bars[1], bars[0]);
      const markers = bars.slice(0, 10).map(b => {
        const g = wgs84ToGcj02(b.lat, b.lng);
        return `${g.lng},${g.lat},${encodeURIComponent(amapSafeLabel(b.name))}`;
      }).join('|');
      return `https://uri.amap.com/marker?markers=${markers}&src=sh50bars&callnative=1`;
    }
    if (!bars.length) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`cocktail bars ${getCountryConfig().city}`)}`;
    if (bars.length === 1) return placeMapUrl(bars[0]);
    const o = encodeURIComponent(`${bars[0].name}, ${bars[0].address}`);
    const d = encodeURIComponent(`${bars[bars.length - 1].name}, ${bars[bars.length - 1].address}`);
    const w = bars.slice(1, -1).map(b => encodeURIComponent(`${b.name}, ${b.address}`)).join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}&travelmode=walking${w ? `&waypoints=${w}` : ''}`;
  }

  function distKm(a, b) {
    const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function formatWalk(km) {
    const w = km * 1.25;
    const m = Math.max(2, Math.round((w / 4.8) * 60));
    return `${w < 1 ? `${Math.round(w * 1000)}m` : `${w.toFixed(1)} km`} · ${m} min walk`;
  }

  function sortBarsList(list) {
    return list.sort((a, b) => {
      if (state.filters.sort === 'name') return a.name.localeCompare(b.name);
      if (state.filters.sort === 'rating') {
        const ra = getRecord(a.id).rating || a.googleRating || 4.5;
        const rb = getRecord(b.id).rating || b.googleRating || 4.5;
        return rb - ra || (b.reviewCount || 0) - (a.reviewCount || 0) || a.name.localeCompare(b.name);
      }
      // Curated Rank: World's 50 Best -> Asia's 50 Best -> 50 Discovery (by rating) -> Central Area 4.6★+ (by rating & reviews)
      const tierScore = x => {
        if (x.worldRank) return x.worldRank;
        if (x.asiaRank) return 100 + x.asiaRank;
        if (x.source === 'the50' || x.the50Url) return 300;
        return 500;
      };
      const ta = tierScore(a), tb = tierScore(b);
      if (ta !== tb) return ta - tb;
      const ga = a.googleRating || 4.5, gb = b.googleRating || 4.5;
      if (gb !== ga) return gb - ga;
      return (b.reviewCount || 0) - (a.reviewCount || 0) || a.name.localeCompare(b.name);
    });
  }

  function barAlcoholText(bar) {
    const alc = bar.alcohol || {};
    return [
      ...Object.keys(alc.specialties || {}),
      ...Object.values(alc.specialties || {}),
      ...Object.keys(alc.serves || {}),
      ...Object.values(alc.serves || {})
    ].join(' ');
  }

  function getFilteredBars(opts = {}) {
    const ignoreAlcohol = !!opts.ignoreAlcohol;
    const q = normalizeText(state.filters.search);
    const qSyns = q ? getSubstyleSynonyms(q) : null;
    const parsedAlc = !ignoreAlcohol ? resolveAlcoholQuery(state.filters.alcohol) : null;

    const list = getAllBars().filter(b => {
      const r = getRecord(b.id);
      if (state.filters.cat !== 'all' && !(b.cats || []).includes(state.filters.cat)) return false;
      if (state.filters.area !== 'all' && b.area !== state.filters.area) return false;
      if (state.filters.status === 'visited' && !r.visited) return false;
      if (state.filters.status === 'unvisited' && r.visited) return false;
      if (state.filters.status === 'wishlist' && !r.wishlist) return false;
      if (parsedAlc && !matchBarAlcohol(b, parsedAlc)) return false;
      if (q) {
        const hay = normalizeText(`${b.name} ${b.area} ${b.landmark} ${b.address} ${b.style} ${b.signature} ${b.summary} ${barAlcoholText(b)} ${r.drink} ${r.notes}`);
        if (!hay.includes(q) && !(qSyns && qSyns.some(s => hasPhrasePrefix(hay, s)))) return false;
      }
      return true;
    });

    return sortBarsList(list);
  }

  // ==================== AIRBNB CARD TEMPLATE ====================
  function listingCardHtml(bar, alcoholMatch) {
    const r = getRecord(bar.id);
    const ratingVal = r.rating ? `${r.rating}.0` : (bar.googleRating ? bar.googleRating.toFixed(1) : '4.6');
    const pourHtml = alcoholMatch
      ? `<div class="card-pour-note ${alcoholMatch.tier === 'specialty' ? 'specialty' : ''}">
          <span class="card-pour-badge">${alcoholMatch.tier === 'specialty' ? '★ Specialty' : alcoholMatch.emoji}</span>${esc(alcoholMatch.note)}
        </div>`
      : '';

    return `
      <article class="listing-card" data-open="${bar.id}">
        <div class="card-photo-box">
          <img class="card-photo" src="${photoSrc(bar)}" alt="${esc(bar.name)}" loading="lazy" />
          ${bar.ribbon ? `<span class="card-ribbon">${esc(bar.ribbon)}</span>` : ''}
          <button class="card-heart" data-heart="${bar.id}" aria-label="${r.wishlist ? 'Remove from wishlists' : 'Save to wishlists'}">
            <svg width="24" height="24" viewBox="0 0 32 32" style="display:block;overflow:visible;">
              <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"
                fill="${r.wishlist ? '#6D1B2B' : 'rgba(0,0,0,0.48)'}" stroke="#ffffff" stroke-width="2.2"/>
            </svg>
          </button>
          ${r.visited ? `<span class="card-visited-pill">✓ Visited</span>` : ''}
        </div>

        <div class="card-meta">
          <div class="card-row-1">
            <div class="card-title">${esc(bar.name)}</div>
            <div class="card-rating ${r.rating ? 'personal' : ''}">★ ${ratingVal}</div>
          </div>
          <div class="card-sub">${esc(bar.area)} · ${esc(bar.style)}</div>
          <div class="card-sub">${esc(bar.landmark)} · ${esc(bar.shortHours)}</div>
          <div class="card-price-row"><strong>${esc(bar.avgDrink || bar.price)}</strong> avg drink</div>
          ${pourHtml}
        </div>
      </article>
    `;
  }

  // ==================== DESTINATION PICKER SHEET (REGION-GROUPED + SEARCH) ====================
  function renderCountryPickerGrid() {
    const gridEl = document.getElementById('countryPickerGrid');
    if (!gridEl) return;
    const q = (state.countrySearch || '').trim().toLowerCase();
    const clearBtn = document.getElementById('btnCountrySearchClear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !q);

    const totalBars = COUNTRY_ORDER.reduce((sum, code) => sum + getAllBars(code).length, 0);
    const totalPill = document.getElementById('destTotalPill');
    if (totalPill) totalPill.textContent = `${totalBars} bars · ${COUNTRY_ORDER.length} cities`;

    const matchesQuery = code => {
      if (!q) return true;
      const c = countries[code];
      const meta = COUNTRY_META[code] || {};
      const hay = [
        c.name,
        c.shortLabel,
        c.dropdownTitle,
        c.dropdownSub,
        meta.countryName || '',
        meta.keywords || '',
        ...(c.areas || [])
      ].join(' ').toLowerCase();
      return q.split(/\s+/).every(tok => hay.includes(tok));
    };

    const groupedCodes = new Set();
    const sections = COUNTRY_REGIONS.map(reg => {
      const codes = reg.codes.filter(code => COUNTRY_ORDER.includes(code) && matchesQuery(code));
      codes.forEach(c => groupedCodes.add(c));
      return { label: reg.label, codes };
    }).filter(s => s.codes.length > 0);

    const extraCodes = COUNTRY_ORDER.filter(code => !groupedCodes.has(code) && matchesQuery(code));
    if (extraCodes.length) {
      sections.push({ label: 'More Destinations', codes: extraCodes });
    }

    if (!sections.length) {
      gridEl.innerHTML = `<div class="dest-empty">No destinations match "<strong>${esc(state.countrySearch)}</strong>". Try Singapore, Bangkok, Japan, or Hong Kong.</div>`;
      return;
    }

    gridEl.innerHTML = sections.map(sec => {
      const regionBars = sec.codes.reduce((sum, code) => sum + getAllBars(code).length, 0);
      return `
        <div class="dest-region-group">
          <div class="dest-region-head">
            <span class="dest-region-title">${esc(sec.label)}</span>
            <span class="dest-region-count">${sec.codes.length} ${sec.codes.length === 1 ? 'city' : 'cities'} · ${regionBars} bars</span>
          </div>
          <div class="dest-card-grid" role="listbox" aria-label="${esc(sec.label)}">
            ${sec.codes.map(code => {
              const c = countries[code];
              const meta = COUNTRY_META[code] || {};
              const count = getAllBars(code).length;
              const active = code === state.country;
              const subLine = meta.countryName && meta.countryName.toLowerCase() !== (c.name || '').toLowerCase()
                ? `${meta.countryName} · ${count} bars`
                : `${count} bars`;
              return `
                <button type="button" class="dest-card ${active ? 'active' : ''}" role="option" aria-selected="${active}" data-country-pick="${code}">
                  <span class="dest-card-flag">${COUNTRY_FLAGS[code] || ''}</span>
                  <span class="dest-card-body">
                    <div class="dest-card-name">${esc(c.name)}</div>
                    <div class="dest-card-meta">${esc(subLine)}</div>
                    <div class="dest-card-areas">${esc(c.dropdownSub)}</div>
                  </span>
                  ${active ? '<span class="dest-card-check" aria-hidden="true">✓</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCountryPickers() {
    const cfg = getCountryConfig();
    const flagSvg = COUNTRY_FLAGS[state.country] || COUNTRY_FLAGS.sg;
    const shortCode = COUNTRY_SHORT_CODES[state.country] || state.country.toUpperCase();
    const deskFlag = document.getElementById('desktopCountryFlag');
    const mobFlag = document.getElementById('mobileCountryFlag');
    const deskLabel = document.getElementById('desktopCountryLabel');
    const mobCode = document.getElementById('mobileCountryCode');
    const deskBtn = document.getElementById('btnDesktopCountry');
    const mobBtn = document.getElementById('btnMobileCountry');
    const sheetBackdrop = document.getElementById('countrySheetBackdrop');

    if (deskFlag) deskFlag.innerHTML = flagSvg;
    if (mobFlag) mobFlag.innerHTML = flagSvg;
    if (deskLabel) deskLabel.textContent = cfg.name || cfg.shortLabel;
    if (mobCode) mobCode.textContent = shortCode;
    if (deskBtn) {
      deskBtn.setAttribute('aria-label', `Switch destination (${cfg.dropdownTitle})`);
      deskBtn.setAttribute('aria-expanded', String(Boolean(state.countryMenuOpen)));
    }
    if (mobBtn) {
      mobBtn.setAttribute('aria-label', `Switch destination (${cfg.dropdownTitle})`);
      mobBtn.setAttribute('aria-expanded', String(Boolean(state.countryMenuOpen)));
    }

    if (sheetBackdrop) {
      sheetBackdrop.classList.toggle('hidden', !state.countryMenuOpen);
    }
    if (state.countryMenuOpen) {
      renderCountryPickerGrid();
    }
  }

  function openCountryMenu() {
    state.countryMenuOpen = true;
    state.countrySearch = '';
    const input = document.getElementById('countrySearchInput');
    if (input) input.value = '';
    renderCountryPickers();
    // Auto-focus search only on desktop viewports so iOS doesn't force the virtual keyboard open
    if (input && window.innerWidth >= 768) {
      setTimeout(() => input.focus(), 60);
    }
  }

  function closeCountryMenu() {
    if (!state.countryMenuOpen) return;
    state.countryMenuOpen = false;
    state.countrySearch = '';
    const input = document.getElementById('countrySearchInput');
    if (input) input.value = '';
    renderCountryPickers();
  }

  function toggleCountryMenu() {
    if (state.countryMenuOpen) {
      closeCountryMenu();
    } else {
      openCountryMenu();
    }
  }

  function selectCountry(code) {
    if (!COUNTRY_ORDER.includes(code)) return;
    state.countryMenuOpen = false;
    state.countrySearch = '';
    const input = document.getElementById('countrySearchInput');
    if (input) input.value = '';
    if (code === state.country) {
      renderCountryPickers();
      return;
    }
    state.country = code;
    state.filters = { search: '', cat: 'all', area: 'all', status: 'all', sort: 'rank', alcohol: '' };
    state.alcoholDraft = '';
    state.selectedMapId = null;
    state.mapLayers = { showCrawl: false, onlyWishlist: false, onlyVisited: false };
    if (state.detailId) closeDetail();
    const crawlSearchEl = document.getElementById('crawlSearch');
    if (crawlSearchEl) crawlSearchEl.value = '';
    saveState();

    if (state.leaflet.map) {
      configureMapForCountry(true);
    }
    renderAll();
    const cfg = getCountryConfig();
    showToast(`Switched to ${cfg.dropdownTitle} (${getAllBars().length} bars)`);
  }

  // ==================== RENDERING ====================
  function renderCategoryRail() {
    document.getElementById('catRail').innerHTML = CATEGORIES.map(c => `
      <button class="cat-item ${state.filters.cat === c.id ? 'active' : ''}" data-cat="${c.id}" role="tab">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">${c.icon}</svg>
        <span>${c.label}</span>
      </button>
    `).join('');
  }

  function renderHeaderState() {
    const cfg = getCountryConfig();
    const filtered = getFilteredBars();
    const allCountryBars = getAllBars();
    const crawl = getCrawl().filter(id => allCountryBars.some(b => b.id === id));
    const visitedCount = allCountryBars.filter(b => getRecord(b.id).visited).length;

    document.title = `BarSeat by B.Seat — ${cfg.city} Bar Guide`;
    const brandEl = document.getElementById('brandText');
    if (brandEl) brandEl.textContent = 'BarSeat';

    document.getElementById('deskCrawlCount').textContent = crawl.length;
    document.getElementById('deskVisitedCount').textContent = visitedCount;
    document.getElementById('mobCrawlBadge').textContent = crawl.length;
    document.getElementById('mobCrawlBadge').classList.toggle('hidden', crawl.length === 0);

    // Search pill text
    const areaTxt = state.filters.area === 'all' ? cfg.regionLabel : state.filters.area;
    const catObj = CATEGORIES.find(c => c.id === state.filters.cat) || CATEGORIES[0];
    document.getElementById('dsArea').textContent = state.filters.area === 'all' ? cfg.searchPlaceholder : state.filters.area;
    document.getElementById('dsCat').textContent = catObj.label;
    document.getElementById('dsQuery').textContent = state.filters.search ? state.filters.search : `${filtered.length} bar${filtered.length === 1 ? '' : 's'}`;

    const activeF = (state.filters.area !== 'all' ? 1 : 0) + (state.filters.status !== 'all' ? 1 : 0) + (state.filters.sort !== 'rank' ? 1 : 0) + (state.filters.search ? 1 : 0);
    document.getElementById('mspTitle').textContent = state.filters.search ? state.filters.search : 'Where to drink?';
    document.getElementById('mspSub').textContent = `${areaTxt} · ${filtered.length} bar${filtered.length === 1 ? '' : 's'}${activeF ? ' · Filtered' : ''}`;

    // Alcohol Search Top-Bar Triggers (Desktop + Mobile)
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);
    const btnDeskAlc = document.getElementById('btnDesktopAlcohol');
    const btnMobAlc = document.getElementById('btnMobileAlcohol');
    const deskAlcClear = document.getElementById('desktopAlcoholClear');
    if (parsedAlc) {
      btnDeskAlc.classList.add('active');
      document.getElementById('desktopAlcoholLabel').textContent = `${parsedAlc.emoji} ${parsedAlc.displayLabel}`;
      deskAlcClear.classList.remove('hidden');
      btnMobAlc.classList.add('active');
      document.getElementById('mobileAlcoholLabel').textContent = `${parsedAlc.emoji} ${parsedAlc.displayLabel}`;
    } else {
      btnDeskAlc.classList.remove('active');
      document.getElementById('desktopAlcoholLabel').textContent = 'Alcohol search';
      deskAlcClear.classList.add('hidden');
      btnMobAlc.classList.remove('active');
      document.getElementById('mobileAlcoholLabel').textContent = 'Alcohol';
    }

    document.getElementById('desktopFilterText').textContent = activeF ? `Filters (${activeF})` : 'Filters';

    // Tab visibility
    document.querySelectorAll('.tabbar-btn, .nav-ghost[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });

    const isExplore = state.tab === 'explore';
    document.getElementById('catRailWrap').classList.toggle('hidden', !isExplore);
    document.getElementById('mobileSearchWrap').classList.toggle('hidden', !isExplore);
    document.getElementById('tabExplore').classList.toggle('hidden', !isExplore || state.mapOpen);
    document.getElementById('mapScreen').classList.toggle('hidden', !isExplore || !state.mapOpen);
    document.getElementById('btnToggleMap').classList.toggle('hidden', !isExplore);
    document.getElementById('tabWishlists').classList.toggle('hidden', state.tab !== 'wishlists');
    document.getElementById('tabCrawl').classList.toggle('hidden', state.tab !== 'crawl');
    document.getElementById('tabPassport').classList.toggle('hidden', state.tab !== 'passport');

    // Floating button label
    document.getElementById('toggleMapLabel').textContent = state.mapOpen ? 'Show list' : 'Show map';
    document.getElementById('toggleMapIcon').innerHTML = state.mapOpen
      ? '<path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>'
      : '<path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" stroke-linecap="round" stroke-linejoin="round"/>';
    renderCountryPickers();
    renderMapDistrictPills();
    renderMapLayerPills();
    syncHeaderHeight();
  }

  function syncHeaderHeight() {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--header-h', `${h}px`);
  }

  function renderExploreGrid() {
    const list = getFilteredBars();
    const el = document.getElementById('exploreGrid');
    const banner = document.getElementById('alcoholBanner');
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);

    if (!parsedAlc) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      if (!list.length) {
        el.innerHTML = `<div style="grid-column:1/-1;padding:64px 20px;text-align:center;">
          <div style="font-size:18px;font-weight:700;">No exact matches</div>
          <div style="font-size:14px;color:var(--ink-secondary);margin-top:6px;">Try changing your district or clearing filters.</div>
          <button id="emptyResetBtn" class="btn-outline" style="margin-top:16px;">Remove all filters</button>
        </div>`;
        document.getElementById('emptyResetBtn').onclick = resetFilters;
        return;
      }
      el.innerHTML = list.map(b => listingCardHtml(b)).join('');
      return;
    }

    // Grouped Alcohol Search mode: "Specializes in" first -> "Also serves" second
    const specItems = [];
    const servesItems = [];
    list.forEach(b => {
      const m = matchBarAlcohol(b, parsedAlc);
      if (!m) return;
      if (m.tier === 'specialty') specItems.push({ bar: b, match: m });
      else servesItems.push({ bar: b, match: m });
    });

    if (state.filters.sort === 'rank') {
      specItems.sort((a, b) => alcoholRelevanceScore(b.bar, b.match, parsedAlc) - alcoholRelevanceScore(a.bar, a.match, parsedAlc) || (b.bar.reviewCount || 0) - (a.bar.reviewCount || 0));
      servesItems.sort((a, b) => alcoholRelevanceScore(b.bar, b.match, parsedAlc) - alcoholRelevanceScore(a.bar, a.match, parsedAlc) || (b.bar.reviewCount || 0) - (a.bar.reviewCount || 0));
    }

    const total = specItems.length + servesItems.length;
    const breakdownParts = [];
    if (specItems.length) breakdownParts.push(`${specItems.length} specialize`);
    if (servesItems.length) breakdownParts.push(`${servesItems.length} also serve`);
    const subText = total
      ? `${total} bar${total === 1 ? '' : 's'} serving ${parsedAlc.displayLabel} (${breakdownParts.join(' · ')})`
      : `No bars match "${parsedAlc.displayLabel}" with your current district/category filters`;

    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="alcohol-banner-left">
        <div class="alcohol-banner-emoji">${parsedAlc.emoji}</div>
        <div style="min-width:0;">
          <div class="alcohol-banner-title">Alcohol Search: ${esc(parsedAlc.displayLabel)}</div>
          <div class="alcohol-banner-sub">${esc(subText)}</div>
        </div>
      </div>
      <div class="alcohol-banner-actions">
        <button id="btnBannerSwitchAlcohol" class="mini-cta">Switch drink</button>
        <button id="btnBannerClearAlcohol" class="mini-cta primary">Clear ✕</button>
      </div>
    `;
    document.getElementById('btnBannerSwitchAlcohol').onclick = openAlcoholSheet;
    document.getElementById('btnBannerClearAlcohol').onclick = clearAlcoholSearch;

    if (!total) {
      el.innerHTML = `<div style="grid-column:1/-1;padding:56px 20px;text-align:center;">
        <div style="font-size:18px;font-weight:700;">No bars found for "${esc(parsedAlc.displayLabel)}"</div>
        <div style="font-size:14px;color:var(--ink-secondary);margin-top:6px;">Try switching drinks, searching a broader spirit, or clearing district/category filters.</div>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button id="emptySwitchAlcBtn" class="btn-rausch" style="padding:10px 18px;font-size:14px;">Switch drink</button>
          <button id="emptyResetBtn" class="btn-outline" style="padding:10px 18px;font-size:14px;">Reset all filters</button>
        </div>
      </div>`;
      document.getElementById('emptySwitchAlcBtn').onclick = openAlcoholSheet;
      document.getElementById('emptyResetBtn').onclick = resetFilters;
      return;
    }

    let html = '';
    if (specItems.length) {
      html += `
        <div class="alcohol-group-header specialty">
          <div class="alcohol-group-title">
            <span class="alcohol-group-star">★</span>
            <span>Specializes in ${esc(parsedAlc.displayLabel)}</span>
          </div>
          <span class="alcohol-group-count">${specItems.length} bar${specItems.length === 1 ? '' : 's'}</span>
        </div>
      `;
      html += specItems.map(({ bar, match }) => listingCardHtml(bar, match)).join('');
    }
    if (servesItems.length) {
      html += `
        <div class="alcohol-group-header secondary">
          <div class="alcohol-group-title">
            <span>Also serves ${esc(parsedAlc.displayLabel)}</span>
          </div>
          <span class="alcohol-group-count">${servesItems.length} bar${servesItems.length === 1 ? '' : 's'}</span>
        </div>
      `;
      html += servesItems.map(({ bar, match }) => listingCardHtml(bar, match)).join('');
    }
    el.innerHTML = html;
  }

  function renderWishlists() {
    const cfg = getCountryConfig();
    const saved = getAllBars().filter(b => getRecord(b.id).wishlist);
    document.getElementById('wishlistSub').textContent = saved.length
      ? `${saved.length} saved bar${saved.length === 1 ? '' : 's'} for your ${cfg.city} itinerary`
      : 'Tap the heart on any bar to save it for your next night out.';
    const el = document.getElementById('wishlistGrid');
    el.innerHTML = saved.length
      ? saved.map(b => listingCardHtml(b)).join('')
      : `<div style="grid-column:1/-1;padding:60px 16px;text-align:center;color:var(--ink-secondary);font-size:15px;">Your ${esc(cfg.city)} wishlist is empty.</div>`;
  }

  function renderPassport() {
    const cfg = getCountryConfig();
    const all = getAllBars();
    const visited = all.filter(b => getRecord(b.id).visited);
    const pct = all.length ? Math.round((visited.length / all.length) * 100) : 0;
    const subEl = document.getElementById('passportSub');
    if (subEl) subEl.textContent = `Track visited bars, ratings, and tasting notes across ${cfg.city}.`;
    const lblEl = document.getElementById('passportProgressLabel');
    if (lblEl) lblEl.textContent = `${cfg.city} Bar Passport Progress`;
    document.getElementById('passportHeadline').textContent = `${visited.length} of ${all.length} bars visited (${pct}%)`;
    document.getElementById('passportBarFill').style.width = `${pct}%`;

    const el = document.getElementById('passportGrid');
    el.innerHTML = visited.length
      ? visited.map(b => listingCardHtml(b)).join('')
      : `<div style="grid-column:1/-1;padding:48px 16px;text-align:center;color:var(--ink-secondary);font-size:15px;">Open any bar and tap <strong>Check in</strong> to stamp your ${esc(cfg.city)} bar passport.</div>`;
  }

  function renderCrawl() {
    const cfg = getCountryConfig();
    const all = getAllBars();
    const crawlIds = getCrawl();
    const stops = crawlIds.map(id => all.find(b => b.id === id)).filter(Boolean);
    const crawlBtn = document.getElementById('btnOpenCrawlGmaps');
    if (crawlBtn) {
      crawlBtn.href = crawlMapUrl(stops);
      if (usesAmap()) {
        crawlBtn.textContent = stops.length === 2
          ? 'Open Walking Route in Amap ↗'
          : (stops.length === 1 ? 'Open Stop in Amap ↗' : 'Open All Stops in Amap ↗');
      } else {
        crawlBtn.textContent = 'Open Walking Route in Google Maps ↗';
      }
    }

    const crawlSearchEl = document.getElementById('crawlSearch');
    if (crawlSearchEl) crawlSearchEl.placeholder = cfg.crawlSearchPlaceholder || `Search ${cfg.city} bars to add...`;

    const presetGrid = document.getElementById('presetGrid');
    if (presetGrid) {
      const pIds = cfg.presetIds || [];
      presetGrid.innerHTML = pIds.map(pid => {
        const pr = presets[pid];
        if (!pr) return '';
        return `
          <button data-preset="${esc(pid)}" class="preset-card">
            <div style="font-size:14.5px;font-weight:700;">${esc(pr.title)}</div>
            <div style="font-size:13px;color:var(--ink-secondary);margin-top:3px;">${esc(pr.subtitle || `${pr.stops.length} stops`)}</div>
          </button>
        `;
      }).join('');
    }

    let km = 0;
    for (let i = 1; i < stops.length; i++) km += distKm(stops[i - 1], stops[i]);
    const mins = stops.length > 1 ? Math.round(((km * 1.25) / 4.8) * 60) : 0;
    document.getElementById('crawlSub').textContent = stops.length
      ? `${stops.length} stop${stops.length === 1 ? '' : 's'} · ${(km * 1.25).toFixed(1)} km · ~${mins} min total walking`
      : `Add stops below or pick a curated ${cfg.city} bar crawl.`;

    const listEl = document.getElementById('crawlList');
    if (!stops.length) {
      listEl.innerHTML = `<div style="padding:36px;text-align:center;border:1px dashed var(--border-strong);border-radius:16px;color:var(--ink-secondary);font-size:14px;">No stops planned yet.</div>`;
    } else {
      const walkLbl = usesAmap() ? 'Amap Walk ↗' : 'Walk ↗';
      listEl.innerHTML = stops.map((bar, idx) => `
        ${idx > 0 ? `<div class="walk-step"><span class="walk-bar"></span><span>${formatWalk(distKm(stops[idx - 1], bar))}</span><a href="${dirMapUrl(bar, stops[idx - 1])}" target="_blank" rel="noopener noreferrer" class="walk-step-link">${walkLbl}</a></div>` : ''}
        <div class="crawl-stop-card">
          <span class="crawl-num">${idx + 1}</span>
          <img class="crawl-thumb" src="${photoSrc(bar)}" alt="${esc(bar.name)}" data-open="${bar.id}" style="cursor:pointer;" />
          <div style="flex:1;min-width:0;cursor:pointer;" data-open="${bar.id}">
            <div class="card-title">${esc(bar.name)}</div>
            <div class="card-sub">${esc(bar.area)} · ${esc(bar.landmark)}</div>
            <div class="card-sub" style="font-size:12.5px;">${esc(bar.shortHours)}</div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button data-mv="${idx}:-1" ${idx === 0 ? 'disabled' : ''} class="filter-circle-btn" style="width:32px;height:32px;opacity:${idx === 0 ? 0.3 : 1};">↑</button>
            <button data-mv="${idx}:1" ${idx === stops.length - 1 ? 'disabled' : ''} class="filter-circle-btn" style="width:32px;height:32px;opacity:${idx === stops.length - 1 ? 0.3 : 1};">↓</button>
            <button data-del="${bar.id}" class="filter-circle-btn" style="width:32px;height:32px;">✕</button>
          </div>
        </div>
      `).join('');
    }

    const q = normalizeText(crawlSearchEl ? crawlSearchEl.value : '');
    const qSyns = q ? getSubstyleSynonyms(q) : null;
    const avail = all.filter(b => {
      if (crawlIds.includes(b.id)) return false;
      if (!q) return true;
      const hay = normalizeText(`${b.name} ${b.area} ${b.style} ${b.signature} ${barAlcoholText(b)}`);
      return hay.includes(q) || !!(qSyns && qSyns.some(s => hasPhrasePrefix(hay, s)));
    }).slice(0, 12);
    document.getElementById('crawlAddList').innerHTML = avail.map(b => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:14px;">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;">
          <img src="${photoSrc(b)}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
          <div style="min-width:0;">
            <div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(b.name)}</div>
            <div style="font-size:12.5px;color:var(--ink-secondary);">${esc(b.area)} ${b.asiaRank ? `· Asia #${b.asiaRank}` : (b.worldRank ? `· World #${b.worldRank}` : (b.googleRating ? `· ${b.googleRating.toFixed(1)}★` : ''))}</div>
          </div>
        </div>
        <button data-add="${b.id}" class="mini-cta">+ Add</button>
      </div>
    `).join('');
  }

  // ==================== ALCOHOL SEARCH MODAL SHEET ====================
  function openAlcoholSheet() {
    state.alcoholDraft = state.filters.alcohol || '';
    const input = document.getElementById('alcoholSearchInput');
    input.value = state.alcoholDraft;
    renderAlcoholSheet();
    document.getElementById('alcoholSheetBackdrop').classList.remove('hidden');
  }

  function closeAlcoholSheet() {
    document.getElementById('alcoholSheetBackdrop').classList.add('hidden');
  }

  function applyAlcoholSearch(queryStr, opts = {}) {
    const clean = String(queryStr || '').trim();
    state.filters.alcohol = clean;
    state.alcoholDraft = clean;
    if (state.tab !== 'explore') state.tab = 'explore';
    closeAlcoholSheet();
    renderAll();

    const parsed = resolveAlcoholQuery(clean);
    if (parsed) {
      const matched = getFilteredBars();
      if (state.mapOpen && matched.length) {
        setTimeout(() => fitMapToBars(matched), 80);
      }
      if (!opts.silent) {
        showToast(`${parsed.emoji} ${matched.length} bar${matched.length === 1 ? '' : 's'} serving ${parsed.displayLabel}`);
      }
    } else if (!opts.silent) {
      showToast('Showing all bars');
    }
  }

  function clearAlcoholSearch() {
    state.filters.alcohol = '';
    state.alcoholDraft = '';
    closeAlcoholSheet();
    renderAll();
    showToast('Alcohol search cleared');
  }

  function renderAlcoholSheet() {
    const baseBars = getFilteredBars({ ignoreAlcohol: true });
    const draft = (state.alcoholDraft || '').trim();
    const parsedDraft = resolveAlcoholQuery(draft);

    const hdrClear = document.getElementById('btnAlcoholHeaderClear');
    hdrClear.classList.remove('hidden');
    hdrClear.style.visibility = (!state.filters.alcohol && !draft) ? 'hidden' : 'visible';
    hdrClear.disabled = !state.filters.alcohol && !draft;
    document.getElementById('btnAlcoholInputClear').classList.toggle('hidden', !draft);

    // Live instant preview box when user types a drink
    const previewEl = document.getElementById('alcoholLivePreview');
    const applyBtn = document.getElementById('btnApplyAlcoholSheet');
    if (parsedDraft) {
      const res = countAlcoholMatches(baseBars, parsedDraft);
      previewEl.classList.remove('hidden');
      const topSpecPills = res.specialty.slice(0, 4).map(({ bar }) => `<span class="alcohol-live-bar-pill">★ ${esc(bar.name)}</span>`).join('');
      const summaryLeft = `${parsedDraft.emoji} "${esc(parsedDraft.displayLabel)}"`;
      const summaryRight = res.total
        ? `${res.specialty.length} specialize · ${res.serves.length} also serve`
        : 'No matches';
      previewEl.innerHTML = `
        <div class="alcohol-live-summary">
          <span>${summaryLeft}</span>
          <span style="font-size:12.5px;font-weight:600;color:var(--ink-secondary);">${summaryRight}</span>
        </div>
        ${topSpecPills ? `<div class="alcohol-live-tags">${topSpecPills}${res.specialty.length > 4 ? `<span class="alcohol-live-bar-pill">+${res.specialty.length - 4} more</span>` : ''}</div>` : ''}
      `;
      applyBtn.textContent = res.total
        ? `Show ${res.total} bar${res.total === 1 ? '' : 's'}`
        : `Search "${parsedDraft.displayLabel}"`;
    } else {
      previewEl.classList.add('hidden');
      previewEl.innerHTML = '';
      applyBtn.textContent = `Show all ${baseBars.length} bars`;
    }

    // One-tap spirit & drink chip grid with live counts
    const activeCatId = parsedDraft && parsedDraft.mode === 'broad' ? parsedDraft.catId : null;
    document.getElementById('alcoholChipGrid').innerHTML = alcoholCatalog.map(item => {
      const counts = countAlcoholMatches(baseBars, item.id);
      const isAct = activeCatId === item.id;
      const metaText = counts.specialty.length
        ? `${counts.specialty.length} specialist · ${counts.total} total`
        : `${counts.total} bar${counts.total === 1 ? '' : 's'}`;
      return `
        <button type="button" class="alcohol-chip ${isAct ? 'active' : ''}" data-alc-pick="${esc(item.label)}">
          <span class="alcohol-chip-emoji">${item.emoji}</span>
          <div style="min-width:0;">
            <div class="alcohol-chip-name">${esc(item.label)}</div>
            <div class="alcohol-chip-meta">${metaText}</div>
          </div>
        </button>
      `;
    }).join('');

    // Popular cravings pills
    const normDraft = normalizeText(draft);
    document.getElementById('alcoholPopularPills').innerHTML = popularAlcoholSearches.map(term => {
      const isAct = normDraft === normalizeText(term);
      return `<button type="button" class="pill-opt ${isAct ? 'active' : ''}" data-alc-pick="${esc(term)}">${esc(term)}</button>`;
    }).join('');
  }

  // ==================== AIRBNB FULL-SCREEN LISTING DETAIL SHEET ====================
  function openDetail(id) {
    const bar = getBarById(id);
    if (!bar) return;
    state.detailId = id;
    document.getElementById('detailBackdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderDetailSheet();
  }

  function destroyDetailMiniMap() {
    if (state.detailMiniMap.layer) {
      try { state.detailMiniMap.layer.remove(); } catch (e) {}
      state.detailMiniMap.layer = null;
    }
    if (state.detailMiniMap.map) {
      try { state.detailMiniMap.map.remove(); } catch (e) {}
      state.detailMiniMap.map = null;
    }
  }

  function mountDetailMiniMap(bar) {
    destroyDetailMiniMap();
    const container = document.getElementById('detailMiniMap');
    if (!container || !window.L) return;

    const mini = L.map(container, {
      zoomControl: true,
      attributionControl: false,
      scrollWheelZoom: false,
      center: [bar.lat, bar.lng],
      zoom: 16
    });
    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(mini);

    let baseLayer = null;
    if (typeof L.maplibreGL === 'function' && supportsWebGL()) {
      try {
        baseLayer = L.maplibreGL({
          style: OPENFREEMAP_STYLES.default,
          interactive: false,
          attribution: OPENFREEMAP_ATTR
        });
        baseLayer.getAttribution = () => OPENFREEMAP_ATTR;
        baseLayer.addTo(mini);
      } catch (e) {
        baseLayer = null;
      }
    }
    if (!baseLayer) {
      baseLayer = L.tileLayer(OSM_FALLBACK_TILE, {
        maxZoom: 19,
        attribution: OSM_FALLBACK_ATTR
      }).addTo(mini);
    }

    const pinIcon = L.divIcon({
      className: 'leaflet-div-icon',
      html: `<div class="airbnb-marker active" style="pointer-events:none;"><span>${esc(bar.name)}</span></div>`,
      iconSize: [0, 0]
    });
    L.marker([bar.lat, bar.lng], { icon: pinIcon, interactive: false }).addTo(mini);

    state.detailMiniMap.map = mini;
    state.detailMiniMap.layer = baseLayer;

    const resizeMini = () => {
      if (state.detailMiniMap.map !== mini) return;
      try { mini.invalidateSize(false); } catch (e) {}
      if (baseLayer && baseLayer._glMap && typeof baseLayer._glMap.resize === 'function') {
        try { baseLayer._glMap.resize(); } catch (e) {}
      }
    };
    requestAnimationFrame(resizeMini);
    setTimeout(resizeMini, 140);
  }

  function closeDetail() {
    closeReserveContactSheet();
    destroyDetailMiniMap();
    state.detailId = null;
    document.getElementById('detailBackdrop').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function safeExternalUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function closeReserveContactSheet() {
    const bd = document.getElementById('reserveSheetBackdrop');
    if (bd) bd.classList.add('hidden');
  }

  function openReserveContactSheet(bar) {
    const res = bar.reservation || {};
    const mapAppName = navProviderName(bar);
    const bookUrl = safeExternalUrl(res.url);
    const websiteUrl = safeExternalUrl(res.website);
    const igUrl = safeExternalUrl(res.instagramUrl);
    const phone = (res.phone || '').trim();
    const wechat = (res.wechat || '').trim();
    const telHref = phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '';
    const waDigits = (res.whatsapp || '').replace(/\D/g, '');
    const waMsg = encodeURIComponent(`Hi ${bar.name}, I'd like to enquire about a table reservation.`);
    const waHref = waDigits ? `https://wa.me/${waDigits}?text=${waMsg}` : '';
    const email = (res.email || '').trim();
    const mailHref = email ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Reservation Enquiry — ${bar.name}`)}` : '';

    const noteLower = (res.note || '').toLowerCase();
    let statusLabel = 'Contact to Reserve';
    let statusClass = '';
    if (bookUrl) {
      statusLabel = `Books via ${res.platform || 'Online'}`;
      statusClass = 'online';
    } else if (noteLower.includes('walk-in')) {
      statusLabel = noteLower.includes('instagram') ? 'Walk-in / IG DM' : (noteLower.includes('wechat') || noteLower.includes('dianping') ? 'Walk-in / WeChat' : 'Walk-in / Call');
    } else if (wechat) {
      statusLabel = 'WeChat / Phone';
    } else if (waDigits) {
      statusLabel = 'WhatsApp / Phone';
    }

    const defaultNote = bookUrl
      ? `Online reservations are available via ${res.platform || 'their booking page'}. You can also contact the bar directly below.`
      : (phone || wechat || waDigits || email || igUrl)
        ? 'No online reservation page is available for this bar. Contact them directly below to reserve or check table availability.'
        : `No online reservation link is listed for this bar. Check ${mapAppName} below for the latest phone number and booking details.`;

    const policyNote = res.note || defaultNote;

    const actions = [];

    if (bookUrl) {
      actions.push(`
        <a href="${esc(bookUrl)}" target="_blank" rel="noopener noreferrer" class="reserve-action-btn reserve-btn-rausch">
          <span class="reserve-action-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            <span class="reserve-action-label">Reserve online via ${esc(res.platform || 'Booking Page')}</span>
          </span>
          <span>↗</span>
        </a>
      `);
    }

    if (phone) {
      actions.push(`
        <div class="reserve-call-row">
          <a href="${esc(telHref)}" class="reserve-action-btn ${bookUrl ? 'reserve-btn-outline' : 'reserve-btn-primary'}" style="flex:1;">
            <span class="reserve-action-left">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <span class="reserve-action-label">Call ${esc(phone)}</span>
            </span>
            <span>↗</span>
          </a>
          <button type="button" id="resCopyPhoneBtn" class="reserve-copy-btn" data-copy-phone="${esc(phone)}" title="Copy phone number">Copy</button>
        </div>
      `);
    }

    if (wechat) {
      actions.push(`
        <button type="button" id="resCopyWechatBtn" class="reserve-action-btn reserve-btn-wechat" data-copy-wechat="${esc(wechat)}">
          <span class="reserve-action-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
            <span class="reserve-action-label">WeChat: ${esc(wechat)}</span>
          </span>
          <span style="font-size:12.5px;">Copy ID</span>
        </button>
      `);
    }

    if (waHref) {
      actions.push(`
        <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="reserve-action-btn reserve-btn-wa">
          <span class="reserve-action-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
            <span class="reserve-action-label">WhatsApp for Reservation</span>
          </span>
          <span>↗</span>
        </a>
      `);
    }

    if (igUrl) {
      actions.push(`
        <a href="${esc(igUrl)}" target="_blank" rel="noopener noreferrer" class="reserve-action-btn reserve-btn-ig">
          <span class="reserve-action-left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            <span class="reserve-action-label">Message ${esc(res.instagram || 'Instagram')}</span>
          </span>
          <span>↗</span>
        </a>
      `);
    }

    if (email) {
      actions.push(`
        <a href="${esc(mailHref)}" class="reserve-action-btn reserve-btn-outline">
          <span class="reserve-action-left">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>
            <span class="reserve-action-label">Email ${esc(email)}</span>
          </span>
          <span>↗</span>
        </a>
      `);
    }

    document.getElementById('reserveSheetTitle').textContent = bookUrl ? 'Reservation & Contact' : 'Contact for Reservation';
    document.getElementById('reserveSheetBody').innerHTML = `
      <div class="reserve-hero-card">
        <div class="reserve-hero-top">
          <div style="min-width:0;">
            <div class="reserve-bar-name">${esc(bar.name)}</div>
            <div class="reserve-bar-loc">${esc(bar.area)}${bar.landmark && bar.landmark !== bar.area ? ` · ${esc(bar.landmark)}` : ''}</div>
          </div>
          <span class="reserve-status-pill ${statusClass}">${esc(statusLabel)}</span>
        </div>
        <p class="reserve-policy-note">${esc(policyNote)}</p>
      </div>

      ${actions.length ? `<div class="reserve-action-list">${actions.join('')}</div>` : ''}

      <div class="reserve-info-card">
        <div class="reserve-info-row">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0;margin-top:2px;"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>
          <div>
            <strong>Opening hours</strong>
            ${esc(bar.hours || `Check ${mapAppName}`)}
          </div>
        </div>
        <div class="reserve-info-row">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="flex-shrink:0;margin-top:2px;"><path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
          <div>
            <strong>Address</strong>
            ${esc(bar.address)}
          </div>
        </div>
      </div>

      <div class="reserve-foot-links">
        ${websiteUrl ? `<a href="${esc(websiteUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="padding:10px 14px;font-size:13.5px;">Official Website ↗</a>` : ''}
        <a href="${placeMapUrl(bar)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="padding:10px 14px;font-size:13.5px;">${esc(mapAppName)} ↗</a>
      </div>
    `;

    const copyBtn = document.getElementById('resCopyPhoneBtn');
    if (copyBtn) {
      copyBtn.onclick = () => {
        const num = copyBtn.dataset.copyPhone;
        navigator.clipboard?.writeText(num)
          .then(() => showToast(`Copied ${num}`))
          .catch(() => showToast(num));
      };
    }

    const copyWechatBtn = document.getElementById('resCopyWechatBtn');
    if (copyWechatBtn) {
      copyWechatBtn.onclick = () => {
        const wid = copyWechatBtn.dataset.copyWechat;
        navigator.clipboard?.writeText(wid)
          .then(() => showToast(`Copied WeChat ID: ${wid}`))
          .catch(() => showToast(`WeChat: ${wid}`));
      };
    }

    document.getElementById('reserveSheetBackdrop').classList.remove('hidden');
  }

  function renderDetailPourHtml(bar) {
    const alc = bar.alcohol;
    if (!alc) return '';
    const specEntries = Object.entries(alc.specialties || {});
    const serveEntries = Object.entries(alc.serves || {});
    if (!specEntries.length && !serveEntries.length) return '';

    const specHtml = specEntries.map(([catId, note]) => {
      const item = getCatalogItem(catId) || { emoji: '🍸', label: catId };
      return `
        <button type="button" class="detail-pour-spec-card" data-detail-alc="${esc(item.label)}">
          <span class="detail-pour-spec-emoji">${item.emoji}</span>
          <div style="min-width:0;flex:1;">
            <div class="detail-pour-spec-title">★ Specializes in ${esc(item.label)}</div>
            <div class="detail-pour-spec-note">${esc(note)}</div>
          </div>
        </button>
      `;
    }).join('');

    const serveHtml = serveEntries.map(([catId, note]) => {
      const item = getCatalogItem(catId) || { emoji: '🍸', label: catId };
      return `<button type="button" class="detail-pour-pill" data-detail-alc="${esc(item.label)}" title="${esc(note)}">${item.emoji} ${esc(item.label)}</button>`;
    }).join('');

    return `
      <div class="detail-divider"></div>
      <div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <div style="font-size:18px;font-weight:700;">What they pour</div>
          <span style="font-size:12px;color:var(--ink-secondary);">Tap any drink to search</span>
        </div>
        ${specHtml ? `<div class="detail-pour-spec-list">${specHtml}</div>` : ''}
        ${serveHtml ? `<div style="font-size:12.5px;font-weight:600;color:var(--ink-secondary);margin-top:12px;">Also serves</div><div class="detail-pour-serves-row">${serveHtml}</div>` : ''}
      </div>
    `;
  }

  function renderDetailSheet() {
    const bar = getBarById(state.detailId);
    if (!bar) return;
    const barCfg = getCountryConfig(bar.country || 'sg');
    const r = getRecord(bar.id);
    const inCrawl = getCrawl().includes(bar.id);
    const isThe50 = bar.source === 'the50' || !!bar.the50Url;
    const res = bar.reservation || {};
    const reserveUrl = safeExternalUrl(res.url);
    const hasContactInfo = !!(res.phone || res.wechat || res.whatsapp || res.email || res.instagramUrl || res.website);

    let laurelLeft, laurelLeftSub, laurelMid, laurelMidSub;
    if (isThe50) {
      if (bar.asiaRank) {
        laurelLeft = `#${bar.asiaRank}`;
        laurelLeftSub = "Asia's Best";
        laurelMid = bar.worldRank ? `#${bar.worldRank}` : (bar.googleRating ? `${bar.googleRating.toFixed(1)} ★` : '4.6 ★');
        laurelMidSub = bar.worldRank ? "World's Best" : 'Rating';
      } else if (bar.worldRank) {
        laurelLeft = `#${bar.worldRank}`;
        laurelLeftSub = "World's Best";
        laurelMid = bar.googleRating ? `${bar.googleRating.toFixed(1)} ★` : '4.6 ★';
        laurelMidSub = 'Rating';
      } else {
        laurelLeft = '50';
        laurelLeftSub = 'Discovery';
        laurelMid = bar.googleRating ? `${bar.googleRating.toFixed(1)} ★` : '4.6 ★';
        laurelMidSub = 'Rating';
      }
    } else {
      laurelLeft = bar.googleRating ? `${bar.googleRating.toFixed(1)} ★` : '4.7 ★';
      laurelLeftSub = 'Rating';
      laurelMid = bar.reviewCount ? bar.reviewCount.toLocaleString() : 'Top Rated';
      laurelMidSub = bar.reviewCount ? 'Reviews' : barCfg.regionLabel;
    }
    const laurelRight = r.rating ? `${r.rating}.0 ★` : (r.visited ? '✓' : '—');
    const laurelRightSub = r.rating ? 'Your Rating' : (r.visited ? 'Visited' : 'Not rated');

    const isAmap = usesAmap(bar);
    const mapAppName = navProviderName(bar);
    const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`${bar.name}, ${bar.address}`)}&z=16&output=embed`;
    const mapEmbedInnerHtml = isAmap
      ? `<div id="detailMiniMap" class="detail-mini-map" aria-label="Map location for ${esc(bar.name)}"></div>`
      : `<iframe src="${embedMapUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Google Maps for ${esc(bar.name)}"></iframe>`;

    destroyDetailMiniMap();

    const reserveFeatureRowHtml = reserveUrl
      ? `
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round"/></svg>
            <div>
              <div class="feature-title">Online reservations</div>
              <div class="feature-desc">
                <a href="${esc(reserveUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;color:var(--ink);">Book a table via ${esc(res.platform || 'official page')} ↗</a>${hasContactInfo ? ` · <button type="button" id="detReserveContactLink" class="detail-inline-link">Contact details</button>` : ''}
              </div>
            </div>
          </div>`
      : `
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round"/></svg>
            <div>
              <div class="feature-title">${/walk-?ins?\s+only/i.test(res.note || '') ? 'Walk-in only' : 'Reservations &amp; contact'}</div>
              <div class="feature-desc">
                ${esc(res.note || 'No online booking link listed.')} <button type="button" id="detReserveContactLink" class="detail-inline-link">View contact details</button>
              </div>
            </div>
          </div>`;

    document.getElementById('detailScroll').innerHTML = `
      <div class="detail-hero-wrap">
        <img class="detail-hero" src="${photoSrc(bar)}" alt="${esc(bar.name)}" />
        <div class="hero-top-actions">
          <button id="detBack" class="hero-circle" aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12.5 5l-5 5 5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div style="display:flex;gap:10px;">
            <button id="detShare" class="hero-circle" aria-label="Share">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7M16 6l-4-4-4 4M12 2v13" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button id="detHeart" class="hero-circle" aria-label="Save">
              <svg width="19" height="19" viewBox="0 0 32 32"><path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z" fill="${r.wishlist ? '#6D1B2B' : 'none'}" stroke="${r.wishlist ? '#6D1B2B' : '#231619'}" stroke-width="2.4"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="detail-content">
        <div>
          <h1 class="detail-h1">${esc(bar.name)}</h1>
          <p class="detail-subtitle">${esc(bar.style)} in ${esc(bar.area)}, ${esc(barCfg.city)} · ${esc(bar.landmark)}</p>
        </div>

        <!-- Airbnb Guest Favourite Laurel Box -->
        <div class="laurel-box">
          <div>
            <div class="laurel-big">${laurelLeft}</div>
            <div class="laurel-label">${laurelLeftSub}</div>
          </div>
          <div class="laurel-div"></div>
          <div>
            <div class="laurel-big">${laurelMid}</div>
            <div class="laurel-label">${laurelMidSub}</div>
          </div>
          <div class="laurel-div"></div>
          <div>
            <div class="laurel-big">${laurelRight}</div>
            <div class="laurel-label">${laurelRightSub}</div>
          </div>
        </div>

        <!-- Clean Airbnb Highlights -->
        <div class="feature-list">
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h14l-7 8.5L5 4zm7 8.5V20m-4 0h8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <div>
              <div class="feature-title">Signature pour</div>
              <div class="feature-desc">${esc(bar.signature)}</div>
            </div>
          </div>
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>
            <div>
              <div class="feature-title">Opening hours</div>
              <div class="feature-desc">${esc(bar.hours)}</div>
            </div>
          </div>
          ${reserveFeatureRowHtml}
          ${bar.the50Url ? `
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8-4.2-4.1 5.9-.9L12 3z" stroke-linejoin="round"/></svg>
            <div>
              <div class="feature-title">Recognised by the50.com (2026)</div>
              <div class="feature-desc"><a href="${bar.the50Url}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;color:var(--ink);">Read official listing on the50.com ↗</a></div>
            </div>
          </div>` : `
          <div class="feature-row">
            <svg class="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4 7.2 16.9l.9-5.4-3.9-3.8 5.4-.8L12 2z" stroke-linejoin="round"/></svg>
            <div>
              <div class="feature-title">${esc(barCfg.regionLabel)} 4.6★+ Top Rated Pick</div>
              <div class="feature-desc">Rated ${bar.googleRating ? bar.googleRating.toFixed(1) : '4.6'}★${bar.reviewCount ? ` (${bar.reviewCount.toLocaleString()} reviews)` : ''}</div>
            </div>
          </div>`}
        </div>

        ${renderDetailPourHtml(bar)}

        <div class="detail-divider"></div>

        <div>
          <div style="font-size:18px;font-weight:700;margin-bottom:8px;">About this bar</div>
          <p style="margin:0;font-size:15px;line-height:1.6;color:var(--ink);">${esc(bar.summary)}</p>
        </div>

        <div class="detail-divider"></div>

        <!-- Where you'll be — Maps & Navigation section -->
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <div style="font-size:18px;font-weight:700;">Where you'll be</div>
            <div style="font-size:14px;color:var(--ink-secondary);margin-top:3px;">${esc(bar.address)}</div>
          </div>
          <div class="detail-map-embed">
            ${mapEmbedInnerHtml}
          </div>
          <div class="btn-row">
            <a href="${placeMapUrl(bar)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1;">Open in ${esc(mapAppName)} ↗</a>
            <a href="${dirMapUrl(bar)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="flex:1;">${isAmap ? 'Walk in Amap ↗' : 'Walking Directions ↗'}</a>
          </div>
          <button id="detCrawlToggle" class="btn-outline" style="width:100%;">
            ${inCrawl ? '✓ Added to Bar Crawl (Tap to remove)' : '+ Add to Bar Crawl Route'}
          </button>
        </div>

        <div class="detail-divider"></div>

        <!-- Personal Passport Log -->
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:18px;font-weight:700;">Your tasting log</div>
            <input id="detDate" type="date" value="${esc(r.visitDate || '')}" class="clean-input" style="width:auto;padding:7px 10px;font-size:13px;" />
          </div>
          <div id="detStars" class="star-row">
            ${[1, 2, 3, 4, 5].map(n => `<button data-star="${n}" class="star-tap ${n <= (r.rating || 0) ? 'active' : ''}">★</button>`).join('')}
          </div>
          <input id="detDrink" class="clean-input" value="${esc(r.drink || '')}" placeholder="Favourite drink you tried..." />
          <textarea id="detNotes" class="clean-textarea" rows="3" placeholder="Tasting notes, seat recommendations, or memories...">${esc(r.notes || '')}</textarea>
        </div>
      </div>
    `;

    if (isAmap) mountDetailMiniMap(bar);

    const calendarSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
    const reserveStickyBtnHtml = reserveUrl
      ? `<a id="detReserveBtn" href="${esc(reserveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-reserve" title="Reserve on ${esc(res.platform || 'official page')}">${calendarSvg}<span>Reserve ↗</span></a>`
      : `<button id="detReserveBtn" type="button" class="btn-reserve" title="View contact details for reservation">${calendarSvg}<span>Reserve</span></button>`;

    document.getElementById('detailStickyBar').innerHTML = `
      <div class="detail-sticky-price">
        <div class="detail-sticky-price-main">${esc(bar.avgDrink || bar.price)} <span style="font-size:12.5px;font-weight:400;color:var(--ink-secondary);">avg</span></div>
        <div class="detail-sticky-price-sub">${r.visited ? `Visited${r.visitDate ? ` · ${esc(r.visitDate)}` : ''}` : 'Not visited yet'}</div>
      </div>
      <div class="detail-sticky-actions">
        ${reserveStickyBtnHtml}
        <button id="detCheckIn" class="btn-rausch ${r.visited ? 'done' : ''}">
          ${r.visited ? '✓ Visited' : 'Check in'}
        </button>
      </div>
    `;

    document.getElementById('detBack').onclick = closeDetail;
    document.getElementById('detHeart').onclick = () => { updateRecord(bar.id, { wishlist: !r.wishlist }); showToast(!r.wishlist ? 'Saved to Wishlists' : 'Removed from Wishlists'); };
    document.getElementById('detShare').onclick = () => {
      const link = placeMapUrl(bar);
      const shareData = { title: bar.name, text: `${bar.name} (${bar.area}) — ${bar.signature}`, url: link };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else navigator.clipboard?.writeText(`${bar.name} — ${link}`).then(() => showToast(`Copied ${mapAppName} link`));
    };
    if (!reserveUrl) {
      const resBtn = document.getElementById('detReserveBtn');
      if (resBtn) resBtn.onclick = () => openReserveContactSheet(bar);
    }
    const contactLink = document.getElementById('detReserveContactLink');
    if (contactLink) contactLink.onclick = () => openReserveContactSheet(bar);
    document.getElementById('detCheckIn').onclick = () => {
      const next = !r.visited;
      updateRecord(bar.id, { visited: next, visitDate: next && !r.visitDate ? new Date().toISOString().slice(0, 10) : r.visitDate });
      showToast(next ? `Checked in at ${bar.name}` : 'Removed check-in');
    };
    document.getElementById('detCrawlToggle').onclick = () => toggleCrawl(bar.id);
    document.getElementById('detStars').querySelectorAll('[data-star]').forEach(btn => {
      btn.onclick = () => {
        const val = Number(btn.dataset.star);
        updateRecord(bar.id, { rating: r.rating === val ? 0 : val, visited: true, visitDate: r.visitDate || new Date().toISOString().slice(0, 10) });
      };
    });
    document.getElementById('detDate').onchange = e => updateRecord(bar.id, { visitDate: e.target.value, visited: true });
    document.getElementById('detDrink').onchange = e => updateRecord(bar.id, { drink: e.target.value });
    document.getElementById('detNotes').onchange = e => updateRecord(bar.id, { notes: e.target.value });

    // Tappable "What they pour" drink pills launch Alcohol Search immediately!
    document.getElementById('detailScroll').querySelectorAll('[data-detail-alc]').forEach(btn => {
      btn.onclick = () => {
        const drink = btn.dataset.detailAlc;
        closeDetail();
        applyAlcoholSearch(drink);
      };
    });
  }

  // ==================== FREE MULTI-CITY MAP (ONEMAP SG + OPENFREEMAP) ====================
  const ONEMAP_TILES = {
    default: 'https://www.onemap.gov.sg/maps/tiles/Default/{z}/{x}/{y}.png',
    night: 'https://www.onemap.gov.sg/maps/tiles/Night/{z}/{x}/{y}.png'
  };
  const ONEMAP_ATTR = '<img src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png" alt="OneMap" style="height:13px;width:13px;vertical-align:text-bottom;margin-right:3px;" /><a href="https://www.onemap.gov.sg/" target="_blank" rel="noopener noreferrer">OneMap</a> &copy; contributors | <a href="https://www.sla.gov.sg/" target="_blank" rel="noopener noreferrer">SLA</a>';

  const OPENFREEMAP_STYLES = {
    default: 'https://tiles.openfreemap.org/styles/liberty',
    night: 'https://tiles.openfreemap.org/styles/dark'
  };
  const OPENFREEMAP_ATTR = '<a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>';
  const OSM_FALLBACK_TILE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const OSM_FALLBACK_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

  let _webglChecked = null;
  function supportsWebGL() {
    if (_webglChecked !== null) return _webglChecked;
    try {
      const c = document.createElement('canvas');
      _webglChecked = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      _webglChecked = false;
    }
    return _webglChecked;
  }

  function resizeActiveMap() {
    const map = state.leaflet.map;
    if (!map) return;
    map.invalidateSize();
    const glMap = state.leaflet.tileLayer && (state.leaflet.tileLayer._glMap || (typeof state.leaflet.tileLayer.getMaplibreMap === 'function' && state.leaflet.tileLayer.getMaplibreMap()));
    if (glMap && typeof glMap.resize === 'function') {
      try { glMap.resize(); } catch (e) {}
    }
  }

  function updateMapThemeUI() {
    const isNight = state.mapTheme === 'night';
    const mapScreen = document.getElementById('mapScreen');
    if (mapScreen) {
      mapScreen.classList.toggle('map-night', isNight);
      mapScreen.classList.toggle('sh-osm-night', isNight && !!state.leaflet.usingOsmFallback);
    }
    const icon = document.getElementById('mapThemeIcon');
    const btn = document.getElementById('btnMapTheme');
    if (icon) {
      icon.innerHTML = isNight
        ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
        : '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';
    }
    if (btn) btn.title = isNight ? 'Switch to Default light map' : 'Switch to Night dark map';
  }

  function removeCurrentBaseLayer() {
    if (!state.leaflet.tileLayer) return;
    try {
      state.leaflet.tileLayer.remove();
    } catch (e) {
      try { state.leaflet.map && state.leaflet.map.removeLayer(state.leaflet.tileLayer); } catch (e2) {}
    }
    state.leaflet.tileLayer = null;
    state.leaflet.usingOsmFallback = false;
  }

  function applyMapTheme(theme, silent) {
    state.mapTheme = theme === 'night' ? 'night' : 'default';
    try { localStorage.setItem(MAP_THEME_STORAGE, state.mapTheme); } catch (e) {}
    const cfg = getCountryConfig();
    const mapCfg = cfg.map;

    if (state.leaflet.map && window.L) {
      removeCurrentBaseLayer();

      if (mapCfg.engine === 'openfreemap') {
        let addedVector = false;
        if (typeof L.maplibreGL === 'function' && supportsWebGL()) {
          try {
            const glLayer = L.maplibreGL({
              style: OPENFREEMAP_STYLES[state.mapTheme],
              interactive: false,
              attribution: OPENFREEMAP_ATTR
            });
            glLayer.getAttribution = () => OPENFREEMAP_ATTR;
            glLayer.addTo(state.leaflet.map);
            state.leaflet.tileLayer = glLayer;
            state.leaflet.usingOsmFallback = false;
            addedVector = true;
          } catch (e) {
            addedVector = false;
          }
        }
        if (!addedVector) {
          state.leaflet.tileLayer = L.tileLayer(OSM_FALLBACK_TILE, {
            minZoom: mapCfg.minZoom,
            maxZoom: mapCfg.maxZoom,
            attribution: OSM_FALLBACK_ATTR
          }).addTo(state.leaflet.map);
          state.leaflet.usingOsmFallback = true;
        }
      } else {
        state.leaflet.tileLayer = L.tileLayer(ONEMAP_TILES[state.mapTheme], {
          detectRetina: true,
          minZoom: mapCfg.minZoom,
          maxZoom: mapCfg.maxZoom,
          attribution: ONEMAP_ATTR
        }).addTo(state.leaflet.map);
        state.leaflet.usingOsmFallback = false;
      }
    }

    updateMapThemeUI();
    if (!silent) {
      const label = mapCfg.engine === 'openfreemap' ? 'OpenFreeMap' : 'OneMap';
      showToast(state.mapTheme === 'night' ? `${label} Night mode` : `${label} Default mode`);
    }
  }

  function configureMapForCountry(resetView) {
    const map = state.leaflet.map;
    if (!map) return;
    const cfg = getCountryConfig();
    const mapCfg = cfg.map;

    map.setMaxBounds(null);
    map.setMinZoom(mapCfg.minZoom);
    map.setMaxZoom(mapCfg.maxZoom);
    if (resetView) {
      map.setView(mapCfg.center, mapCfg.zoom, { animate: false });
    }
    map.setMaxBounds(mapCfg.bounds);
    state.leaflet.mapCountry = state.country;
    applyMapTheme(state.mapTheme, true);
    renderMapDistrictPills();
    setTimeout(resizeActiveMap, 60);
  }

  function ensureLeafletMap() {
    if (!window.L) return;
    const cfg = getCountryConfig();
    const mapCfg = cfg.map;
    if (!state.leaflet.map) {
      const map = L.map('leafletMap', {
        zoomControl: false,
        attributionControl: false,
        minZoom: mapCfg.minZoom,
        maxZoom: mapCfg.maxZoom,
        maxBounds: mapCfg.bounds,
        maxBoundsViscosity: 0.7
      }).setView(mapCfg.center, mapCfg.zoom);
      L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
      L.control.zoom({ position: 'topright' }).addTo(map);
      map.on('click', () => { state.selectedMapId = null; renderMapPreview(); syncMapMarkers(); });
      state.leaflet.map = map;
      state.leaflet.mapCountry = state.country;
      applyMapTheme(state.mapTheme, true);
    } else if (state.leaflet.mapCountry !== state.country) {
      configureMapForCountry(true);
    }
  }

  function renderMapDistrictPills() {
    const el = document.getElementById('mapDistrictPills');
    if (!el) return;
    const views = (getCountryConfig().map && getCountryConfig().map.focusViews) || [];
    el.innerHTML = views.map(v => `<button data-focus="${esc(v.key)}" class="district-pill">${esc(v.label)}</button>`).join('');
  }

  function renderMapLayerPills() {
    const all = getAllBars();
    const crawlCount = getCrawl().filter(id => all.some(b => b.id === id)).length;
    const wishCount = all.filter(b => getRecord(b.id).wishlist).length;
    const visCount = all.filter(b => getRecord(b.id).visited).length;

    const btnCrawl = document.getElementById('btnMapCrawl');
    const btnWish = document.getElementById('btnMapWishlist');
    const btnVis = document.getElementById('btnMapVisited');
    if (!btnCrawl || !btnWish || !btnVis) return;

    // Active alcohol filter pill right inside map overlay strip
    const alcPill = document.getElementById('mapAlcoholPill');
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);
    if (alcPill) {
      if (parsedAlc) {
        const cnt = getFilteredBars().length;
        alcPill.classList.remove('hidden');
        document.getElementById('btnMapAlcoholSwitch').textContent = `${parsedAlc.emoji} ${parsedAlc.displayLabel} · ${cnt}`;
      } else {
        alcPill.classList.add('hidden');
      }
    }

    document.getElementById('mapCrawlLabel').textContent = crawlCount ? `Crawl route · ${crawlCount}` : 'Crawl route';
    document.getElementById('mapWishlistLabel').textContent = wishCount ? `Wishlist · ${wishCount}` : 'Wishlist';
    document.getElementById('mapVisitedLabel').textContent = visCount ? `Visited · ${visCount}` : 'Visited';

    btnCrawl.classList.toggle('active', state.mapLayers.showCrawl && crawlCount > 0);
    btnCrawl.setAttribute('aria-pressed', String(state.mapLayers.showCrawl && crawlCount > 0));
    btnWish.classList.toggle('active', state.mapLayers.onlyWishlist);
    btnWish.setAttribute('aria-pressed', String(state.mapLayers.onlyWishlist));
    btnVis.classList.toggle('active', state.mapLayers.onlyVisited);
    btnVis.setAttribute('aria-pressed', String(state.mapLayers.onlyVisited));
  }

  function fitMapToBars(bars) {
    if (!state.leaflet.map || !bars.length) return;
    if (bars.length === 1) {
      state.leaflet.map.flyTo([bars[0].lat, bars[0].lng], 16, { duration: 0.65 });
      return;
    }
    const bounds = L.latLngBounds(bars.map(b => [b.lat, b.lng]));
    state.leaflet.map.fitBounds(bounds, { padding: [72, 72], maxZoom: 16, animate: true });
  }

  function syncMapMarkers() {
    ensureLeafletMap();
    const map = state.leaflet.map;
    if (!map) return;

    state.leaflet.markers.forEach(m => m.remove());
    state.leaflet.markers = [];
    if (state.leaflet.routeLine) { state.leaflet.routeLine.remove(); state.leaflet.routeLine = null; }

    const all = getAllBars();
    const crawlIds = getCrawl();
    const crawlBars = crawlIds.map(id => all.find(b => b.id === id)).filter(Boolean);
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);

    // Draw bar crawl route polyline only when Crawl route toggle is ON
    if (state.mapLayers.showCrawl && crawlBars.length >= 2) {
      state.leaflet.routeLine = L.polyline(crawlBars.map(b => [b.lat, b.lng]), {
        color: '#6D1B2B', weight: 3.5, dashArray: '6 6', opacity: 0.90
      }).addTo(map);
    }

    // Choose which bars appear on map based on Wishlist / Visited / Alcohol / Filters
    let visibleBars;
    if (state.mapLayers.onlyWishlist) {
      visibleBars = all.filter(b => getRecord(b.id).wishlist && (!parsedAlc || matchBarAlcohol(b, parsedAlc)));
    } else if (state.mapLayers.onlyVisited) {
      visibleBars = all.filter(b => getRecord(b.id).visited && (!parsedAlc || matchBarAlcohol(b, parsedAlc)));
    } else {
      visibleBars = getFilteredBars();
    }

    // Ensure crawl stops stay visible whenever Crawl route toggle is ON
    if (state.mapLayers.showCrawl && crawlBars.length) {
      const seen = new Set(visibleBars.map(b => b.id));
      crawlBars.forEach(b => { if (!seen.has(b.id)) { visibleBars.push(b); seen.add(b.id); } });
    }

    visibleBars.forEach(bar => {
      const r = getRecord(bar.id);
      const cIdx = crawlIds.indexOf(bar.id);
      const isCrawlStop = state.mapLayers.showCrawl && cIdx >= 0;
      const showVisited = state.mapLayers.onlyVisited && !!r.visited;
      const showWishlist = state.mapLayers.onlyWishlist && !!r.wishlist;
      const isSel = bar.id === state.selectedMapId;
      const alcMatch = parsedAlc ? matchBarAlcohol(bar, parsedAlc) : null;
      const isAlcSpec = !!(alcMatch && alcMatch.tier === 'specialty');

      const rankNum = bar.asiaRank || bar.worldRank;
      const ratingNum = bar.googleRating ? bar.googleRating.toFixed(1) : null;
      const label = isCrawlStop
        ? `${cIdx + 1} · ${bar.name.split(' ')[0]}`
        : (rankNum ? `#${rankNum}` : (ratingNum ? (isAlcSpec && !showVisited ? ratingNum : `${ratingNum}★`) : (bar.avgDrink || bar.price)));

      const icons = `${showVisited ? '<span class="m-check">✓</span>' : ''}${showWishlist ? '<span class="m-heart">♥</span>' : ''}${isAlcSpec && !showVisited ? '<span class="m-star">★</span>' : ''}`;
      const cls = `airbnb-marker ${isSel ? 'active' : ''} ${showVisited ? 'visited' : ''} ${showWishlist ? 'wishlist' : ''} ${isCrawlStop && !isSel ? 'crawl' : ''} ${isAlcSpec ? 'alcohol-spec' : ''}`;
      const zIdx = isSel ? 1000 : (isCrawlStop ? 700 : (isAlcSpec ? 650 : (showVisited ? 550 : (showWishlist ? 500 : (rankNum ? 300 : 100)))));

      const icon = L.divIcon({
        className: 'leaflet-div-icon',
        html: `<div class="${cls}">${icons}<span>${esc(label)}</span></div>`,
        iconSize: [0, 0]
      });
      const marker = L.marker([bar.lat, bar.lng], { icon, zIndexOffset: zIdx }).addTo(map);
      marker.on('click', e => {
        L.DomEvent.stopPropagation(e);
        state.selectedMapId = bar.id;
        renderMapPreview();
        syncMapMarkers();
      });
      state.leaflet.markers.push(marker);
    });
  }

  function renderMapPreview() {
    const el = document.getElementById('mapPreviewCard');
    const bar = getAllBars().find(b => b.id === state.selectedMapId);
    if (!bar || !state.mapOpen) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const r = getRecord(bar.id);
    const cIdx = getCrawl().indexOf(bar.id);
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);
    const alcMatch = parsedAlc ? matchBarAlcohol(bar, parsedAlc) : null;

    const badges = [
      alcMatch ? `<span class="mpc-badge ${alcMatch.tier === 'specialty' ? 'alc-spec' : 'alc-serves'}">${alcMatch.tier === 'specialty' ? `★ Specializes in ${esc(parsedAlc.displayLabel)}` : `${parsedAlc.emoji} Serves ${esc(parsedAlc.displayLabel)}`}</span>` : '',
      r.visited ? '<span class="mpc-badge visited">✓ Visited</span>' : '',
      r.wishlist ? '<span class="mpc-badge wishlist">♥ Wishlisted</span>' : '',
      state.mapLayers.showCrawl && cIdx >= 0 ? `<span class="mpc-badge crawl">Stop #${cIdx + 1}</span>` : ''
    ].filter(Boolean).join('');

    const pourLine = alcMatch
      ? `<div class="mpc-pour ${alcMatch.tier === 'specialty' ? '' : 'serves'}">${esc(alcMatch.note)}</div>`
      : '';

    el.innerHTML = `
      <img class="mpc-img" src="${photoSrc(bar)}" alt="${esc(bar.name)}" />
      <div class="mpc-body">
        <div>
          <div class="card-row-1">
            <div class="card-title">${esc(bar.name)}</div>
            <div class="card-rating">★ ${r.rating ? `${r.rating}.0` : (bar.googleRating ? bar.googleRating.toFixed(1) : '4.6')}</div>
          </div>
          <div class="card-sub">${esc(bar.ribbon || bar.style)} · ${esc(bar.area)}</div>
          <div class="card-sub" style="font-size:12.5px;">${esc(bar.shortHours)}</div>
          ${badges ? `<div class="mpc-badges">${badges}</div>` : ''}
          ${pourLine}
        </div>
        <div class="mpc-actions">
          <a href="${placeMapUrl(bar)}" target="_blank" rel="noopener noreferrer" class="mini-cta primary" onclick="event.stopPropagation()">${esc(navProviderName(bar))} ↗</a>
          <a href="${dirMapUrl(bar)}" target="_blank" rel="noopener noreferrer" class="mini-cta" onclick="event.stopPropagation()">Walk ↗</a>
        </div>
      </div>
    `;
    el.onclick = () => openDetail(bar.id);
  }

  // Live GPS "Locate Me" Blue Dot
  function isInActiveCity(lat, lng) {
    const b = getCountryConfig().map.bounds;
    return lat >= b[0][0] && lat <= b[1][0] && lng >= b[0][1] && lng <= b[1][1];
  }

  function renderUserLocation(lat, lng, accuracy, shouldFly) {
    ensureLeafletMap();
    const map = state.leaflet.map;
    if (!map) return;
    state.leaflet.userPos = { lat, lng, accuracy };

    if (state.leaflet.userCircle) {
      state.leaflet.userCircle.setLatLng([lat, lng]).setRadius(Math.min(accuracy || 30, 150));
    } else {
      state.leaflet.userCircle = L.circle([lat, lng], {
        radius: Math.min(accuracy || 30, 150),
        color: '#2563eb',
        weight: 1,
        opacity: 0.45,
        fillColor: '#3b82f6',
        fillOpacity: 0.14,
        interactive: false
      }).addTo(map);
    }

    if (state.leaflet.userMarker) {
      state.leaflet.userMarker.setLatLng([lat, lng]);
    } else {
      const icon = L.divIcon({
        className: 'leaflet-div-icon',
        html: '<div class="user-loc-wrap"><span class="user-loc-pulse"></span><span class="user-loc-dot"></span></div>',
        iconSize: [0, 0]
      });
      state.leaflet.userMarker = L.marker([lat, lng], { icon, zIndexOffset: 1500, interactive: false }).addTo(map);
    }

    if (shouldFly) {
      const cfg = getCountryConfig();
      if (isInActiveCity(lat, lng)) {
        map.flyTo([lat, lng], 16, { duration: 0.7 });
        let nearest = null, bestKm = Infinity;
        getAllBars().forEach(b => {
          const d = distKm({ lat, lng }, b);
          if (d < bestKm) { bestKm = d; nearest = b; }
        });
        showToast(nearest ? `Nearest: ${nearest.name} (${formatWalk(bestKm)})` : 'Showing your location');
      } else {
        showToast(`You're outside ${cfg.city} — showing ${cfg.regionLabel}`);
        focusMapDistrict('all');
      }
    }
  }

  function locateUser() {
    if (!('geolocation' in navigator)) {
      showToast('Location is not supported on this browser');
      return;
    }
    const btn = document.getElementById('btnLocateMe');
    if (state.leaflet.userPos && state.leaflet.geoWatchId !== null) {
      const { lat, lng, accuracy } = state.leaflet.userPos;
      renderUserLocation(lat, lng, accuracy, true);
      return;
    }

    btn.classList.add('locating');
    navigator.geolocation.getCurrentPosition(
      pos => {
        btn.classList.remove('locating');
        btn.classList.add('active');
        renderUserLocation(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, true);
        if (state.leaflet.geoWatchId === null) {
          state.leaflet.geoWatchId = navigator.geolocation.watchPosition(
            p => renderUserLocation(p.coords.latitude, p.coords.longitude, p.coords.accuracy, false),
            () => {},
            { enableHighAccuracy: true, maximumAge: 10000 }
          );
        }
      },
      err => {
        btn.classList.remove('locating');
        btn.classList.remove('active');
        if (err && err.code === 1) showToast('Enable Location Services in Safari to see yourself on the map');
        else showToast('Could not get your GPS location — try again');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 15000 }
    );
  }

  function focusMapDistrict(key) {
    const views = (getCountryConfig().map && getCountryConfig().map.focusViews) || [];
    const target = views.find(v => v.key === key) || views[0];
    if (!target || !state.leaflet.map) return;
    const [lat, lng, z] = target.view;
    state.leaflet.map.flyTo([lat, lng], z, { duration: 0.65 });
  }

  // ==================== FILTER & CRAWL HELPERS ====================
  function toggleCrawl(id) {
    const list = getCrawl();
    const i = list.indexOf(id);
    if (i >= 0) { list.splice(i, 1); showToast('Removed from bar crawl'); }
    else { if (list.length >= 10) { showToast(`${navProviderName()} supports up to 10 stops`); return; } list.push(id); showToast('Added to bar crawl'); }
    setCrawl(list);
    saveState(); renderAll();
  }

  function optimizeCrawl() {
    const bars = getCrawl().map(id => getAllBars().find(b => b.id === id)).filter(Boolean);
    if (bars.length <= 2) return;
    const route = [bars[0]], rem = bars.slice(1);
    while (rem.length) {
      const last = route[route.length - 1]; let bi = 0, bd = Infinity;
      rem.forEach((b, i) => { const d = distKm(last, b); if (d < bd) { bd = d; bi = i; } });
      route.push(rem.splice(bi, 1)[0]);
    }
    setCrawl(route.map(b => b.id)); saveState(); renderAll(); showToast('Optimized walking order');
  }

  function resetFilters() {
    state.filters = { search: '', cat: 'all', area: 'all', status: 'all', sort: 'rank', alcohol: '' };
    state.alcoholDraft = '';
    renderAll();
  }

  function renderFilterSheet() {
    document.getElementById('sheetSearchInput').value = state.filters.search;
    const areas = ['all', ...new Set(getAllBars().map(b => b.area))];
    document.getElementById('sheetAreaPills').innerHTML = areas.map(a => `
      <button data-area="${esc(a)}" class="pill-opt ${state.filters.area === a ? 'active' : ''}">${a === 'all' ? 'Any district' : esc(a)}</button>
    `).join('');
    document.querySelectorAll('#sheetStatusPills .pill-opt').forEach(b => b.classList.toggle('active', b.dataset.status === state.filters.status));
    document.querySelectorAll('#sheetSortPills .pill-opt').forEach(b => b.classList.toggle('active', b.dataset.sort === state.filters.sort));
    document.getElementById('btnApplyFilters').textContent = `Show ${getFilteredBars().length} bars`;
  }

  // Exports
  function dl(name, content, mime) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: mime })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  function xmlEsc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function exportKML() {
    const cfg = getCountryConfig();
    const bars = getAllBars();
    const groups = {
      '2026 World & Asia 50 Best Ranked': bars.filter(b => b.worldRank || b.asiaRank),
      [`The 50 Discovery ${cfg.city}`]: bars.filter(b => (b.source === 'the50' || b.the50Url) && !b.worldRank && !b.asiaRank),
      [`${cfg.regionLabel} 4.6★+ Top Rated`]: bars.filter(b => b.source === 'google_top'),
      'Visited Bars': bars.filter(b => getRecord(b.id).visited),
      'Wishlists': bars.filter(b => getRecord(b.id).wishlist && !getRecord(b.id).visited)
    };
    const folders = Object.entries(groups).map(([name, items]) => `<Folder><name>${xmlEsc(name)}</name>${items.map(b => {
      const r = getRecord(b.id);
      const specKeys = Object.keys((b.alcohol && b.alcohol.specialties) || {}).join(', ');
      const desc = [b.ribbon || (b.googleRating ? `${b.googleRating.toFixed(1)}★ Rating` : `${cfg.city} Bar`), `${b.area} · ${b.style}`, b.address, b.hours, specKeys ? `Specializes in: ${specKeys}` : '', r.visited ? `Visited (${r.visitDate || 'Yes'})` : '', r.rating ? `My Rating: ${'★'.repeat(r.rating)}` : '', r.drink ? `Tried: ${r.drink}` : '', r.notes].filter(Boolean).join('\n');
      return `<Placemark><name>${xmlEsc(b.name)}</name><description>${xmlEsc(desc)}</description><Point><coordinates>${b.lng},${b.lat},0</coordinates></Point></Placemark>`;
    }).join('')}</Folder>`).join('');
    const slug = cfg.city.toLowerCase().replace(/\s+/g, '-');
    dl(`${slug}-bars-guide.kml`, `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>BarSeat by B.Seat — ${xmlEsc(cfg.city)} Bar Guide (${bars.length} Bars)</name>${folders}</Document></kml>`, 'application/vnd.google-earth.kml+xml');
    showToast(usesAmap() ? `Downloaded ${cfg.city} KML file` : `Downloaded ${cfg.city} KML for Google My Maps`);
  }

  function exportCSV() {
    const cfg = getCountryConfig();
    const mapCol = navProviderName();
    const cols = ['City', 'Name', 'Source', 'Rating', 'World 2026', 'Asia 2026', 'District', 'Address', 'Style', 'Avg Drink', 'Alcohol Specialties', 'Visited', 'Wishlist', 'My Rating', 'Drink', 'Notes', mapCol];
    const rows = getAllBars().map(b => {
      const r = getRecord(b.id);
      const specs = Object.keys((b.alcohol && b.alcohol.specialties) || {}).join('; ');
      return [cfg.city, b.name, b.source === 'google_top' ? 'Top Rated 4.6★+' : 'the50.com', b.googleRating || '', b.worldRank || '', b.asiaRank || '', b.area, b.address, b.style, b.avgDrink || b.price, specs, r.visited ? 'Yes' : 'No', r.wishlist ? 'Yes' : 'No', r.rating || '', r.drink || '', r.notes || '', placeMapUrl(b)].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
    });
    const slug = cfg.city.toLowerCase().replace(/\s+/g, '-');
    dl(`${slug}-bars-guide.csv`, [cols.join(','), ...rows].join('\n'), 'text/csv');
    showToast(`Downloaded ${cfg.city} CSV`);
  }

  function renderAll() {
    renderCategoryRail();
    renderHeaderState();
    renderExploreGrid();
    renderWishlists();
    renderCrawl();
    renderPassport();
    if (state.detailId) renderDetailSheet();
    if (state.mapOpen) {
      setTimeout(() => {
        resizeActiveMap();
        syncMapMarkers();
        renderMapPreview();
      }, 40);
    }
  }

  // ==================== EVENT WIRING ====================
  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 4);
  }, { passive: true });

  window.addEventListener('resize', () => {
    syncHeaderHeight();
    if (state.mapOpen) resizeActiveMap();
  });

  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      syncHeaderHeight();
      if (state.mapOpen) resizeActiveMap();
    }, 150);
  });

  // Top-right Destination Picker Triggers & Modal Sheet (Desktop & Mobile)
  const btnDeskCountry = document.getElementById('btnDesktopCountry');
  const btnMobCountry = document.getElementById('btnMobileCountry');
  if (btnDeskCountry) {
    btnDeskCountry.onclick = e => { e.stopPropagation(); toggleCountryMenu(); };
  }
  if (btnMobCountry) {
    btnMobCountry.onclick = e => { e.stopPropagation(); toggleCountryMenu(); };
  }
  const countrySheetBackdrop = document.getElementById('countrySheetBackdrop');
  const closeCountrySheetBtn = document.getElementById('closeCountrySheet');
  const countrySearchInput = document.getElementById('countrySearchInput');
  const btnCountrySearchClear = document.getElementById('btnCountrySearchClear');
  const countryPickerGrid = document.getElementById('countryPickerGrid');

  if (closeCountrySheetBtn) closeCountrySheetBtn.onclick = closeCountryMenu;
  if (countrySheetBackdrop) {
    countrySheetBackdrop.addEventListener('click', e => {
      if (e.target.id === 'countrySheetBackdrop') closeCountryMenu();
    });
  }
  if (countrySearchInput) {
    countrySearchInput.oninput = e => {
      state.countrySearch = e.target.value;
      renderCountryPickerGrid();
    };
  }
  if (btnCountrySearchClear) {
    btnCountrySearchClear.onclick = () => {
      state.countrySearch = '';
      if (countrySearchInput) {
        countrySearchInput.value = '';
        countrySearchInput.focus();
      }
      renderCountryPickerGrid();
    };
  }
  if (countryPickerGrid) {
    countryPickerGrid.addEventListener('click', e => {
      const opt = e.target.closest('[data-country-pick]');
      if (opt) selectCountry(opt.dataset.countryPick);
    });
  }

  document.getElementById('brandHome').onclick = () => { state.tab = 'explore'; state.mapOpen = false; closeCountryMenu(); resetFilters(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  document.querySelectorAll('.tabbar-btn, .nav-ghost[data-tab]').forEach(btn => {
    btn.onclick = () => {
      closeCountryMenu();
      state.tab = btn.dataset.tab;
      if (state.tab !== 'explore') state.mapOpen = false;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
  });

  document.getElementById('catRail').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.filters.cat = b.dataset.cat;
    renderAll();
  });

  // Alcohol Search triggers & sheet wiring
  document.getElementById('btnDesktopAlcohol').onclick = e => {
    closeCountryMenu();
    if (e.target.closest('#desktopAlcoholClear')) {
      e.stopPropagation();
      clearAlcoholSearch();
      return;
    }
    openAlcoholSheet();
  };
  document.getElementById('btnMobileAlcohol').onclick = () => { closeCountryMenu(); openAlcoholSheet(); };
  document.getElementById('closeAlcoholSheet').onclick = closeAlcoholSheet;
  document.getElementById('alcoholSheetBackdrop').onclick = e => { if (e.target.id === 'alcoholSheetBackdrop') closeAlcoholSheet(); };
  document.getElementById('btnAlcoholHeaderClear').onclick = clearAlcoholSearch;
  document.getElementById('btnClearAlcoholSheet').onclick = clearAlcoholSearch;
  document.getElementById('btnAlcoholInputClear').onclick = () => {
    state.alcoholDraft = '';
    document.getElementById('alcoholSearchInput').value = '';
    renderAlcoholSheet();
    document.getElementById('alcoholSearchInput').focus();
  };
  document.getElementById('alcoholSearchInput').oninput = e => {
    state.alcoholDraft = e.target.value;
    renderAlcoholSheet();
  };
  document.getElementById('alcoholSearchInput').onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyAlcoholSearch(state.alcoholDraft);
    }
  };
  document.getElementById('btnApplyAlcoholSheet').onclick = () => applyAlcoholSearch(state.alcoholDraft);

  ['alcoholChipGrid', 'alcoholPopularPills'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      const btn = e.target.closest('[data-alc-pick]');
      if (!btn) return;
      applyAlcoholSearch(btn.dataset.alcPick);
    });
  });

  document.getElementById('btnMapAlcoholSwitch').onclick = openAlcoholSheet;
  document.getElementById('btnMapAlcoholClear').onclick = clearAlcoholSearch;

  document.getElementById('btnToggleMap').onclick = () => {
    closeCountryMenu();
    state.mapOpen = !state.mapOpen;
    renderHeaderState();
    if (state.mapOpen) {
      setTimeout(() => {
        syncHeaderHeight();
        ensureLeafletMap();
        resizeActiveMap();
        syncMapMarkers();
        renderMapPreview();
      }, 50);
    }
  };

  document.getElementById('mapDistrictPills').addEventListener('click', e => {
    const b = e.target.closest('[data-focus]');
    if (b) focusMapDistrict(b.dataset.focus);
  });
  document.getElementById('btnMapTheme').onclick = () => applyMapTheme(state.mapTheme === 'night' ? 'default' : 'night');
  document.getElementById('btnLocateMe').onclick = locateUser;

  document.getElementById('btnMapCrawl').onclick = () => {
    const all = getAllBars();
    const crawlBars = getCrawl().map(id => all.find(b => b.id === id)).filter(Boolean);
    if (!state.mapLayers.showCrawl && !crawlBars.length) {
      showToast('Add stops in the Crawl tab to show your route');
      return;
    }
    state.mapLayers.showCrawl = !state.mapLayers.showCrawl;
    renderMapLayerPills();
    syncMapMarkers();
    renderMapPreview();
    if (state.mapLayers.showCrawl) {
      fitMapToBars(crawlBars);
      showToast(`Showing bar crawl (${crawlBars.length} stop${crawlBars.length === 1 ? '' : 's'})`);
    } else {
      showToast('Bar crawl route hidden');
    }
  };

  document.getElementById('btnMapWishlist').onclick = () => {
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);
    const wishBars = getAllBars().filter(b => getRecord(b.id).wishlist && (!parsedAlc || matchBarAlcohol(b, parsedAlc)));
    if (!state.mapLayers.onlyWishlist && !wishBars.length) {
      showToast(parsedAlc ? `No wishlisted bars serving ${parsedAlc.displayLabel}` : 'Tap ♥ on any bar to save it to Wishlists');
      return;
    }
    state.mapLayers.onlyWishlist = !state.mapLayers.onlyWishlist;
    if (state.mapLayers.onlyWishlist) state.mapLayers.onlyVisited = false;
    renderMapLayerPills();
    syncMapMarkers();
    renderMapPreview();
    if (state.mapLayers.onlyWishlist) {
      fitMapToBars(wishBars);
      showToast(`Showing ${wishBars.length} wishlisted bar${wishBars.length === 1 ? '' : 's'}`);
    } else {
      showToast('Showing all matching bars');
    }
  };

  document.getElementById('btnMapVisited').onclick = () => {
    const parsedAlc = resolveAlcoholQuery(state.filters.alcohol);
    const visBars = getAllBars().filter(b => getRecord(b.id).visited && (!parsedAlc || matchBarAlcohol(b, parsedAlc)));
    if (!state.mapLayers.onlyVisited && !visBars.length) {
      showToast(parsedAlc ? `No visited bars serving ${parsedAlc.displayLabel}` : 'Check in at any bar to highlight it on the map');
      return;
    }
    state.mapLayers.onlyVisited = !state.mapLayers.onlyVisited;
    if (state.mapLayers.onlyVisited) state.mapLayers.onlyWishlist = false;
    renderMapLayerPills();
    syncMapMarkers();
    renderMapPreview();
    if (state.mapLayers.onlyVisited) {
      fitMapToBars(visBars);
      showToast(`Showing ${visBars.length} visited bar${visBars.length === 1 ? '' : 's'}`);
    } else {
      showToast('Showing all matching bars');
    }
  };

  // Delegated card click & heart toggle on all grids
  ['exploreGrid', 'wishlistGrid', 'passportGrid'].forEach(id => {
    document.getElementById(id).addEventListener('click', e => {
      const heart = e.target.closest('[data-heart]');
      if (heart) {
        e.stopPropagation();
        const bid = heart.dataset.heart;
        const next = !getRecord(bid).wishlist;
        updateRecord(bid, { wishlist: next });
        showToast(next ? 'Saved to Wishlists' : 'Removed from Wishlists');
        return;
      }
      const card = e.target.closest('[data-open]');
      if (card) openDetail(card.dataset.open);
    });
  });

  document.getElementById('detailBackdrop').addEventListener('click', e => { if (e.target.id === 'detailBackdrop') closeDetail(); });
  document.getElementById('closeReserveSheet').onclick = closeReserveContactSheet;
  document.getElementById('reserveSheetBackdrop').addEventListener('click', e => { if (e.target.id === 'reserveSheetBackdrop') closeReserveContactSheet(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (state.countryMenuOpen) {
      closeCountryMenu();
    } else if (!document.getElementById('reserveSheetBackdrop').classList.contains('hidden')) {
      closeReserveContactSheet();
    } else if (state.detailId) {
      closeDetail();
    }
  });

  // Filter Sheet
  const openFilterSheet = () => { closeCountryMenu(); renderFilterSheet(); document.getElementById('filterSheetBackdrop').classList.remove('hidden'); };
  document.getElementById('mobileSearchPill').onclick = openFilterSheet;
  document.getElementById('desktopSearchPill').onclick = openFilterSheet;
  document.getElementById('btnDesktopFilters').onclick = openFilterSheet;
  document.getElementById('closeFilterSheet').onclick = () => document.getElementById('filterSheetBackdrop').classList.add('hidden');
  document.getElementById('filterSheetBackdrop').onclick = e => { if (e.target.id === 'filterSheetBackdrop') document.getElementById('filterSheetBackdrop').classList.add('hidden'); };

  document.getElementById('sheetSearchInput').oninput = e => { state.filters.search = e.target.value; renderFilterSheet(); renderAll(); };
  document.getElementById('sheetAreaPills').addEventListener('click', e => { const b = e.target.closest('[data-area]'); if (b) { state.filters.area = b.dataset.area; renderFilterSheet(); renderAll(); } });
  document.getElementById('sheetStatusPills').addEventListener('click', e => { const b = e.target.closest('[data-status]'); if (b) { state.filters.status = b.dataset.status; renderFilterSheet(); renderAll(); } });
  document.getElementById('sheetSortPills').addEventListener('click', e => { const b = e.target.closest('[data-sort]'); if (b) { state.filters.sort = b.dataset.sort; renderFilterSheet(); renderAll(); } });
  document.getElementById('btnClearFilters').onclick = () => { resetFilters(); renderFilterSheet(); };
  document.getElementById('btnApplyFilters').onclick = () => document.getElementById('filterSheetBackdrop').classList.add('hidden');

  // Crawl Events
  document.getElementById('btnOptimizeCrawl').onclick = optimizeCrawl;
  document.getElementById('btnClearCrawl').onclick = () => { setCrawl([]); saveState(); renderAll(); };
  document.getElementById('crawlSearch').oninput = renderCrawl;
  document.getElementById('presetGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-preset]');
    if (!b) return;
    const preset = presets[b.dataset.preset];
    if (!preset) return;
    setCrawl([...preset.stops]);
    saveState(); renderAll(); showToast(`Loaded ${preset.title}`);
  });
  document.getElementById('btnShareCrawl').onclick = () => {
    const cfg = getCountryConfig();
    const mapAppName = navProviderName();
    const stops = getCrawl().map(id => getAllBars().find(b => b.id === id)).filter(Boolean);
    if (!stops.length) return;
    const text = `${cfg.city} Bar Crawl\n` + stops.map((b, i) => `${i + 1}. ${b.name} (${b.area})`).join('\n') + `\n\n${mapAppName} Route:\n${crawlMapUrl(stops)}`;
    if (navigator.share) navigator.share({ title: `${cfg.city} Bar Crawl`, text }).catch(() => {});
    else navigator.clipboard?.writeText(text).then(() => showToast(`Copied itinerary + ${mapAppName} link`));
  };
  document.getElementById('crawlList').addEventListener('click', e => {
    const del = e.target.closest('[data-del]'); if (del) { toggleCrawl(del.dataset.del); return; }
    const mv = e.target.closest('[data-mv]');
    if (mv) {
      const list = getCrawl();
      const [i, d] = mv.dataset.mv.split(':').map(Number);
      if (i + d >= 0 && i + d < list.length) {
        [list[i], list[i + d]] = [list[i + d], list[i]];
        setCrawl(list); saveState(); renderAll();
      }
      return;
    }
    const op = e.target.closest('[data-open]'); if (op) openDetail(op.dataset.open);
  });
  document.getElementById('crawlAddList').addEventListener('click', e => { const add = e.target.closest('[data-add]'); if (add) toggleCrawl(add.dataset.add); });

  // Settings & iPhone Install Sheet
  const openSettings = () => {
    closeCountryMenu();
    const cfg = getCountryConfig();
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    document.getElementById('pwaStatusText').textContent = isStandalone ? 'Installed on Home Screen ✓ (Offline ready)' : 'Works offline with native full-screen UI';
    const descEl = document.getElementById('settingsMapDesc');
    if (descEl) descEl.textContent = cfg.map.providerDesc;
    document.getElementById('setExportKml').textContent = usesAmap()
      ? `Export All ${getAllBars().length} ${cfg.city} Bars (.kml)`
      : `Export All ${getAllBars().length} ${cfg.city} Bars to Google My Maps (.kml)`;
    document.getElementById('setAddCustomBar').textContent = `+ Add a Custom ${cfg.city} Bar`;
    document.getElementById('settingsBackdrop').classList.remove('hidden');
  };
  document.getElementById('btnPassportMenu').onclick = openSettings;
  document.getElementById('closeSettingsSheet').onclick = () => document.getElementById('settingsBackdrop').classList.add('hidden');
  document.getElementById('settingsBackdrop').onclick = e => { if (e.target.id === 'settingsBackdrop') document.getElementById('settingsBackdrop').classList.add('hidden'); };

  document.getElementById('setExportKml').onclick = exportKML;
  document.getElementById('setDownloadCsv').onclick = exportCSV;
  document.getElementById('setDownloadJson').onclick = () => { dl('barseat-passport-backup.json', JSON.stringify({ records: state.records, customBars: state.customBars, crawl: state.crawls.sg || [], crawls: state.crawls }, null, 2), 'application/json'); showToast('Downloaded JSON backup'); };
  document.getElementById('setRestoreJson').onclick = () => {
    try {
      const p = JSON.parse(document.getElementById('restoreJsonArea').value);
      if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Invalid');
      if (p.records && typeof p.records === 'object' && !Array.isArray(p.records)) state.records = p.records;
      if (Array.isArray(p.customBars)) state.customBars = p.customBars.map(b => ({ ...b, country: b.country || 'sg' }));
      mergeSavedCrawls(p.crawls, p.crawl);
      saveState(); document.getElementById('settingsBackdrop').classList.add('hidden'); renderAll(); showToast('Passport restored');
    } catch { showToast('Invalid JSON format'); }
  };

  // Add Custom Bar (dynamically populated for active city)
  function prepareCustomBarForm() {
    const cfg = getCountryConfig();
    const sel = document.getElementById('cbArea');
    if (sel) sel.innerHTML = (cfg.areas || []).map(a => `<option>${esc(a)}</option>`).join('');
    const addr = document.getElementById('cbAddress');
    if (addr) addr.placeholder = cfg.addressPlaceholder || `Street address in ${cfg.city}`;
    const phone = document.getElementById('cbPhone');
    if (phone) phone.placeholder = cfg.phonePlaceholder || 'Phone (optional)';
  }
  document.getElementById('setAddCustomBar').onclick = () => {
    document.getElementById('settingsBackdrop').classList.add('hidden');
    prepareCustomBarForm();
    document.getElementById('customBackdrop').classList.remove('hidden');
  };
  document.getElementById('closeCustomSheet').onclick = () => document.getElementById('customBackdrop').classList.add('hidden');
  document.getElementById('customBackdrop').onclick = e => { if (e.target.id === 'customBackdrop') document.getElementById('customBackdrop').classList.add('hidden'); };
  document.getElementById('customBarForm').onsubmit = e => {
    e.preventDefault();
    const cfg = getCountryConfig();
    const mapAppName = navProviderName();
    const area = document.getElementById('cbArea').value;
    const base = areaCoords[area] || cfg.map.center;
    const sig = document.getElementById('cbSignature').value.trim() || 'House signature cocktail';
    const customPhone = (document.getElementById('cbPhone')?.value || '').trim();
    const customResUrl = safeExternalUrl(document.getElementById('cbReserveUrl')?.value || '');
    const bar = {
      id: 'custom-' + Date.now(),
      country: state.country,
      name: document.getElementById('cbName').value.trim(),
      source: 'custom',
      worldRank: null, asiaRank: null, ribbon: 'Custom', area, landmark: area,
      address: document.getElementById('cbAddress').value.trim(),
      lat: base[0] + (Math.random() - 0.5) * 0.002, lng: base[1] + (Math.random() - 0.5) * 0.002,
      style: document.getElementById('cbStyle').value.trim() || 'Cocktail Bar', cats: ['speakeasy'],
      photo: cfg.defaultPhoto, googleRating: 4.8, price: '$$$', avgDrink: cfg.defaultAvgDrink,
      hours: `Check ${mapAppName}`, shortHours: 'Open evenings',
      signature: sig,
      summary: `Custom ${cfg.city} bar added to your personal passport.`,
      reservation: {
        url: customResUrl || null,
        platform: customResUrl ? 'Booking Page' : null,
        phone: customPhone || null,
        note: customResUrl ? 'Online reservation link added by you' : (customPhone ? 'Contact directly by phone to reserve.' : `Check ${mapAppName} for phone number and reservation options.`)
      },
      alcohol: { specialties: { gin: sig }, serves: { whisky: 'House spirits & classics' } }
    };
    state.customBars.push(bar); saveState(); document.getElementById('customBackdrop').classList.add('hidden'); e.target.reset();
    renderAll(); openDetail(bar.id); showToast(`Added ${bar.name}`);
  };

  loadState();
  updateMapThemeUI();
  renderAll();
})();
