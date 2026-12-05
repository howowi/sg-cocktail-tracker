// Curated Singapore, Kuala Lumpur & Shanghai Bars Directory (2026)
// Singapore: 34 active bars from the50.com + 45 Central Area 4.6★–5.0★ Google Maps bars (79 bars)
// Kuala Lumpur: 10 active bars from the50.com + 34 Central KL 4.6★–5.0★ & 2026 acclaimed bars (44 bars)
// Shanghai: 10 active bars from the50.com + 31 Central Shanghai 4.6★+ & 2026 acclaimed bars (41 bars)
// Every bar includes verified real venue photos, reservations/contact details, and Alcohol Search pours.

window.SG_BARS_DATA = {
  countries: {
    sg: {
      id: 'sg',
      name: 'Singapore',
      dropdownTitle: 'Singapore',
      dropdownSub: 'Central Area',
      shortLabel: 'SG',
      brandText: 'sg50',
      city: 'Singapore',
      regionLabel: 'Central SG',
      searchPlaceholder: 'Anywhere in SG',
      crawlSearchPlaceholder: 'Search Singapore bars to add...',
      addressPlaceholder: 'Street address in Singapore',
      currency: 'S$',
      defaultAvgDrink: 'S$26',
      phonePlaceholder: 'Phone (optional, +65 ...)',
      defaultPhoto: 'jigger-and-pony',
      defaultCrawl: ['jigger-and-pony', 'bop', 'side-door', 'cat-bite-club'],
      presetIds: ['tp-icons', 'amoy-river', 'grand-hotels', 'champagne-whisky'],
      navProvider: 'google',
      navName: 'Google Maps',
      map: {
        engine: 'onemap',
        providerLabel: 'OneMap Singapore (SLA)',
        providerDesc: 'Interactive map is powered by OneMap Singapore (SLA) — 100% free with Default & Night styles and live GPS. Walking directions and place links open natively in Google Maps.',
        center: [1.2885, 103.8465],
        zoom: 14,
        minZoom: 11,
        maxZoom: 19,
        bounds: [[1.144, 103.535], [1.494, 104.502]],
        focusViews: [
          { key: 'all', label: 'Central SG', view: [1.2885, 103.8465, 14] },
          { key: 'tp', label: 'Tanjong Pagar', view: [1.2782, 103.8432, 16] },
          { key: 'amoy', label: 'Amoy & Boat Quay', view: [1.2838, 103.8472, 16] },
          { key: 'bay', label: 'Bugis & Marina Bay', view: [1.2920, 103.8568, 15] },
          { key: 'orchard', label: 'Orchard', view: [1.3075, 103.8300, 15] }
        ]
      },
      areas: ['Tanjong Pagar', 'Amoy Street', 'Duxton Hill', 'Bugis & Purvis St', 'Boat Quay', 'Marina Bay', 'Orchard', 'River Valley']
    },
    my: {
      id: 'my',
      name: 'Kuala Lumpur',
      dropdownTitle: 'Kuala Lumpur, Malaysia',
      dropdownSub: 'KLCC, Chinatown & Bangsar',
      shortLabel: 'KL',
      brandText: 'kl50',
      city: 'Kuala Lumpur',
      regionLabel: 'Central KL',
      searchPlaceholder: 'Anywhere in KL',
      crawlSearchPlaceholder: 'Search KL bars to add...',
      addressPlaceholder: 'Street address in Kuala Lumpur',
      currency: 'RM',
      defaultAvgDrink: 'RM52',
      phonePlaceholder: 'Phone (optional, +60 ...)',
      defaultPhoto: 'kl-three-x-co',
      defaultCrawl: ['kl-penrose', 'kl-ps150', 'kl-cabinet-8', 'kl-lavantha'],
      presetIds: ['kl-chinatown-icons', 'kl-bangsar-damansara', 'kl-klcc-trx-skyline', 'kl-whisky-wine-vinyl'],
      navProvider: 'google',
      navName: 'Google Maps',
      map: {
        engine: 'openfreemap',
        providerLabel: 'OpenFreeMap (OpenStreetMap)',
        providerDesc: 'Interactive Kuala Lumpur map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, Light & Night styles, and live GPS. Walking directions and place links open natively in Google Maps.',
        center: [3.1480, 101.6960],
        zoom: 13,
        minZoom: 10,
        maxZoom: 18,
        bounds: [[2.98, 101.52], [3.28, 101.84]],
        focusViews: [
          { key: 'all', label: 'Central KL', view: [3.1480, 101.6960, 13] },
          { key: 'chinatown', label: 'Chinatown', view: [3.1430, 101.6975, 16] },
          { key: 'klcc', label: 'KLCC & TRX', view: [3.1530, 101.7160, 15] },
          { key: 'bb', label: 'Bukit Bintang', view: [3.1470, 101.7095, 16] },
          { key: 'bangsar', label: 'Bangsar & Damansara', view: [3.1410, 101.6660, 14] }
        ]
      },
      areas: ['Chinatown & Petaling St', 'KLCC & TRX', 'Bukit Bintang', 'Bangsar & Damansara', 'Chow Kit & KL Sentral']
    },
    sh: {
      id: 'sh',
      name: 'Shanghai',
      dropdownTitle: 'Shanghai, China',
      dropdownSub: 'Puxi & Pudong',
      shortLabel: 'Shanghai',
      brandText: 'sh50',
      city: 'Shanghai',
      regionLabel: 'Central SH',
      searchPlaceholder: 'Anywhere in Shanghai',
      crawlSearchPlaceholder: 'Search Shanghai bars to add...',
      addressPlaceholder: 'Street address in Shanghai',
      currency: '¥',
      defaultAvgDrink: '¥110',
      phonePlaceholder: 'Phone (optional, +86 21 ...)',
      defaultPhoto: 'sh-speak-low',
      defaultCrawl: ['sh-speak-low', 'sh-coa', 'sh-bar-leone', 'sh-sober-company'],
      presetIds: ['sh-ffc-icons', 'sh-jingan-craft', 'sh-bund-skyline', 'sh-whisky-wine'],
      navProvider: 'amap',
      navName: 'Amap',
      map: {
        engine: 'openfreemap',
        providerLabel: 'OpenFreeMap (OpenStreetMap)',
        providerDesc: 'Interactive Shanghai map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, bilingual street labels, Light & Night styles, and live GPS. Place pins and walking navigation open natively in Amap (高德地图).',
        center: [31.2240, 121.4620],
        zoom: 13,
        minZoom: 10,
        maxZoom: 18,
        bounds: [[30.95, 121.10], [31.48, 121.85]],
        focusViews: [
          { key: 'all', label: 'Central SH', view: [31.2240, 121.4620, 13] },
          { key: 'ffc', label: 'French Concession', view: [31.2155, 121.4510, 15] },
          { key: 'jingan', label: "Jing'an", view: [31.2255, 121.4480, 15] },
          { key: 'xintiandi', label: 'Xintiandi & Fuxing', view: [31.2190, 121.4650, 15] },
          { key: 'bund', label: 'Bund & Lujiazui', view: [31.2385, 121.4890, 15] }
        ]
      },
      areas: ['Former French Concession', 'Xintiandi & Fuxing Park', "Jing'an", 'The Bund', 'Lujiazui & West Bund']
    }
  },

  alcoholCatalog: [
    {
      id: 'champagne',
      label: 'Champagne',
      fullLabel: 'Champagne & Sparkling',
      emoji: '🥂',
      aliases: ['champagne', 'bubbly', 'bubbles', 'sparkling', 'prosecco', 'cava', 'franciacorta', 'cremant', 'crémant', 'grower champagne', 'blanc de blancs', 'vintage champagne', 'krug', 'dom perignon', 'dom pérignon', 'salon', 'pet-nat', 'pet nat', 'bellini', 'french 75']
    },
    {
      id: 'whisky',
      label: 'Whisky',
      fullLabel: 'Whisky, Scotch & Bourbon',
      emoji: '🥃',
      aliases: ['whisky', 'whiskey', 'scotch', 'single malt', 'japanese whisky', 'chinese whisky', 'laizhou', 'bourbon', 'rye', 'islay', 'speyside', 'highball', 'hibiki', 'yamazaki', 'hakushu', 'suntory', 'nikka', 'yoichi', 'miyagikyo', 'taketsuru', 'chichibu', 'ichiros malt', "ichiro's malt", 'mizunara', 'kakubin', 'toki', 'macallan', 'independent bottling', 'cask strength', 'irish whiskey', 'old fashioned', 'manhattan']
    },
    {
      id: 'wine',
      label: 'Wine',
      fullLabel: 'Wine & Natural Wine',
      emoji: '🍷',
      aliases: ['wine', 'red wine', 'white wine', 'rose', 'rosé', 'burgundy', 'bordeaux', 'natural wine', 'skin contact', 'orange wine', 'italian wine', 'french wine', 'spanish wine', 'barolo', 'pinot noir', 'chardonnay', 'biodynamic', 'sangria']
    },
    {
      id: 'gin',
      label: 'Gin',
      fullLabel: 'Gin & Martinis',
      emoji: '🍸',
      aliases: ['gin', 'martini', 'martinis', 'g&t', 'gin and tonic', 'botanical gin', 'craft gin', 'dry gin', 'japanese gin', 'ki no bi', 'kinobi', 'roku', 'sakurao', 'tanglin gin', 'vesper', 'gibson', 'last word', 'juniper']
    },
    {
      id: 'tequila',
      label: 'Tequila & Mezcal',
      fullLabel: 'Tequila, Mezcal & Agave',
      emoji: '🌵',
      aliases: ['tequila', 'mezcal', 'agave', 'margarita', 'paloma', 'raicilla', 'sotol', 'blanco', 'reposado', 'anejo', 'añejo']
    },
    {
      id: 'rum',
      label: 'Rum',
      fullLabel: 'Aged Rum & Tiki',
      emoji: '🏴‍☠️',
      aliases: ['rum', 'rhum', 'agricole', 'caroni', 'jamaican rum', 'dark rum', 'spiced rum', 'daiquiri', 'mai tai', 'mojito', 'tiki', 'cachaca', 'cachaça', 'punch', 'jungle bird']
    },
    {
      id: 'sake',
      label: 'Sake & Shochu',
      fullLabel: 'Sake, Shochu & Asian Spirits',
      emoji: '🍶',
      aliases: ['sake', 'nihonshu', 'junmai', 'daiginjo', 'ginjo', 'honjozo', 'shochu', 'honkaku', 'soju', 'umeshu', 'plum wine', 'makgeolli', 'awamori', 'rice spirit', 'yuzu sake', 'yuzushu', 'chu-hi', 'chuhai', 'chu hi', 'shochu highball', 'baijiu', 'huangjiu', 'moutai', 'shaoxing', 'tuak']
    },
    {
      id: 'amaro',
      label: 'Amaro & Spritz',
      fullLabel: 'Amaro, Vermouth & Spritz',
      emoji: '🍊',
      aliases: ['amaro', 'amari', 'vermouth', 'aperitivo', 'aperol', 'campari', 'spritz', 'negroni', 'bitters', 'chartreuse', 'fernet', 'cynar', 'digestif', 'aperitif']
    },
    {
      id: 'cognac',
      label: 'Cognac & Sherry',
      fullLabel: 'Cognac, Brandy & Sherry',
      emoji: '🍂',
      aliases: ['cognac', 'armagnac', 'brandy', 'calvados', 'sherry', 'port', 'madeira', 'grappa', 'eau de vie', 'eau-de-vie', 'pisco', 'sidecar']
    },
    {
      id: 'vodka',
      label: 'Vodka',
      fullLabel: 'Vodka & Espresso Martinis',
      emoji: '❄️',
      aliases: ['vodka', 'espresso martini', 'bloody mary', 'cosmopolitan', 'moscow mule', 'vodka martini']
    },
    {
      id: 'beer',
      label: 'Craft Beer',
      fullLabel: 'Craft Beer & Draft',
      emoji: '🍺',
      aliases: ['beer', 'craft beer', 'ipa', 'lager', 'stout', 'guinness', 'pilsner', 'draft', 'draught', 'tap', 'ale', 'cider', 'asahi', 'sapporo', 'wheat beer']
    },
    {
      id: 'mocktails',
      label: 'Zero-Proof',
      fullLabel: 'Zero-Proof & Mocktails',
      emoji: '🌿',
      aliases: ['mocktail', 'mocktails', 'non-alcoholic', 'non alcoholic', 'zero proof', 'zero-proof', 'alcohol-free', 'alcohol free', 'virgin', 'low abv', 'low-abv']
    }
  ],

  popularAlcoholSearches: [
    'Grower Champagne',
    'Japanese Whisky',
    'Natural Wine',
    'Mezcal',
    'Umeshu',
    'Negroni',
    'Espresso Martini',
    'Bourbon',
    'Prosecco',
    'Craft Beer',
    'Sherry',
    'Baijiu'
  ],

  officialBars: [
    // ==================== THE50.COM SINGAPORE COLLECTION (34 BARS) ====================
    {
      id: 'jigger-and-pony',
      name: 'Jigger & Pony',
      source: 'the50',
      worldRank: 18,
      asiaRank: 9,
      ribbon: 'Best in SG · #9',
      area: 'Tanjong Pagar',
      landmark: 'Amara Hotel',
      address: '165 Tanjong Pagar Road, Amara Hotel, Singapore 088539',
      lat: 1.2752,
      lng: 103.8433,
      style: 'Modern Classics',
      cats: ['top50', 'world', 'hotel', 'toprated'],
      photo: 'jigger-and-pony',
      googleRating: 4.6,
      reviewCount: 1877,
      price: '$$$',
      avgDrink: 'S$28',
      hours: 'Sun–Tue 6pm–12am · Wed–Sat 6pm–2am',
      shortHours: 'Open 6pm – 2am',
      signature: 'Espresso Martini & seasonal Menuzine classics',
      summary: 'Warm, welcoming cocktail institution inside Amara Hotel known for its magazine-style "menuzines" and impeccably executed classics. Named Best Bar in Singapore 2026, with co-founder Indra Kantono winning the Roku Industry Icon Award.',
      the50Url: 'https://www.the50.com/bars/best-in-the-world/the-list/jigger-pony.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/jiggerandpony/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+65 9621 1074',
        website: 'https://www.jiggerandpony.com/',
        note: 'Online reservations via SevenRooms; walk-ins welcome subject to availability'
      },
      alcohol: {
        specialties: {
          gin: 'Signature dirty & seasonal martinis and house-crafted gin classics',
          vodka: 'Iconic Espresso Martini & crisp modern vodka classics',
          whisky: 'Balanced Scotch, Japanese whisky & bourbon modern classics'
        },
        serves: {
          champagne: 'Champagne cocktails & grand marque pours by the glass',
          rum: 'Refined daiquiris & aged rum signatures',
          tequila: 'Seasonal agave highballs & margarita riffs',
          amaro: 'Classic Negronis & aperitivo spritzes',
          wine: 'Curated house wines by the glass',
          mocktails: 'Full non-alcoholic Menuzine zero-proof signatures'
        }
      }
    },
    {
      id: 'nutmeg-and-clove',
      name: 'Nutmeg & Clove',
      source: 'the50',
      worldRank: 38,
      asiaRank: 12,
      ribbon: 'World #38 · Asia #12',
      area: 'Bugis & Purvis St',
      landmark: 'Purvis Street Shophouse',
      address: '8 Purvis Street, Singapore 188587',
      lat: 1.2966,
      lng: 103.8548,
      style: 'Singapore Heritage',
      cats: ['top50', 'world', 'heritage', 'toprated'],
      photo: 'nutmeg-and-clove',
      googleRating: 4.6,
      reviewCount: 1120,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Daily 5pm–12am',
      shortHours: 'Open 5pm – 12am',
      signature: 'Shiok (gin, sage, lemongrass, sandalwood)',
      summary: 'Singapore\'s heritage takes centre stage in progressive cocktails celebrating the Lion City\'s neighbourhoods, hawker flavours, and spice-trade history.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Nutmeg-and-Clove.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/nutmegandclove',
        platform: 'SevenRooms',
        phone: '+65 9389 9301',
        email: 'hello@nutmegclove.com',
        website: 'https://www.nutmegclove.com/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Singapore-botanical & spice-route gin signatures like Shiok',
          rum: 'Regional spiced & tropical heritage rum creations'
        },
        serves: {
          whisky: 'Single malt Scotch, bourbon & spiced whisky cocktails',
          tequila: 'Tequila & mezcal progressive twists',
          champagne: 'Celebratory champagne & sparkling pours',
          amaro: 'Herbal bitters & spiced Negroni variations',
          sake: 'Asian rice-spirit & botanical infusions',
          mocktails: 'Singapore heritage zero-proof botanical drinks'
        }
      }
    },
    {
      id: 'offtrack',
      name: 'Offtrack',
      source: 'the50',
      worldRank: 89,
      asiaRank: 16,
      ribbon: 'World #89 · Asia #16',
      area: 'Boat Quay',
      landmark: 'North Canal Road',
      address: '34 North Canal Road, #01-01, Singapore 059290',
      lat: 1.2873,
      lng: 103.8473,
      style: 'Hi-Fi Listening Bar',
      cats: ['top50', 'world', 'listening', 'toprated'],
      photo: 'offtrack',
      googleRating: 4.7,
      reviewCount: 455,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Mon–Thu 6pm–12am · Fri–Sat 5pm–1am · Sun Closed',
      shortHours: 'Open 6pm – 1am',
      signature: 'Minty Grasshopper & Pan-Asian comfort bites',
      summary: 'Music-led neighbourhood drinking den where resident DJs, glowing retro wood interiors, and classic-leaning cocktails come together seamlessly.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Offtrack.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/offtrack',
        platform: 'SevenRooms',
        phone: '+65 8748 0408',
        email: 'hello@offtrack.sg',
        website: 'https://www.offtrack.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          amaro: 'Bitter-sweet retro classics, Negronis & herbal digestifs',
          gin: 'Crisp highballs & sharp classic gin pours'
        },
        serves: {
          whisky: 'Japanese whisky highballs & classic rye/bourbon serves',
          rum: 'Lively rum punches & daiquiris',
          wine: 'Fun natural wines & skin-contact bottles',
          champagne: 'Pet-nat & sparkling wine by the glass',
          beer: 'Cold lagers & craft draft pours',
          mocktails: 'Refreshing house zero-proof spritzers'
        }
      }
    },
    {
      id: 'origin-bar',
      name: 'Origin Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: 43,
      ribbon: 'Asia #43',
      area: 'Orchard',
      landmark: 'Shangri-La Singapore',
      address: '22 Orange Grove Road, Lobby Level Tower Wing, Shangri-La Singapore 258350',
      lat: 1.3112,
      lng: 103.8266,
      style: 'Grand Hotel Bar',
      cats: ['top50', 'hotel', 'toprated'],
      photo: 'origin-bar',
      googleRating: 4.7,
      reviewCount: 240,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Daily 5:30pm–1am',
      shortHours: 'Open 5:30pm – 1am',
      signature: 'Respect The Martini (sake-spiked)',
      summary: 'Housed in the flagship Shangri-La Singapore, Origin Bar explores cultural collisions in travel-inspired cocktails served with refined hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Origin-Bar.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/originbar/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+65 6213 4595',
        note: 'Online reservations via SevenRooms (Shangri-La Singapore)'
      },
      alcohol: {
        specialties: {
          rum: 'One of Singapore\'s standout curated rum & sugarcane spirit collections',
          gin: 'Sake-spiked Respect The Martini & travel-inspired gin serves'
        },
        serves: {
          champagne: 'Grand marque champagne by the glass & celebratory bottles',
          whisky: 'Luxury hotel single malt Scotch & Japanese whisky shelf',
          sake: 'Craft sake featured in signature martinis',
          wine: 'Shangri-La sommelier fine wine list',
          cognac: 'Vintage cognac & brandy digestifs',
          mocktails: 'Artisanal zero-proof hotel signatures'
        }
      }
    },
    {
      id: 'bop',
      name: 'BOP (Bartenders of Pony)',
      source: 'the50',
      worldRank: null,
      asiaRank: 52,
      ribbon: 'Asia #52 · New',
      area: 'Tanjong Pagar',
      landmark: 'Tras Street',
      address: '76 Tras Street, Singapore 079015',
      lat: 1.2775,
      lng: 103.8442,
      style: 'Korean Dining Bar',
      cats: ['top50', 'heritage', 'toprated'],
      photo: 'bop',
      googleRating: 4.6,
      reviewCount: 139,
      price: '$$',
      avgDrink: 'S$24',
      hours: 'Sun–Thu 6pm–1am · Fri–Sat 6pm–2am',
      shortHours: 'Open 6pm – 2am',
      signature: 'Korean-influenced cocktails, fried chicken & bossam',
      summary: '2026 debutant from the Jigger & Pony Group helmed by Uno Jang — a loud, joyful celebration of Korean dining and drinking culture in a renovated shophouse.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/list/1-50',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/bop/main-website',
        platform: 'SevenRooms',
        phone: '+65 8985 5876',
        email: 'info@bartendersofpony.com',
        website: 'https://bartendersofpony.com/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          sake: 'Artisanal Korean soju, makgeolli & rice-spirit cocktails',
          whisky: 'Crisp Korean-inspired whisky highballs & somaek twists'
        },
        serves: {
          gin: 'Perilla & Korean botanical gin serves',
          vodka: 'Clean, bright modern classics',
          beer: 'Draft lagers & Korean-style craft pours',
          champagne: 'Sparkling pours & bubbly aperitifs',
          mocktails: 'House Korean-tea & citrus zero-proof refreshers'
        }
      }
    },
    {
      id: 'side-door',
      name: 'Side Door',
      source: 'the50',
      worldRank: null,
      asiaRank: 57,
      ribbon: 'Asia #57',
      area: 'Tanjong Pagar',
      landmark: 'Neil Road',
      address: '3 Neil Road, #01-01, Singapore 088805',
      lat: 1.2797,
      lng: 103.8434,
      style: 'Gastropub & Cocktails',
      cats: ['top50', 'heritage', 'toprated'],
      photo: 'side-door',
      googleRating: 4.6,
      reviewCount: 280,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Sat 5pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 5pm – 12am',
      signature: 'Playful nostalgic cocktails & supper-club plates',
      summary: 'Run by bartender Bannie Kang and chef Tryson Quek, blurring the lines between a modern stylish cocktail bar and a cool dining room with equal craft.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Side-Door.html',
      reservation: {
        url: 'https://reserve.oddle.me/en_SG/sidedoor',
        platform: 'Oddle',
        phone: '+65 8835 8389',
        email: 'sidedoorsg@gmail.com',
        note: 'Online reservations via Oddle'
      },
      alcohol: {
        specialties: {
          gin: 'Culinary-led nostalgic gin & botanical cocktails by Bannie Kang',
          whisky: 'Precision whisky highballs & stirred modern classics'
        },
        serves: {
          wine: 'Food-friendly wines paired with supper-club plates',
          champagne: 'Sparkling & champagne pours to kick off dinner',
          rum: 'Balanced tropical & spiced rum serves',
          sake: 'Korean & Japanese spirit infusions',
          beer: 'Crisp lagers & gastropub draft',
          mocktails: 'Chef-driven zero-proof culinary drinks'
        }
      }
    },
    {
      id: 'the-elephant-room',
      name: 'The Elephant Room',
      source: 'the50',
      worldRank: null,
      asiaRank: 58,
      ribbon: 'Asia #58',
      area: 'Tanjong Pagar',
      landmark: 'Tanjong Pagar Rd',
      address: '33 Tanjong Pagar Road, #01-02, Singapore 088456',
      lat: 1.2785,
      lng: 103.8441,
      style: 'Indian-Inspired',
      cats: ['top50', 'heritage'],
      photo: 'the-elephant-room',
      googleRating: 4.5,
      reviewCount: 510,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Tue–Thu & Sun 6pm–1am · Fri–Sat 6pm–2am · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 1am',
      signature: 'Tekka Market pineapple & masala alcoholic chai',
      summary: 'Vibrant, multi-sensory celebration of Singapore\'s Little India enclave sourcing every spice and produce item directly from nearby Tekka Market.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/The-Elephant-Room.html',
      reservation: {
        url: 'https://www.opentable.sg/r/the-elephant-room-reservations-singapore?restref=308435&lang=en-US',
        platform: 'OpenTable',
        phone: '+65 9111 5131',
        email: 'info@theelephantroom.sg',
        website: 'https://www.theelephantroom.sg/',
        note: 'Online reservations via OpenTable; walk-ins welcome'
      },
      alcohol: {
        specialties: {
          gin: 'Indian botanical & Tekka Market spice-distilled gin serves',
          rum: 'Spiced & jaggery-led sugarcane cocktails'
        },
        serves: {
          whisky: 'Indian single malts (Paul John, Amrut) & spiced Scotch serves',
          tequila: 'Spiced tamarind & chilli agave creations',
          amaro: 'House-infused spiced vermouths & bitters',
          mocktails: 'Zero-proof spiced chai & tropical market shrubs'
        }
      }
    },
    {
      id: 'native',
      name: 'Native',
      source: 'the50',
      worldRank: null,
      asiaRank: 80,
      ribbon: 'Asia #80',
      area: 'Amoy Street',
      landmark: 'Amoy St Shophouse',
      address: '52A Amoy Street, Singapore 069878',
      lat: 1.2802,
      lng: 103.8469,
      style: 'Sustainable & Regional',
      cats: ['top50', 'sustainable', 'heritage', 'toprated'],
      photo: 'native',
      googleRating: 4.7,
      reviewCount: 820,
      price: '$$$',
      avgDrink: 'S$27',
      hours: 'Mon–Thu 6pm–12am · Fri–Sat 6pm–2am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Aging Mary (gochujang-cured tomato & fish stock)',
      summary: 'Pioneer of zero-waste philosophies and hyper-local Southeast Asian sourcing across multiple shophouse floors on Amoy Street.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Native.html',
      reservation: {
        url: 'https://www.opentable.sg/booking/restref/availability?rid=289922&lang=en-US&restRef=289922',
        platform: 'OpenTable',
        phone: '+65 8869 6520',
        email: 'info@tribenative.com',
        website: 'https://www.tribenative.com/',
        note: 'Online reservations via OpenTable'
      },
      alcohol: {
        specialties: {
          rum: 'Regional Southeast Asian craft rums & sugarcane distillates',
          gin: 'Foraged Asian botanicals & regional craft gin showcases',
          mocktails: 'House-fermented kombuchas & regional zero-proof distillates'
        },
        serves: {
          whisky: 'Asian craft whiskies (Taiwanese, Indian, Japanese)',
          sake: 'Regional rice wines, tuak & artisanal ferments',
          vodka: 'Savoury signature twists like the Aging Mary'
        }
      }
    },
    {
      id: 'cat-bite-club',
      name: 'Cat Bite Club',
      source: 'the50',
      worldRank: null,
      asiaRank: 86,
      ribbon: 'Asia #86',
      area: 'Duxton Hill',
      landmark: 'Duxton Road',
      address: '75 Duxton Road, Singapore 089534',
      lat: 1.2785,
      lng: 103.8427,
      style: 'Agave & Rice Spirits',
      cats: ['top50', 'speakeasy', 'sake', 'toprated'],
      photo: 'cat-bite-club',
      googleRating: 4.7,
      reviewCount: 276,
      price: '$$',
      avgDrink: 'S$24',
      hours: 'Mon & Wed–Sun 5pm–12am · Tue Closed',
      shortHours: 'Open 5pm – 12am',
      signature: 'Cat Bite Margarita (agave & rice spirit fusion)',
      summary: 'Cheeky Duxton spot celebrating a playful fusion of agave (tequila/mezcal) and Asian rice spirits (soju/sake/shochu) in crisp, lively drinks.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Cat-Bite-Club.html',
      reservation: {
        url: 'https://www.opentable.sg/r/cat-bite-club-reservations-singapore?restref=289883&lang=en-US',
        platform: 'OpenTable',
        phone: '+65 8190 6597',
        whatsapp: '6581906597',
        email: 'meow@catbiteclub.com',
        website: 'https://catbiteclub.com/',
        note: 'Online reservations via OpenTable'
      },
      alcohol: {
        specialties: {
          tequila: '100+ artisanal tequilas, mezcals, raicilla & the Cat Bite Margarita',
          sake: 'Deep library of craft shochu, sake, soju & rice-spirit highballs'
        },
        serves: {
          amaro: 'Agave-spiked aperitifs & bitter highballs',
          beer: 'Crisp Mexican & Asian lagers',
          mocktails: 'Bright agave-free citrus & rice-tea refreshers'
        }
      }
    },
    {
      id: 'bar-bon-funk',
      name: 'Bar Bon Funk',
      source: 'the50',
      worldRank: null,
      asiaRank: 90,
      ribbon: 'Asia #90 · New',
      area: 'River Valley',
      landmark: 'New Bahru',
      address: '46 Kim Yam Road, #02-01 New Bahru (School Block), Singapore 239351',
      lat: 1.2937,
      lng: 103.8390,
      style: 'Hi-Fi Listening Bar',
      cats: ['top50', 'listening', 'wine'],
      photo: 'bar-bon-funk',
      googleRating: 4.4,
      reviewCount: 222,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Sat 6pm–11:30pm · Sun 5pm–11:30pm',
      shortHours: 'Open 6pm – 11:30pm',
      signature: 'Produce-driven seasonal cocktails & small plates',
      summary: 'Buzzy hi-fi offshoot of beloved Le Bon Funk by chef Keirin Buck, pairing cosy living-room acoustics with masterfully executed seasonal drinks.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/list/1-50',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/barbonfunk',
        platform: 'SevenRooms',
        phone: '+65 9621 6076',
        website: 'https://www.bonfunk.com/reservations',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: 'Natural & low-intervention wines curated by the Le Bon Funk team',
          amaro: 'Produce-driven vermouths, seasonal spritzes & bitter aperitifs'
        },
        serves: {
          champagne: 'Grower champagnes & pét-nats by the glass & bottle',
          gin: 'Seasonal orchard-fruit gin martinis & classics',
          whisky: 'Sharp stirred rye & Scotch serves',
          mocktails: 'Seasonal house-pressed botanical shrubs'
        }
      }
    },
    {
      id: 'stay-gold-flamingo',
      name: 'Stay Gold Flamingo',
      source: 'the50',
      worldRank: null,
      asiaRank: 97,
      ribbon: 'Asia #97',
      area: 'Amoy Street',
      landmark: 'Amoy Street',
      address: '69 Amoy Street, Singapore 069888',
      lat: 1.2806,
      lng: 103.8469,
      style: 'Rock & Roll Lounge',
      cats: ['top50', 'speakeasy', 'toprated'],
      photo: 'stay-gold-flamingo',
      googleRating: 4.6,
      reviewCount: 620,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Sat 5pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 12am',
      signature: 'Impeccably balanced modern classics',
      summary: 'Dual-concept Amoy Street venue bridging a vibrant daytime coffee bar with a sultry, rock-and-roll cocktail lounge led by Jerrold Khoo.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Stay-Gold-Flamingo.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/staygoldflamingo/',
        platform: 'SevenRooms',
        phone: '+65 8876 7364',
        email: 'reachout@staygoldflamingo.com',
        website: 'https://www.staygoldflamingo.com/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          whisky: 'Bold rock-and-roll Old Fashioneds, Japanese whisky & bourbon serves',
          amaro: 'Bitter-forward modern classics & house Negroni riffs'
        },
        serves: {
          gin: 'Sharp gin martinis & classic sours',
          rum: 'Aged rum stirred & tropical classics',
          vodka: 'Specialty coffee-bar Espresso Martinis',
          champagne: 'Champagne & sparkling celebratory pours',
          mocktails: 'Craft espresso & zero-proof nightcaps'
        }
      }
    },
    {
      id: 'atlas',
      name: 'ATLAS',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Discovery',
      area: 'Bugis & Purvis St',
      landmark: 'Parkview Square',
      address: '600 North Bridge Road, Parkview Square, Singapore 188778',
      lat: 1.3002,
      lng: 103.8577,
      style: 'Art Deco Gin Palace',
      cats: ['hotel', 'wine'],
      photo: 'atlas',
      googleRating: 4.5,
      reviewCount: 4889,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Mon 3pm–12am · Tue–Thu 12pm–12am · Fri–Sat 12pm–2am',
      shortHours: 'Mon–Sat · 12pm – 2am',
      signature: 'ATLAS Martini & 1,300-bottle Gin Tower',
      summary: 'Roaring Twenties Art Deco gin palace inside Parkview Square boasting one of the world\'s finest gin and vintage champagne collections.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Atlas.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/atlassg/',
        platform: 'SevenRooms',
        phone: '+65 6396 4466',
        website: 'https://atlasbar.sg/',
        note: 'Online reservations via SevenRooms (advance booking recommended)'
      },
      alcohol: {
        specialties: {
          gin: '1,300+ bottle Art Deco Gin Tower & legendary ATLAS Martini',
          champagne: '250+ rare vintage, grower & prestige cuvée champagnes in the ATLAS Cellar'
        },
        serves: {
          whisky: 'Rare vintage Scotch, Japanese whisky & collector bottles',
          wine: 'Old World fine reds & whites from the Parkview cellar',
          amaro: 'Vintage vermouths & Art Deco Negroni variations',
          cognac: 'Historic vintage cognacs & armagnacs',
          mocktails: 'Zero-proof botanical G&Ts & Art Deco mocktails'
        }
      }
    },
    {
      id: 'fura',
      name: 'Fura',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Discovery',
      area: 'Amoy Street',
      landmark: 'Amoy Street',
      address: '74A Amoy Street, Singapore 069893',
      lat: 1.2809,
      lng: 103.8472,
      style: 'Sustainable Gastrobar',
      cats: ['sustainable', 'toprated'],
      photo: 'fura',
      googleRating: 4.7,
      reviewCount: 322,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Sat 5pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 5pm – 12am',
      signature: 'Jellyfish Martini & futurist low-impact cocktails',
      summary: 'Sustainable gastrobar championing futurist drinking with bold, eco-conscious ingredients — crowned World\'s Best Bar at the 2026 Spirited Awards.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Fura.html',
      reservation: {
        url: 'https://book.bistrochat.com/fura',
        platform: 'Bistrochat',
        phone: '+65 8406 8899',
        email: 'hi@fura.com.sg',
        website: 'https://www.fura.space/',
        note: 'Online reservations via Bistrochat'
      },
      alcohol: {
        specialties: {
          gin: 'Avant-garde savoury martinis like the Jellyfish Martini',
          mocktails: 'Zero-waste house ferments & visionary non-alcoholic pairings'
        },
        serves: {
          wine: 'Low-intervention, organic & biodynamic natural wines',
          champagne: 'Natural pét-nat & sustainable sparkling wines',
          tequila: 'Eco-conscious agave & botanical serves',
          vodka: 'Clarified & botanical-infused modern martinis'
        }
      }
    },
    {
      id: 'manhattan',
      name: 'Manhattan',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Discovery',
      area: 'Orchard',
      landmark: 'Conrad Singapore Orchard',
      address: '1 Cuscaden Road, Level 2, Conrad Singapore Orchard 249715',
      lat: 1.3050,
      lng: 103.8253,
      style: 'Grand Hotel Bar',
      cats: ['hotel', 'whisky', 'toprated'],
      photo: 'manhattan',
      googleRating: 4.7,
      reviewCount: 1122,
      price: '$$$$',
      avgDrink: 'S$29',
      hours: 'Sun–Thu 5pm–12am · Fri–Sat 5pm–1am',
      shortHours: 'Open 5pm – 1am',
      signature: 'Solera-aged Negroni & rickhouse barrel-aged classics',
      summary: 'New York\'s golden age of cocktails alive at Conrad Singapore Orchard, featuring the world\'s first in-hotel barrel-aging rickhouse.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Manhattan.html',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/manhattan',
        platform: 'Chope',
        phone: '+65 6725 3377',
        email: 'SINOD.Manhattan@ConradHotels.com',
        note: 'Online reservations via Chope (Conrad Singapore Orchard)'
      },
      alcohol: {
        specialties: {
          whisky: 'World\'s first in-hotel rickhouse: rare American bourbon, rye & barrel-aged Manhattans',
          amaro: 'Solera-aged Negronis & vintage Italian amari'
        },
        serves: {
          champagne: 'Grand marque champagnes & Sunday cocktail brunch bubbles',
          gin: 'Classic New York martinis & barrel-rested gin serves',
          cognac: 'Aged cognacs & vintage Sazerac pours',
          wine: 'Grand hotel cellar wines by the glass & bottle',
          mocktails: 'Craft non-alcoholic Manhattan & zero-proof hotel classics'
        }
      }
    },
    {
      id: 'sago-house',
      name: 'Sago House',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Duxton Hill',
      landmark: 'Duxton Hill',
      address: '37 Duxton Hill, Singapore 089615',
      lat: 1.2792,
      lng: 103.8427,
      style: 'Neighbourhood Craft',
      cats: ['speakeasy', 'toprated'],
      photo: 'sago-house',
      googleRating: 4.6,
      reviewCount: 510,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Sun–Fri 5pm–1am · Sat 5pm–2am',
      shortHours: 'Open 5pm – 1am',
      signature: 'Weekly-rotating 6-drink menu',
      summary: 'Cult-classic neighbourhood bar hand-built by its founders, serving an inventive six-cocktail menu that rotates every single week.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Sago-House.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/sagohousesingapore',
        platform: 'SevenRooms',
        phone: '+65 8233 9810',
        email: 'team@sagohouse.sg',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Inventive weekly-rotating highballs & craft gin riffs',
          rum: 'Playful rotating daiquiris & tropical craft pours'
        },
        serves: {
          whisky: 'Rotating weekly whisky sours & stirred classics',
          tequila: 'House agave twists & spicy margarita riffs',
          amaro: 'Weekly Negroni & aperitivo experiments',
          beer: 'Cold neighbourhood draft & bottled beers',
          mocktails: 'Custom zero-proof versions of the weekly menu'
        }
      }
    },
    {
      id: '28-hongkong-street',
      name: '28 HongKong Street',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Boat Quay',
      landmark: 'Hongkong Street',
      address: '28 Hongkong Street, Singapore 059667',
      lat: 1.2877,
      lng: 103.8468,
      style: 'Speakeasy',
      cats: ['speakeasy'],
      photo: '28-hongkong-street',
      googleRating: 4.4,
      reviewCount: 1188,
      price: '$$$',
      avgDrink: 'S$27',
      hours: 'Sun–Wed 6pm–1am · Thu–Sat 6pm–2am',
      shortHours: 'Open 6pm – 2am',
      signature: 'Spirited US-style cocktails & truffle mac \'n\' cheese',
      summary: 'Pioneer of Singapore\'s modern craft cocktail movement behind an unmarked shophouse door, celebrated for spirited US-style cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/28-Hongkong-Street.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/28hongkongstreet',
        platform: 'SevenRooms',
        phone: '+65 8318 0328',
        email: 'Findus@28hks.com',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep American bourbon, rye & spirited US-style craft cocktails',
          rum: 'Iconic aged rum & Caribbean-forward house signatures'
        },
        serves: {
          gin: 'Razor-sharp classic martinis & seasonal gin serves',
          tequila: 'Artisanal tequila & smoky mezcal cocktails',
          champagne: 'Champagne cocktails & celebratory bottles',
          amaro: 'Classic bitter aperitivos & Negronis',
          vodka: 'Late-night Espresso Martinis & crisp vodka classics'
        }
      }
    },
    {
      id: 'mo-bar',
      name: 'MO Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Marina Bay',
      landmark: 'Mandarin Oriental',
      address: '5 Raffles Avenue, Level 3, Mandarin Oriental Singapore 039797',
      lat: 1.2907,
      lng: 103.8582,
      style: 'Skyline Hotel Bar',
      cats: ['hotel', 'rooftop'],
      photo: 'mo-bar',
      googleRating: 4.5,
      reviewCount: 679,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Sun–Thu 5pm–12am · Fri–Sat 5pm–1am',
      shortHours: 'Open 5pm – 1am',
      signature: 'Echoes of Singapore skyline cocktails',
      summary: 'Floor-to-ceiling Marina Bay skyline views paired with a narrative cocktail menu celebrating the stories that shaped Singapore.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/MO-Bar.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/mosinmobar',
        platform: 'SevenRooms',
        phone: '+65 6885 3500',
        note: 'Online reservations via SevenRooms (Mandarin Oriental Singapore)'
      },
      alcohol: {
        specialties: {
          gin: 'Singapore-storytelling botanical gin signatures with Marina Bay views',
          mocktails: 'Dedicated zero-proof skyline cocktail collection'
        },
        serves: {
          champagne: 'Grand marque champagnes by the glass overlooking the bay',
          whisky: 'Curated single malt Scotch & Japanese whisky list',
          rum: 'Tropical Southeast Asian rum creations',
          wine: 'Fine international wines by the glass & bottle',
          tequila: 'Refined agave & citrus skyline serves'
        }
      }
    },
    {
      id: 'night-hawk',
      name: 'Night Hawk',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Tanjong Pagar',
      landmark: 'Tanjong Pagar Rd',
      address: '43 Tanjong Pagar Road, #01-02, Singapore 088464',
      lat: 1.2782,
      lng: 103.8439,
      style: 'Neo-Noir Speakeasy',
      cats: ['speakeasy'],
      photo: 'night-hawk',
      googleRating: 4.5,
      reviewCount: 251,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Thu 5:30pm–12am · Fri–Sat 5:30pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 5:30pm – 1am',
      signature: 'Neo-futurist Edward Hopper-inspired serves',
      summary: 'Compact, design-forward neo-noir cocktail bar inspired by Edward Hopper\'s Nighthawks with sharp, conceptual serves.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Night-Hawk.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 9666 0928',
        email: 'hello@nighthawkbar.sg',
        website: 'https://www.nighthawk.sg/',
        note: 'Walk-ins only — no online reservations. Call ahead to check seat availability before arrival.'
      },
      alcohol: {
        specialties: {
          whisky: 'Spirit-forward neo-noir bourbon, rye & smoky Scotch creations',
          gin: 'Ultra-crisp architectural martinis & botanical riffs'
        },
        serves: {
          amaro: 'Late-night stirred amaro & vermouth serves',
          tequila: 'Conceptual agave & mezcal signatures',
          rum: 'Dark rum nightcaps',
          cognac: 'Brandy & sherry-accented classics'
        }
      }
    },
    {
      id: 'last-word',
      name: 'Last Word',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Bugis & Purvis St',
      landmark: 'Purvis St Level 2',
      address: '8 Purvis Street, #02-01, Singapore 188587',
      lat: 1.2968,
      lng: 103.8551,
      style: 'Refined Classics',
      cats: ['ginza', 'toprated'],
      photo: 'last-word',
      googleRating: 4.7,
      reviewCount: 310,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Daily 5pm–12am',
      shortHours: 'Open 5pm – 12am',
      signature: 'The Last Word & Japanese-leaning classics',
      summary: 'Sophisticated upstairs sanctuary right above Nutmeg & Clove dedicated to refined, deceptively simple classic cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Last-Word.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/lastword',
        platform: 'SevenRooms',
        email: 'lastword@nutmegclove.com',
        website: 'https://www.lastword.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Masterful The Last Word, frozen martinis & precision gin classics',
          amaro: 'Green Chartreuse, herbal liqueurs & classic Negroni craftsmanship'
        },
        serves: {
          whisky: 'Japanese whisky highballs & textbook Old Fashioneds',
          cognac: 'Crisp Sidecars & brandy classics',
          champagne: 'Classic French 75 & champagne pours',
          rum: 'Clean daiquiris & classic rum serves',
          mocktails: 'Refined zero-proof classic adaptations'
        }
      }
    },
    {
      id: 'republic',
      name: 'Republic',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Marina Bay',
      landmark: 'The Ritz-Carlton Millenia',
      address: '7 Raffles Avenue, Level 3, The Ritz-Carlton Millenia 039799',
      lat: 1.2905,
      lng: 103.8599,
      style: 'Grand Hotel Bar',
      cats: ['hotel', 'toprated'],
      photo: 'republic',
      googleRating: 4.7,
      reviewCount: 410,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Sun–Thu 5:30pm–12am · Fri–Sat 5:30pm–1am',
      shortHours: 'Open 5:30pm – 1am',
      signature: 'Swinging Sixties liquid history cocktails',
      summary: 'Plush Ritz-Carlton lounge steeped in 1960s nostalgia, celebrating cultural milestones across Singapore, the UK, the US, and Italy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Republic.html',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/ritzcarltonmilleniasingapore?venues=republicsinrz',
        platform: 'SevenRooms',
        phone: '+65 6434 5288',
        email: 'rc.sinrz.republic@ritzcarlton.com',
        website: 'https://www.republicbar.com.sg/',
        note: 'Online reservations via SevenRooms (The Ritz-Carlton, Millenia)'
      },
      alcohol: {
        specialties: {
          champagne: 'Luxury Ritz-Carlton prestige cuvée & vintage champagne service',
          amaro: '1960s Italian aperitivo classics, vintage vermouths & Negronis'
        },
        serves: {
          whisky: 'Vintage 1960s-era rare Scotch & collector whiskies',
          gin: 'Swinging Sixties martinis & British botanical serves',
          cognac: 'Rare vintage cognacs & digestifs',
          wine: 'Grand Ritz-Carlton fine wine list',
          mocktails: 'Elegant zero-proof sixties-inspired cocktails'
        }
      }
    },
    {
      id: 'live-twice',
      name: 'Live Twice',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Duxton Hill',
      landmark: 'Bukit Pasoh Rd',
      address: '18-20 Bukit Pasoh Road, Singapore 089832',
      lat: 1.2797,
      lng: 103.8409,
      style: 'Japanese Ginza-Style',
      cats: ['ginza', 'whisky', 'sake', 'toprated'],
      photo: 'live-twice',
      googleRating: 4.6,
      reviewCount: 640,
      price: '$$$',
      avgDrink: 'S$27',
      hours: 'Sun–Tue 6pm–12am · Wed–Thu 6pm–1am · Fri–Sat 6pm–2am',
      shortHours: 'Open 6pm – 2am',
      signature: 'Vesper Martini & Wagyu Katsu Sando',
      summary: 'Mid-century Japanese Ginza-inspired lounge from the Jigger & Pony Group known for crisp, stripped-back drinks and decadent sandos.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Live-Twice.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/livetwice/main-website',
        platform: 'SevenRooms',
        phone: '+65 9011 8304',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Silky Vesper Martini & Japanese-craft gin classics',
          whisky: 'Curated Japanese whisky & crisp Mizuwari / highball rituals'
        },
        serves: {
          vodka: 'Ultra-cold Vesper & classic vodka martinis',
          sake: 'Japanese sake, shochu & umeshu accents',
          champagne: 'Champagne by the glass & aperitif flutes',
          cognac: 'Mid-century brandy & sherry classics',
          mocktails: 'Japanese-inspired zero-proof highballs'
        }
      }
    },
    {
      id: 'gibson',
      name: 'Gibson',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Duxton Hill',
      landmark: 'Bukit Pasoh Rd',
      address: '20 Bukit Pasoh Road, 2nd Floor, Singapore 089834',
      lat: 1.2799,
      lng: 103.8412,
      style: 'Modern Classics',
      cats: ['heritage', 'toprated'],
      photo: 'gibson',
      googleRating: 4.6,
      reviewCount: 499,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Sun–Tue 6pm–12am · Wed–Thu 6pm–1am · Fri–Sat 6pm–2am',
      shortHours: 'Open 6pm – 2am',
      signature: 'The Gibson with three house-pickled garnishes',
      summary: 'Welcoming second-floor shophouse bar pouring elevated classics with subtle Asian culinary twists alongside fresh oysters.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Gibson.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/gibsonsg',
        platform: 'SevenRooms',
        phone: '+65 9114 8385',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Signature Gibson Martini with three house-pickled garnishes',
          sake: 'Sake-vermouth blends & delicate Asian-inspired savoury serves'
        },
        serves: {
          champagne: 'Oyster-pairing champagne & crisp sparkling pours',
          whisky: 'Smooth stirred Scotch & Japanese whisky classics',
          rum: 'Balanced modern tropical classics',
          vodka: 'Cold savoury martinis & Espresso Martinis',
          mocktails: 'Zero-proof botanical & oyster-friendly refreshers'
        }
      }
    },
    {
      id: 'd-bespoke',
      name: 'D.Bespoke',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Duxton Hill',
      landmark: 'Bukit Pasoh Rd',
      address: '2 Bukit Pasoh Road, Singapore 089816',
      lat: 1.2792,
      lng: 103.8408,
      style: 'Japanese Ginza-Style',
      cats: ['ginza', 'sake'],
      photo: 'd-bespoke',
      googleRating: 4.3,
      reviewCount: 386,
      price: '$$$$',
      avgDrink: 'S$30',
      hours: 'Mon–Thu 6pm–1am · Fri–Sat 6pm–2am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 2am',
      signature: 'Bespoke Ginza classics & rare sherry/Calvados',
      summary: 'Authentic Japanese Ginza-style parlour by Daiki Kanetaka where cocktails are individually crafted to match your mood and palate.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/D-Bespoke.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 8512 7767',
        email: 'reservations@dbespoke.sg',
        website: 'https://dbespoke.sg/',
        note: 'No online booking portal — reserve directly by phone or email for Ginza-style counter seating.'
      },
      alcohol: {
        specialties: {
          cognac: 'Unrivalled library of vintage Sherry, Calvados, Armagnac & Cognac',
          gin: 'Bespoke hand-carved ice Ginza martinis & Japanese craft gins'
        },
        serves: {
          whisky: 'Rare Japanese whisky & vintage Scotch pours',
          sake: 'Artisanal Japanese shochu & aged sake',
          rum: 'Vintage sipping rums',
          amaro: 'Rare herbal liqueurs & classic digestifs'
        }
      }
    },
    {
      id: 'employees-only',
      name: 'Employees Only',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Amoy Street',
      landmark: 'Amoy Street',
      address: '112 Amoy Street, Singapore 069932',
      lat: 1.2816,
      lng: 103.8473,
      style: 'NYC Speakeasy',
      cats: ['speakeasy'],
      photo: 'employees-only',
      googleRating: 4.1,
      reviewCount: 1042,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Sun–Thu 5pm–1am · Fri–Sat 5pm–2am',
      shortHours: 'Open 5pm – 2am',
      signature: 'Amelia, Mata Hari & bone marrow poppers',
      summary: 'Supercool New York speakeasy transplant hidden behind a neon Psychic sign, famed for lively hospitality and bold cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Employees-Only-Singapore.html',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/employees-only-singapore',
        platform: 'Chope',
        phone: '+65 6221 7357',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: 'NYC-style Manhattan, rye & bourbon classics',
          vodka: 'Iconic Amelia (vodka, blackberry, elderflower) & Espresso Martinis'
        },
        serves: {
          cognac: 'Signature Mata Hari (chai-infused cognac & sweet vermouth)',
          gin: 'Classic Gimlets & dry martinis',
          tequila: 'Bold spicy margaritas & agave pours',
          champagne: 'Late-night celebratory champagne & prosecco',
          beer: 'Draft & bottled craft beers'
        }
      }
    },
    {
      id: 'the-other-room',
      name: 'The Other Room',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Orchard',
      landmark: 'Marriott Tang Plaza',
      address: '320 Orchard Road, #01-05 Marriott Tang Plaza Hotel 238865',
      lat: 1.3052,
      lng: 103.8328,
      style: 'Cask-Aged Speakeasy',
      cats: ['speakeasy', 'hotel', 'whisky', 'toprated'],
      photo: 'the-other-room',
      googleRating: 4.6,
      reviewCount: 410,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Mon–Thu 6pm–2am · Fri–Sat 6pm–3am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 3am',
      signature: 'Solera-aged & cask-finished spirits',
      summary: 'Clandestine Orchard speakeasy behind an unmarked matte-black door showcasing a vast library of solera-aged and cask-finished spirits.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/The-Other-Room.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/theotherroom',
        platform: 'SevenRooms',
        phone: '+65 8300 6085',
        email: 'reservations@theotherroom.com.sg',
        website: 'https://www.theotherroom.com.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          whisky: '400+ in-house cask-finished & solera-aged whiskies & smoked classics',
          rum: 'House-blended & wood-finished aged rums'
        },
        serves: {
          gin: 'Barrel-rested & bespoke botanical gin creations',
          cognac: 'Cask-finished brandies & rare digestifs',
          tequila: 'Wood-finished tequila & mezcal pours',
          champagne: 'Late-night hotel champagne service'
        }
      }
    },
    {
      id: 'shin-gi-tai',
      name: 'Shin Gi Tai',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Amoy Street',
      landmark: 'Telok Ayer St',
      address: '179A Telok Ayer Street, 2nd Floor, Singapore 068627',
      lat: 1.2807,
      lng: 103.8482,
      style: 'Japanese Ginza-Style',
      cats: ['ginza', 'sake', 'toprated'],
      photo: 'shin-gi-tai',
      googleRating: 4.9,
      reviewCount: 222,
      price: '$$$',
      avgDrink: 'S$27',
      hours: 'Tue–Sat 6pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 12am',
      signature: 'Precision Japanese classics & bespoke serves',
      summary: 'Intimate tribute to Ginza bar craftsmanship tucked above Telok Ayer Street with understated elegance and razor-sharp classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Shin-Gi-Tai.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 9477 8755',
        whatsapp: '6594778755',
        note: 'No online booking page — call or WhatsApp ahead for intimate second-floor counter seating.'
      },
      alcohol: {
        specialties: {
          gin: 'Razor-sharp Ginza martinis & bespoke botanical classics',
          whisky: 'Curated Japanese whisky & precision Scotch highballs'
        },
        serves: {
          sake: 'Japanese shochu, umeshu & sake-kissed signatures',
          amaro: 'Textbook Negronis & vintage vermouth pours',
          cognac: 'Precision Sidecars & brandy classics',
          rum: 'Crisp daiquiris & aged rum serves'
        }
      }
    },
    {
      id: 'the-bar-kakure',
      name: 'The Bar Kakure',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Orchard',
      landmark: 'Scotts Road',
      address: '29 Scotts Road, Level 2, Singapore 228224',
      lat: 1.3095,
      lng: 103.8336,
      style: '10-Seat Ginza Counter',
      cats: ['ginza', 'speakeasy', 'sake', 'toprated'],
      photo: 'the-bar-kakure',
      googleRating: 4.6,
      reviewCount: 155,
      price: '$$$$',
      avgDrink: 'S$30',
      hours: 'Mon–Sat 6pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 1am',
      signature: '10-seat authentic Japanese counter-bar classics',
      summary: 'Secret 10-seat Japanese cocktail sanctuary hidden behind a discreet door on Scotts Road offering serene counter-bar craft.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/The-Bar-Kakure.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/the-bar-kakure/reserve/landing',
        platform: 'TableCheck',
        phone: '+65 9061 6109',
        whatsapp: '6590616109',
        email: 'info@thebarkakure.com',
        website: 'https://thebarkakure.com/',
        note: 'Online reservations via TableCheck (10-seat counter, max 3 guests)'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare Japanese whiskies (Yamazaki, Hakushu, Chichibu) & hand-carved ice pours',
          gin: 'Seasonal Japanese-fruit & classic Ginza counter martinis'
        },
        serves: {
          sake: 'Boutique Japanese sake & artisanal shochu',
          cognac: 'Refined vintage brandy & Calvados pours',
          champagne: 'Seasonal fresh-fruit champagne Bellinis & flutes'
        }
      }
    },
    {
      id: 'antidote',
      name: 'Anti:dote',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Bugis & Purvis St',
      landmark: 'Fairmont Singapore',
      address: '80 Bras Basah Road, Level 1, Fairmont Singapore 189560',
      lat: 1.2933,
      lng: 103.8535,
      style: 'Botanical Hotel Bar',
      cats: ['hotel', 'sustainable'],
      photo: 'antidote',
      googleRating: 4.3,
      reviewCount: 680,
      price: '$$$$',
      avgDrink: 'S$26',
      hours: 'Daily 11:45am–2:30pm, 3pm–1am',
      shortHours: 'Open 3pm – 1am',
      signature: 'Garden-to-glass botanical cocktails & tapas',
      summary: 'Innovative Fairmont hotel bar blending progressive mixology, an in-house herb garden, and curated modern tapas.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Anti-dote.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/antidote/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+65 6431 6156',
        email: 'dining.singapore@fairmont.com',
        website: 'https://www.antidotebar.sg/',
        note: 'Online reservations via SevenRooms (Fairmont Singapore)'
      },
      alcohol: {
        specialties: {
          gin: 'Garden-to-glass herb-garden botanical gin cocktails',
          mocktails: 'Dedicated botanical zero-proof & afternoon tea elixirs'
        },
        serves: {
          champagne: 'Afternoon tea & evening champagne pours by the glass',
          whisky: 'Hotel selection of single malts & smoked cocktails',
          wine: 'International wine list paired with modern tapas',
          rum: 'Tropical garden-herb rum serves'
        }
      }
    },
    {
      id: 'rpm-by-dbespoke',
      name: 'RPM by D.Bespoke',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Duxton Hill',
      landmark: 'Duxton Road',
      address: '16 Duxton Road, Singapore 089482',
      lat: 1.27945,
      lng: 103.84342,
      style: 'Vinyl & Shochu Bar',
      cats: ['listening', 'ginza', 'sake'],
      photo: 'rpm-by-dbespoke',
      googleRating: 4.3,
      reviewCount: 230,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Tue–Sun 6pm–12am · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 12am',
      signature: 'Rare Japanese shochu highballs & vinyl acoustics',
      summary: 'Vinyl listening bar and shochu hideaway by Daiki Kanetaka marrying warm analog records with rare Japanese craft spirits.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/RPM-by-D-Bespoke.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 8359 1334',
        email: 'reservations@dbespoke.sg',
        note: 'No online booking portal — call or email to reserve a table; walk-ins also welcome.'
      },
      alcohol: {
        specialties: {
          sake: 'Singapore\'s premier rare Japanese shochu, awamori & artisanal sake library'
        },
        serves: {
          whisky: 'Japanese whisky highballs & vintage vinyl-bar pours',
          gin: 'Japanese craft gin & shochu-split martinis',
          beer: 'Japanese craft lagers & crisp drafts'
        }
      }
    },
    {
      id: 'one-ninety',
      name: 'One-Ninety Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Orchard',
      landmark: 'Four Seasons Hotel',
      address: '190 Orchard Boulevard, Lobby Level, Four Seasons Hotel 248646',
      lat: 1.3049,
      lng: 103.8286,
      style: 'Botanical Hotel Bar',
      cats: ['hotel', 'sustainable'],
      photo: 'one-ninety',
      googleRating: 4.4,
      reviewCount: 380,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Daily 11am–11:30pm',
      shortHours: 'Open 11am – 11:30pm',
      signature: 'Southeast Asian botanical cocktails & terrace',
      summary: 'Lavish botanical playground at Four Seasons Hotel Singapore with an alfresco garden terrace and regional botanical drinks.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/One-Ninety.html',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/one-ninety-bar',
        platform: 'Chope',
        phone: '+65 6831 7653',
        whatsapp: '6594553466',
        email: 'dining.singapore@fourseasons.com',
        note: 'Online reservations via Chope (Four Seasons Hotel Singapore)'
      },
      alcohol: {
        specialties: {
          gin: 'Southeast Asian botanical & garden-terrace gin cocktails',
          champagne: 'Four Seasons grand marque champagne & terrace sparkling service'
        },
        serves: {
          whisky: 'Luxury hotel single malt Scotch & Japanese whisky',
          wine: 'Fine international wine list',
          rum: 'Tropical botanical rum serves',
          mocktails: 'Botanical garden zero-proof creations'
        }
      }
    },
    {
      id: 'neon-pigeon',
      name: 'Neon Pigeon',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Boat Quay',
      landmark: 'Carpenter Street',
      address: '36 Carpenter Street, #01-01, Singapore 059915',
      lat: 1.2881,
      lng: 103.8473,
      style: 'Modern Izakaya Bar',
      cats: ['heritage', 'sake'],
      photo: 'neon-pigeon',
      googleRating: 4.4,
      reviewCount: 1120,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Daily 5:30pm–12am',
      shortHours: 'Open 5:30pm – 12am',
      signature: 'Homemade Japanese-infused cocktails & izakaya',
      summary: 'High-energy modern Japanese izakaya and cocktail bar on Carpenter Street driven by house-made Japanese ingredients.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Neon-Pigeon.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/neonpigeon',
        platform: 'SevenRooms',
        phone: '+65 3129 7551',
        email: 'info@neonpigeonsg.com',
        website: 'https://www.neonpigeonsg.com/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          sake: 'Curated modern izakaya sake flights, umeshu & yuzu-infused cocktails',
          whisky: 'High-energy Japanese whisky highballs & Toki draft pours'
        },
        serves: {
          gin: 'Japanese craft gin & shiso botanical drinks',
          beer: 'Cold Japanese draft beer & craft cans',
          wine: 'Crisp natural & food-pairing wines',
          mocktails: 'Yuzu & matcha zero-proof highballs'
        }
      }
    },
    {
      id: 'spago-bar',
      name: 'Spago Bar & Lounge',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Marina Bay',
      landmark: 'Marina Bay Sands L57',
      address: '10 Bayfront Avenue, Tower 2 Level 57, Marina Bay Sands 018956',
      lat: 1.2834,
      lng: 103.8607,
      style: 'Rooftop Skybar',
      cats: ['rooftop', 'hotel'],
      photo: 'spago-bar',
      googleRating: 4.3,
      reviewCount: 1635,
      price: '$$$$',
      avgDrink: 'S$29',
      hours: 'Sun–Thu 8:30am–12am · Fri–Sat 8:30am–1am',
      shortHours: 'Open until 1am',
      signature: 'Love You Long Time & infinity pool skyline serves',
      summary: 'Chic open-air lounge on Level 57 of Marina Bay Sands overlooking the infinity pool and sweeping city skyline.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Spago-Bar-and-Lounge.html',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/spago-bar-lounge',
        platform: 'Chope',
        phone: '+65 6688 9955',
        website: 'https://www.marinabaysands.com/restaurants/spago-bar-and-lounge.html',
        note: 'Online reservations via Chope (Marina Bay Sands Level 57)'
      },
      alcohol: {
        specialties: {
          champagne: 'Infinity-poolside prestige champagne & sunset bubbles',
          vodka: 'Signature Love You Long Time (tangerine vodka, sake, Thai basil)'
        },
        serves: {
          wine: 'Wolfgang Puck Californian & Old World cellar list',
          gin: 'Poolside botanical G&Ts & martinis',
          tequila: 'Californian-inspired spicy margaritas',
          whisky: 'Premium Scotch & bourbon pours',
          mocktails: 'Sunset rooftop zero-proof refreshers'
        }
      }
    },
    {
      id: 'ce-la-vi',
      name: 'CÉ LA VI',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Marina Bay',
      landmark: 'Marina Bay Sands L57',
      address: '1 Bayfront Avenue, Tower 3 Level 57, Marina Bay Sands 018971',
      lat: 1.2847,
      lng: 103.8610,
      style: 'Rooftop Skybar',
      cats: ['rooftop'],
      photo: 'ce-la-vi',
      googleRating: 4.3,
      reviewCount: 10365,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Daily 12pm–late',
      shortHours: 'Open 12pm – late',
      signature: 'Skyline sunset cocktails & 360° bay views',
      summary: 'Iconic Marina Bay Sands rooftop skybar offering sweeping 360-degree views across Marina Bay and the Singapore Strait.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Ce-La-Vi.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/celavisingapore/',
        platform: 'SevenRooms',
        email: 'reservation-sg@celavi.com',
        website: 'https://sg.celavi.com/',
        note: 'Online reservations via SevenRooms (Marina Bay Sands SkyPark)'
      },
      alcohol: {
        specialties: {
          champagne: 'Iconic 360° skyline champagne bottle service & sunset flutes',
          rum: 'Tropical sunset skybar signatures & Asian-spiced punches'
        },
        serves: {
          vodka: 'Skyline Espresso Martinis & club-lounge vodka serves',
          gin: 'Botanical rooftop G&Ts',
          tequila: 'Sunset margaritas & agave cocktails',
          wine: 'Rosé & international rooftop wines',
          beer: 'Draft lagers & poolside brews'
        }
      }
    },
    {
      id: 'writers-bar',
      name: 'Writers Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: null,
      area: 'Bugis & Purvis St',
      landmark: 'Raffles Singapore',
      address: '1 Beach Road, Raffles Singapore 189673',
      lat: 1.2949,
      lng: 103.8545,
      style: 'Grand Hotel Bar',
      cats: ['hotel', 'heritage', 'wine'],
      photo: 'writers-bar',
      googleRating: 4.5,
      reviewCount: 221,
      price: '$$$$',
      avgDrink: 'S$30',
      hours: 'Sun–Thu 5pm–11:30pm · Fri–Sat 5pm–12am',
      shortHours: 'Open 5pm – 12am',
      signature: 'Literary-inspired artisanal cocktails & vintages',
      summary: 'Intimate brass-and-marble tribute to Raffles Singapore\'s famous literary guests, pouring bespoke classics and rare champagnes.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Singapore/Singapore/Writers-Bar.html',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/writersbar/writers-bar-rafflesbrandsite',
        platform: 'SevenRooms',
        phone: '+65 6412 1816',
        email: 'singapore@raffles.com',
        website: 'https://www.raffles.com/singapore/dining/writers-bar/',
        note: 'Online reservations via SevenRooms (Raffles Singapore)'
      },
      alcohol: {
        specialties: {
          champagne: 'Billecart-Salmon & rare grand marque vintage champagnes at Raffles',
          gin: 'Raffles 1915 Gin & heritage literary martinis'
        },
        serves: {
          whisky: 'Ultra-rare single malts & vintage collector whiskies',
          cognac: 'Historic vintage cognacs & digestifs',
          wine: 'Raffles grand cellar fine wines',
          mocktails: 'Refined literary-inspired zero-proof drinks'
        }
      }
    },

    // ==================== CENTRAL AREA >4.5★ GOOGLE MAPS GEMS (45 BARS) ====================
    // --- CHAMPAGNE & WINE BARS (8) ---
    {
      id: 'convivial',
      name: 'Convivial Champagne Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Champagne',
      area: 'Boat Quay',
      landmark: 'North Canal Road',
      address: '11 North Canal Road, #01-01 The Offshore, Singapore 048824',
      lat: 1.28622,
      lng: 103.84858,
      style: 'Champagne Bar',
      cats: ['toprated', 'wine'],
      photo: 'convivial',
      googleRating: 5.0,
      reviewCount: 81,
      price: '$$$$',
      avgDrink: 'S$30',
      hours: 'Mon–Sat 4pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 4pm – 12am',
      signature: 'Rare grower champagnes by the glass & oysters',
      summary: 'Singapore\'s dedicated temple to grower and prestige cuvée champagne by sommelier Yeo Xi Yang, featuring a 200+ bottle champagne vault and warm, unpretentious counter hospitality.',
      reservation: {
        url: 'https://www.tablecheck.com/en/convivial-champagne-bar/reserve/',
        platform: 'TableCheck',
        phone: '+65 8076 5674',
        website: 'https://www.convivial.com.sg/',
        note: 'Online reservations via TableCheck'
      },
      alcohol: {
        specialties: {
          champagne: '200+ grower, blanc de blancs & prestige cuvée champagnes by glass & bottle',
          wine: 'Curated Burgundy, Coteaux Champenois & rare French still wines'
        },
        serves: {
          cognac: 'Fine Ratafia Champenois & Marc de Champagne digestifs',
          amaro: 'Champagne aperitifs & French vermouths'
        }
      }
    },
    {
      id: 'temper-wine',
      name: 'temper. Wine Room & Lounge',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Wine Lounge',
      area: 'Tanjong Pagar',
      landmark: 'Mondrian Singapore Duxton',
      address: '83 Neil Road, #01-07 Mondrian Singapore Duxton, Singapore 089813',
      lat: 1.27894,
      lng: 103.84207,
      style: 'Wine Room & Listening Lounge',
      cats: ['toprated', 'wine', 'listening'],
      photo: 'temper-wine',
      googleRating: 4.7,
      reviewCount: 377,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Mon–Thu 5pm–1am · Fri 12pm–1am · Sat 3pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 1am',
      signature: '1,000+ label wine vault, grower champagne & late-night vinyl',
      summary: 'Sultry, design-forward wine room and music lounge tucked inside Mondrian Duxton, housing an expansive walk-in cellar alongside sharp classics and late-night bites.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/temper/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+65 9722 1253',
        email: 'enquiries@temper.sg',
        website: 'https://www.temper.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: '1,000+ label walk-in wine vault spanning Burgundy, Piedmont & New World gems',
          champagne: 'Deep grower champagne, vintage cuvées & sparkling flights by the glass'
        },
        serves: {
          gin: 'Crisp lounge martinis & botanical aperitifs',
          whisky: 'Curated single malts & stirred Old Fashioneds',
          amaro: 'Italian amari & vermouth nightcaps',
          mocktails: 'Zero-proof wine proxies & botanical spritzes'
        }
      }
    },
    {
      id: 'praelum',
      name: 'Praelum Wine Bistro',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Wine Bistro',
      area: 'Duxton Hill',
      landmark: 'Duxton Hill',
      address: '4 Duxton Hill, Singapore 089590',
      lat: 1.27900,
      lng: 103.84248,
      style: 'Sommelier Wine Bistro',
      cats: ['toprated', 'wine', 'heritage'],
      photo: 'praelum',
      googleRating: 4.7,
      reviewCount: 414,
      price: '$$$',
      avgDrink: 'S$22',
      hours: 'Mon–Sat 6pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Walk-in wine cellar & Coravin fine pours by the glass',
      summary: 'Beloved Duxton Hill wine institution where approachable sommeliers guide guests through a vast walk-in cellar of rare Old World and boutique wines by glass or bottle.',
      reservation: {
        url: 'https://inline.app/booking/-Mx2H7DoCURQ_XD4kR6B:inline-live-2/-Mx2H7kCPsVsJwVxoN15?language=en',
        platform: 'Inline',
        phone: '+65 9022 0141',
        website: 'https://praelum.com.sg/',
        note: 'Online reservations via Inline'
      },
      alcohol: {
        specialties: {
          wine: '1,000+ bottle walk-in cellar with Coravin fine Burgundy, Bordeaux & Piedmont pours',
          champagne: 'Sommelier-selected grower & vintage champagnes'
        },
        serves: {
          cognac: 'Vintage armagnac, cognac & fortified sherry/port flights',
          beer: 'Artisanal European bottled beers'
        }
      }
    },
    {
      id: 'vue-bar',
      name: 'VUE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Rooftop Spritz',
      area: 'Marina Bay',
      landmark: 'OUE Bayfront L19',
      address: '50 Collyer Quay, Rooftop Level 19 OUE Bayfront, Singapore 049321',
      lat: 1.28297,
      lng: 103.85287,
      style: 'Rooftop Spritz & Wine Bar',
      cats: ['toprated', 'rooftop', 'wine'],
      photo: 'vue-bar',
      googleRating: 4.7,
      reviewCount: 1737,
      price: '$$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Sat 11:30am–2pm, 5:30pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 5:30pm – 12am',
      signature: 'Singapore\'s first rooftop spritz bar & panoramic bay views',
      summary: 'Perched 19 floors above Collyer Quay with uninterrupted Marina Bay views, boasting Singapore\'s first dedicated rooftop spritz bar and a powerhouse champagne & wine cellar.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/vue/reserve',
        platform: 'TableCheck',
        phone: '+65 8879 0923',
        whatsapp: '6588790923',
        email: 'dining@vue.com.sg',
        website: 'https://www.vue.com.sg/',
        note: 'Online reservations via TableCheck'
      },
      alcohol: {
        specialties: {
          amaro: 'Singapore\'s first rooftop Spritz bar: bespoke Aperol, Campari & botanical spritzes',
          champagne: 'Expansive prestige & grower champagne list overlooking Marina Bay',
          wine: 'Sommelier-curated Old & New World cellar wines'
        },
        serves: {
          gin: 'Mediterranean botanical G&Ts & dry martinis',
          whisky: 'Premium Scotch & Japanese whisky pours',
          mocktails: 'Zero-proof rooftop spritzes & citrus coolers'
        }
      }
    },
    {
      id: 'merci-marcel-club',
      name: 'Merci Marcel Club Street',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · French Wine',
      area: 'Amoy Street',
      landmark: 'Club Street',
      address: '7-9 Club Street, Singapore 069403',
      lat: 1.28272,
      lng: 103.84706,
      style: 'French Wine & Cocktail Bistro',
      cats: ['toprated', 'wine'],
      photo: 'merci-marcel-club',
      googleRating: 4.7,
      reviewCount: 3929,
      price: '$$',
      avgDrink: 'S$21',
      hours: 'Sun–Tue 8am–10:30pm · Wed–Sat 8am–11:50pm',
      shortHours: 'Open until 11:50pm',
      signature: 'French organic wines, champagne & Parisian craft cocktails',
      summary: 'Chic, sunlit Club Street French social house seamlessly shifting from daytime café to buzzing evening wine and champagne bar with over 3,900 glowing reviews.',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/mercimarcelclubstreet',
        platform: 'SevenRooms',
        website: 'https://mercimarcelgroup.com/merci-marcel/club-street-singapore/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: 'Curated French organic, biodynamic & natural wines by the glass',
          champagne: 'French champagne, crémant & sparkling apéritifs all day'
        },
        serves: {
          amaro: 'St-Germain, Lillet & Riviera-style French spritzes',
          gin: 'Botanical French gin cocktails & G&Ts',
          vodka: 'Espresso Martinis & bright Parisian signatures',
          beer: 'French craft lagers & cider',
          mocktails: 'Botanical French zero-proof coolers'
        }
      }
    },
    {
      id: 'the-winery-chijmes',
      name: 'The Winery Tapas | Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Spanish Wine',
      area: 'Bugis & Purvis St',
      landmark: 'CHIJMES Courtyard',
      address: '30 Victoria Street, #B1-05 CHIJMES, Singapore 187996',
      lat: 1.29503,
      lng: 103.85261,
      style: 'Spanish Wine & Tapas Bar',
      cats: ['toprated', 'wine', 'heritage'],
      photo: 'the-winery-chijmes',
      googleRating: 4.6,
      reviewCount: 2598,
      price: '$$',
      avgDrink: 'S$19',
      hours: 'Mon–Sat 11:30am–1am · Sun 11:30am–12am',
      shortHours: 'Open until 1am',
      signature: 'Spanish Rioja, Cava, house sangria & late-night tapas',
      summary: 'Lively subterranean Spanish wine lounge inside historic CHIJMES pouring Old World Spanish and European bottles, crisp Cava, and sizzling late-night tapas until 1am.',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/thewinerychijmes',
        platform: 'SevenRooms',
        phone: '+65 8388 8850',
        whatsapp: '6583888850',
        website: 'https://thewinery.com.sg/locations/chijmes',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: 'Extensive Spanish Rioja, Ribera del Duero, European wines & house sangria',
          champagne: 'Spanish Cava, prosecco & celebratory champagne bottles'
        },
        serves: {
          gin: 'Spanish-style Copa balloon Gin & Tonics',
          amaro: 'Spanish vermouth & Aperol spritzes',
          cognac: 'Andalusian dry & sweet sherry pours',
          beer: 'Cold Spanish Estrella drafts'
        }
      }
    },
    {
      id: 'sospiri',
      name: 'Sospiri',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Italian Rooftop',
      area: 'Marina Bay',
      landmark: 'IOI Central Blvd L7',
      address: '2 Central Boulevard, #07-02 IOI Central Boulevard Towers, Singapore 018916',
      lat: 1.27978,
      lng: 103.85147,
      style: 'Italian Rooftop Wine & Spritz Bar',
      cats: ['toprated', 'rooftop', 'wine'],
      photo: 'sospiri',
      googleRating: 4.6,
      reviewCount: 772,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Mon–Sat 11:30am–11pm · Sun Closed',
      shortHours: 'Mon–Sat · 11:30am – 11pm',
      signature: 'All-Italian wines, Franciacorta & Roman rooftop spritzes',
      summary: 'Breezy seventh-floor Southern Italian rooftop bar above Marina Bay pouring an all-Italian list of Franciacorta, Prosecco, coastal wines, and spritzes amidst lush garden terraces.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/sospiri/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+65 9478 0906',
        email: 'book@sospiri.sg',
        website: 'https://www.sospiri.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: 'All-Italian cellar celebrating Southern Italian reds, Etna whites & Barolo',
          amaro: 'Roman aperitivo spritzes, Italian amari & Negronis',
          champagne: 'Italian Franciacorta, Prosecco Superiore & champagne pours'
        },
        serves: {
          gin: 'Italian botanical gin serves & coastal G&Ts',
          cognac: 'Artisanal grappa & limoncello digestifs',
          beer: 'Italian craft & Peroni draft beers',
          mocktails: 'Mediterranean citrus zero-proof spritzes'
        }
      }
    },
    {
      id: 'artemis-sky-bar',
      name: 'Artemis Grill & Sky Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Level 40 Skybar',
      area: 'Amoy Street',
      landmark: 'CapitaGreen L40',
      address: '138 Market Street, #40-01 CapitaGreen, Singapore 048946',
      lat: 1.28178,
      lng: 103.85009,
      style: 'Mediterranean Sky Bar',
      cats: ['toprated', 'rooftop', 'wine'],
      photo: 'artemis-sky-bar',
      googleRating: 4.6,
      reviewCount: 1722,
      price: '$$$$',
      avgDrink: 'S$25',
      hours: 'Mon–Fri 11:30am–2:30pm, 5:30pm–10pm · Sat 6pm–10pm · Sun Closed',
      shortHours: 'Mon–Sat · until 10pm',
      signature: 'Mediterranean wine list & 40th-floor olive-tree terrace cocktails',
      summary: 'Soaring 40 floors above Raffles Place with a 100-year-old olive tree on its open-air sky terrace, pairing Mediterranean wines and champagne with panoramic CBD sunset views.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/artemissg/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+65 9850 7954',
        whatsapp: '6598507954',
        website: 'https://artemisgrill.com.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          wine: 'Mediterranean Old World wine vault spanning France, Italy, Spain & Greece',
          champagne: 'Sky-high vintage & NV champagne pours on the L40 terrace'
        },
        serves: {
          gin: 'Mediterranean herb & rosemary G&Ts',
          amaro: 'Sunset spritzes & classic Negronis',
          whisky: 'Single malt Scotch & bourbon pours',
          mocktails: 'Fresh Mediterranean botanical zero-proof drinks'
        }
      }
    },

    // --- WHISKY & RARE SPIRITS BARS (7) ---
    {
      id: 'the-emerald-room',
      name: 'The Emerald Room',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Whisky & Vinyl',
      area: 'Boat Quay',
      landmark: 'North Canal Road',
      address: '13 North Canal Road, #01-02, Singapore 048826',
      lat: 1.28605,
      lng: 103.84875,
      style: 'Vintage Whisky & Vinyl Bar',
      cats: ['toprated', 'whisky', 'listening'],
      photo: 'the-emerald-room',
      googleRating: 4.9,
      reviewCount: 132,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Sat 5pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 12am',
      signature: 'Rare closed-distillery Scotch, Samaroli bottlings & vinyl',
      summary: 'The beloved reincarnation of cult whisky haven The Swan Song — an eclectic, soulful whisky and vinyl parlour pouring ghost-distillery Scotch, single-barrel bourbons, and crisp Guinness.',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 9172 7081',
        whatsapp: '6591727081',
        website: 'http://www.theswansong.com.sg/',
        note: 'No online booking portal — call or WhatsApp ahead for intimate whisky bar seating.'
      },
      alcohol: {
        specialties: {
          whisky: 'Legendary vintage Scotch (Port Ellen, Brora, Samaroli), independent bottlings & single-barrel bourbon'
        },
        serves: {
          beer: 'Acclaimed cold draft Guinness pours',
          wine: 'Growing behind-the-bar wine cabinet selection',
          rum: 'Select independent-bottler aged rums',
          gin: 'Classic stirred gin serves'
        }
      }
    },
    {
      id: 'quaich-bar-wanderlust',
      name: 'Quaich Bar Wanderlust',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Whisky Lounge',
      area: 'Bugis & Purvis St',
      landmark: 'Frasers House Middle Rd',
      address: '80 Middle Road, Lobby Level Frasers House, Singapore 188966',
      lat: 1.29835,
      lng: 103.85490,
      style: 'Luxury Whisky Lounge',
      cats: ['toprated', 'whisky', 'hotel'],
      photo: 'quaich-bar-wanderlust',
      googleRating: 4.9,
      reviewCount: 659,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Mon–Thu 5pm–1am · Fri–Sat 5pm–2am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 2am',
      signature: '500+ rare whiskies & global dram tasting flights',
      summary: 'Singapore\'s highest-reviewed grand whisky lounge at 80 Middle Road, pouring over 500 rare Scotch, Japanese, and world whiskies alongside inventive whisky-led cocktails.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/quaich-bar-wanderlust',
        platform: 'Chope',
        phone: '+65 6825 1045',
        whatsapp: '6581813832',
        email: 'wanderlust@whiskystore.com.sg',
        website: 'https://quaichbar.com.sg/quaich-bar-wanderlust/',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: '500+ single malt Scotch, rare Japanese whisky, bourbon & bespoke tasting flights'
        },
        serves: {
          cognac: 'Collector cognacs & aged armagnacs',
          rum: 'Rare single-cask sipping rums',
          gin: 'Boutique Scottish botanical gins & martinis',
          champagne: 'Celebratory champagne by the glass & bottle',
          wine: 'Curated red & white hotel pours'
        }
      }
    },
    {
      id: 'quaich-bar-collector',
      name: 'Quaich Bar Collector',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Whisky Pioneer',
      area: 'River Valley',
      landmark: 'Waterfront Plaza',
      address: '390A Havelock Road, #01-09/10 Waterfront Plaza, Singapore 169664',
      lat: 1.29032,
      lng: 103.83468,
      style: 'Classic Whisky Institute',
      cats: ['toprated', 'whisky', 'heritage'],
      photo: 'quaich-bar-collector',
      googleRating: 4.8,
      reviewCount: 346,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Sun–Thu 5pm–1am · Fri–Sat 5pm–2am',
      shortHours: 'Open 5pm – 2am',
      signature: 'Singapore\'s original 2007 whisky bar with 500+ drams',
      summary: 'Established in 2007 as Singapore\'s pioneering dedicated whisky bar along the river, offering 500+ boutique, vintage, and single-cask drams guided by seasoned whisky specialists.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/quaich-bar-waterfront-plaza',
        platform: 'Chope',
        phone: '+65 8181 3832',
        whatsapp: '6581813832',
        email: 'clair@whiskystore.com.sg',
        website: 'https://quaichbar.com.sg/quaich-bar-collector/',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: '500+ boutique Scotch, Japanese whisky, Islay malts & vintage collector drams'
        },
        serves: {
          cognac: 'Fine aged cognac & brandy pairings',
          rum: 'Aged Caribbean & single-cask rums',
          gin: 'Classic G&Ts & botanical serves',
          wine: 'Classic reds & champagne pours'
        }
      }
    },
    {
      id: 'the-single-cask',
      name: 'The Single Cask',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Single Cask',
      area: 'Amoy Street',
      landmark: 'Amoy Street',
      address: '73A Amoy Street, Singapore 069892',
      lat: 1.28048,
      lng: 103.84702,
      style: 'Independent Bottler Whisky Bar',
      cats: ['toprated', 'whisky'],
      photo: 'the-single-cask',
      googleRating: 4.8,
      reviewCount: 202,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Mon–Sat 5pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 12am',
      signature: 'Cask-strength independent whisky bottlings & bespoke flights',
      summary: 'Cozy upstairs sanctuary on Amoy Street dedicated to unchillfiltered, natural-colour independent single-cask whiskies — including the bar\'s own house single-cask bottlings.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-single-cask',
        platform: 'Chope',
        phone: '+65 8877 9072',
        email: 'events@thesinglecask.sg',
        website: 'https://www.thesinglecask.sg/',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: '400+ cask-strength independent bottlings, Scotch single malts & house single-cask releases'
        },
        serves: {
          rum: 'Independent-bottler single-cask rums',
          gin: 'Small-batch Scottish craft gins',
          beer: 'Fresh draft Guinness & craft pours',
          cognac: 'Select single-cask armagnacs & brandies'
        }
      }
    },
    {
      id: 'the-auld-alliance',
      name: 'The Auld Alliance',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Rare Spirits',
      area: 'Bugis & Purvis St',
      landmark: 'Capitol Singapore',
      address: '15 Stamford Road, #01-62 Capitol Singapore, Singapore 178906',
      lat: 1.29328,
      lng: 103.85155,
      style: 'Rare Whisky & Vintage Spirits Library',
      cats: ['toprated', 'whisky', 'heritage'],
      photo: 'the-auld-alliance',
      googleRating: 4.7,
      reviewCount: 243,
      price: '$$$$',
      avgDrink: 'S$30',
      hours: 'Wed–Mon 5pm–1am · Tue Closed',
      shortHours: 'Wed–Mon · 5pm – 1am',
      signature: '1,000+ vintage Scotch, Japanese whisky & rare Caroni rums',
      summary: 'Asia\'s most storied fine-and-rare spirits institution, now shining at Capitol Singapore with over 1,000 museum-grade bottles of vintage Scotch, Japanese whisky, Caroni rum, and antique cognac.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-auld-alliance',
        platform: 'Chope',
        phone: '+65 6337 2201',
        website: 'https://theauldalliance.myshopify.com/',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: '1,000+ bottle library of antique Scotch, rare Japanese whisky & exclusive house bottlings',
          rum: 'World-class collection of rare Caroni, Demerara & vintage independent-bottled rums',
          cognac: 'Century-old cognacs, armagnacs, Calvados & rare eau-de-vie'
        },
        serves: {
          champagne: 'Prestigious collector champagnes (including rare vintage bottles like Salon)',
          wine: 'Fine vintage cellar bottles'
        }
      }
    },
    {
      id: 'the-writing-club',
      name: 'The Writing Club',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Whisky Library',
      area: 'Orchard',
      landmark: 'Palais Renaissance',
      address: '390 Orchard Road, #02-10 Palais Renaissance, Singapore 238871',
      lat: 1.30685,
      lng: 103.82984,
      style: 'Bespoke Whisky Library',
      cats: ['toprated', 'whisky'],
      photo: 'the-writing-club',
      googleRating: 4.6,
      reviewCount: 99,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Mon–Sat 4pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 4pm – 12am',
      signature: '700+ curated whiskies & plush velvet library lounge',
      summary: 'Plush leather-and-velvet bespoke whisky library tucked on Level 2 of Palais Renaissance, boasting 700+ rare malts, Japanese whiskies, and hand-crafted spirit-forward classics.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-writing-club',
        platform: 'Chope',
        phone: '+65 9362 8626',
        email: 'reservation@thewritingclub.com.sg',
        website: 'https://thewritingclub.com.sg/',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          whisky: '700+ hand-picked single malt Scotch, rare Japanese whiskies, bourbon & rye'
        },
        serves: {
          cognac: 'Small-batch vintage armagnac & cognac',
          rum: 'Aged sipping rums & dark rum classics',
          gin: 'Refined classic martinis & G&Ts',
          champagne: 'Champagne & sparkling pours by the glass'
        }
      }
    },
    {
      id: 'malts-whisky-bar',
      name: 'malts | whisky bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Whisky Bar',
      area: 'Marina Bay',
      landmark: 'Marina Square',
      address: '6 Raffles Boulevard, #01-07/08 Marina Square, Singapore 039594',
      lat: 1.29161,
      lng: 103.85682,
      style: 'Boutique Whisky Bar',
      cats: ['toprated', 'whisky'],
      photo: 'malts-whisky-bar',
      googleRating: 4.6,
      reviewCount: 168,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Mon–Fri 4pm–11pm · Sat–Sun Closed',
      shortHours: 'Mon–Fri · 4pm – 11pm',
      signature: 'Backlit whisky wall of 400+ Scotch & Japanese malts',
      summary: 'Sleek, intimate weekday whisky sanctuary at Marina Square favoured by CBD executives for its 400+ backlit bottle collection, fair dram pricing, and calm dark-wood ambiance.',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 9622 2869',
        whatsapp: '6584944714',
        website: 'https://www.malts.com.sg/',
        note: 'No online booking portal — reserve via WhatsApp or call the bar directly (Mon–Fri evenings).'
      },
      alcohol: {
        specialties: {
          whisky: '400+ single malt Scotch, Japanese whiskies & guided dram flights'
        },
        serves: {
          gin: 'Classic gin highballs & martinis',
          wine: 'Curated Old World wines by the bottle',
          beer: 'Cold Japanese draft beers'
        }
      }
    },

    // --- SAKE, UMESHU & JAPANESE SPIRITS BARS (4) ---
    {
      id: 'shako-ba',
      name: 'Shakō-Ba SG',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Japanese Bar',
      area: 'Boat Quay',
      landmark: 'North Canal Road',
      address: '12 North Canal Road, #02-01, Singapore 048825',
      lat: 1.28635,
      lng: 103.84888,
      style: 'Japanese Cocktail & Whisky Bar',
      cats: ['toprated', 'sake', 'whisky', 'ginza'],
      photo: 'shako-ba',
      googleRating: 4.9,
      reviewCount: 1534,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Daily 5pm–12am',
      shortHours: 'Open 5pm – 12am',
      signature: 'Japanese-craft cocktails, rare sake & Suntory highballs',
      summary: 'Hugely beloved 4.9★ Japanese bar above North Canal Road (1,500+ reviews), marrying Tokyo izakaya warmth with razor-sharp Japanese whisky highballs, craft sake, and signature cocktails.',
      reservation: {
        url: 'https://shakoba.oddle.me/en_SG/reservations',
        platform: 'Oddle',
        website: 'https://www.shakoba.com.sg/',
        note: 'Online reservations via Oddle'
      },
      alcohol: {
        specialties: {
          sake: 'Curated boutique Japanese sake, shochu & seasonal umeshu pours',
          whisky: 'Precision Japanese whisky highballs & rare Japanese malt drams'
        },
        serves: {
          gin: 'Japanese craft gin (Roku, Ki No Bi) botanical cocktails',
          beer: 'Ice-cold Japanese draft lagers',
          champagne: 'Sparkling sake & celebratory bubbly',
          mocktails: 'Yuzu, shiso & green-tea zero-proof refreshers'
        }
      }
    },
    {
      id: 'mobomoga',
      name: 'MoboMoga',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Sake Hideaway',
      area: 'River Valley',
      landmark: 'UE Square River Wing',
      address: '207 River Valley Road, #01-58 UE Square, Singapore 238275',
      lat: 1.29310,
      lng: 103.84180,
      style: 'Hidden Japanese Sake Bar',
      cats: ['toprated', 'sake', 'speakeasy'],
      photo: 'mobomoga',
      googleRating: 4.8,
      reviewCount: 683,
      price: '$$$',
      avgDrink: 'S$22',
      hours: 'Mon–Sat 5pm–11:30pm · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 11:30pm',
      signature: 'Small-batch artisanal sake behind a tiny Alice-in-Wonderland door',
      summary: 'Duck through a whimsical half-height door at UE Square into this charismatic Japanese sake counter serving rare artisanal nihonshu, inventive sake pairings, and stellar izakaya bites.',
      reservation: {
        url: 'https://inline.app/booking/mobomoga/uesquare',
        platform: 'Inline',
        phone: '+65 6219 3430',
        note: 'Online reservations via Inline'
      },
      alcohol: {
        specialties: {
          sake: 'Rare artisanal small-batch junmai, daiginjo sake & seasonal Japanese shochu'
        },
        serves: {
          whisky: 'Crisp Japanese whisky highballs',
          beer: 'Cold Japanese draft beers',
          gin: 'Japanese botanical gin pours'
        }
      }
    },
    {
      id: 'ume-san-100',
      name: 'Ume San 100',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 100+ Umeshu',
      area: 'Bugis & Purvis St',
      landmark: 'Fortune Centre L2',
      address: '190 Middle Road, #02-07 Fortune Centre, Singapore 188979',
      lat: 1.30035,
      lng: 103.85229,
      style: 'Hidden Umeshu & Highball Bar',
      cats: ['toprated', 'sake', 'speakeasy'],
      photo: 'ume-san-100',
      googleRating: 4.7,
      reviewCount: 1399,
      price: '$$',
      avgDrink: 'S$18',
      hours: 'Sun–Thu 5pm–10pm · Fri–Sat 5pm–11pm',
      shortHours: 'Open 5pm – 11pm',
      signature: '100+ Japanese umeshu plum wines behind fake vending machines',
      summary: 'Push through a glowing wall of retro Japanese vending machines at Fortune Centre to uncover Singapore\'s largest collection of 100+ artisanal umeshu (plum wines), yuzu highballs, and playful izakaya plates.',
      reservation: {
        url: 'https://inline.app/booking/-NkFHwdek3ed1NEGuscy:inline-live-3/-NkFHwq_ku0lznwAbtPC?language=en',
        platform: 'Inline',
        phone: '+65 8897 4575',
        note: 'Online reservations via Inline'
      },
      alcohol: {
        specialties: {
          sake: 'Singapore\'s largest collection of 100+ artisanal Japanese umeshu, plum wines & craft sake'
        },
        serves: {
          whisky: 'Suntory Kakubin & Japanese whisky highballs',
          gin: 'Umeshu-infused Japanese gin signatures',
          beer: 'Japanese draft beers & chu-hi highballs',
          mocktails: 'Playful Japanese soda & yuzu zero-proof coolers'
        }
      }
    },
    {
      id: 'sakemaru',
      name: 'SAKEMARU Artisan Sake Hideout',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Artisan Sake',
      area: 'Boat Quay',
      landmark: 'South Bridge Road',
      address: '55 South Bridge Road, Singapore 058686',
      lat: 1.28714,
      lng: 103.84839,
      style: 'Artisanal Sake Counter',
      cats: ['toprated', 'sake'],
      photo: 'sakemaru',
      googleRating: 4.7,
      reviewCount: 215,
      price: '$$$',
      avgDrink: 'S$20',
      hours: 'Mon–Sat 11:30am–2:30pm, 6pm–11pm · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 11pm',
      signature: 'Exclusive seasonal micro-brewery sake flights direct from Japan',
      summary: 'Warm timber sake hideout on South Bridge Road dedicated to ultra-fresh, unpasteurised micro-brewery sakes air-flown directly from independent Japanese kura.',
      reservation: {
        url: 'https://tableagent.com/singapore/sakemaru-artisan-sake-hideout/',
        platform: 'TableAgent',
        phone: '+65 6513 2789',
        whatsapp: '6593700811',
        website: 'https://sg.sakemaru.me/pages/hideout',
        note: 'Online reservations via TableAgent'
      },
      alcohol: {
        specialties: {
          sake: 'Direct-from-Japan micro-brewery junmai daiginjo, nama-sake & guided tasting flights'
        },
        serves: {
          whisky: 'Select Japanese whisky highballs',
          beer: 'Japanese craft beer bottles'
        }
      }
    },

    // --- CRAFT COCKTAIL, SPEAKEASY, GIN, RUM, CRAFT BEER & ROOFTOP BARS (26) ---
    {
      id: 'coda',
      name: 'CODA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Speakeasy',
      area: 'River Valley',
      landmark: 'InterContinental Robertson Quay',
      address: '1 Nanson Road, #02-07A InterContinental Robertson Quay, Singapore 238909',
      lat: 1.29053,
      lng: 103.83966,
      style: '15-Seat Asian-Spirit Speakeasy',
      cats: ['toprated', 'speakeasy', 'hotel'],
      photo: 'coda',
      googleRating: 5.0,
      reviewCount: 80,
      price: '$$$',
      avgDrink: 'S$27',
      hours: 'Tue–Thu 6pm–1am · Fri–Sat 6pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 2am',
      signature: 'Intimate 15-seat Asian-spirit forward modern classics',
      summary: 'A serene, unmarked 15-seat wooden sanctuary tucked on Level 2 of InterContinental Robertson Quay, earning a spotless 5.0★ rating for its refined Asian-spirit-forward cocktails.',
      reservation: {
        url: 'https://inline.app/booking/CODA/rsv',
        platform: 'Inline',
        phone: '+65 8690 0910',
        website: 'https://www.barcoda.asia/',
        note: 'Online reservations via Inline'
      },
      alcohol: {
        specialties: {
          whisky: 'Asian craft whiskies & spirit-forward stirred classics',
          gin: 'Precision Asian-botanical gin martinis & bespoke serves'
        },
        serves: {
          sake: 'Artisanal sake, shochu & regional rice distillates',
          rum: 'Small-batch Asian & aged rums',
          cognac: 'Refined nightcap brandies & sherry accents',
          mocktails: 'Bespoke zero-proof Asian botanical pours'
        }
      }
    },
    {
      id: 'oriental-elixir',
      name: 'Oriental Elixir',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Experimental Gin',
      area: 'River Valley',
      landmark: 'Inside Spiffy Dapper',
      address: '294 River Valley Road (inside The Spiffy Dapper), Singapore 238335',
      lat: 1.29535,
      lng: 103.84165,
      style: 'Experimental Gin Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'oriental-elixir',
      googleRating: 4.9,
      reviewCount: 353,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Sun 7pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · 7pm – 1am',
      signature: 'Daily-changing bespoke Tanglin Gin & Asian culinary infusions',
      summary: 'Secret apothecary-like gin laboratory hidden upstairs inside The Spiffy Dapper, lined with jars of experimental Asian infusions where bartenders craft bespoke drinks to your palate.',
      reservation: {
        url: 'https://reserve.oddle.me/orientalelixir',
        platform: 'Oddle',
        phone: '+65 8949 1466',
        website: 'https://orientalelixir.com/',
        note: 'Online reservations via Oddle'
      },
      alcohol: {
        specialties: {
          gin: 'House-infused Tanglin Gin laboratory with rotating daily experimental creations'
        },
        serves: {
          amaro: 'Dry vermouths & savoury Asian botanical martinis',
          whisky: 'Select bespoke spirit-forward nightcaps',
          rum: 'Spiced regional infusions',
          mocktails: 'Custom experimental zero-proof botanical concoctions'
        }
      }
    },
    {
      id: 'bar-middle',
      name: 'Bar Middle',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Ginza Classics',
      area: 'Boat Quay',
      landmark: 'Hongkong Street',
      address: '31 Hongkong Street, #01-01, Singapore 059670',
      lat: 1.28756,
      lng: 103.84736,
      style: 'Japanese-Inspired Classics Bar',
      cats: ['toprated', 'ginza', 'sake'],
      photo: 'bar-middle',
      googleRating: 4.9,
      reviewCount: 72,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Thu & Sun 6pm–1am · Fri–Sat 5pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 1am',
      signature: 'Yuzu Cucumber Smash, Bitter Ume & Ginza-precision classics',
      summary: 'Effortlessly cool 2026 Hongkong Street opening by veteran bartender Gavin Teverasan, marrying warm Japanese towel hospitality and Ginza precision with bright, playful flavours.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/bar-middle',
        platform: 'Chope',
        phone: '+65 8814 3572',
        note: 'Online reservations via Chope'
      },
      alcohol: {
        specialties: {
          gin: 'Razor-sharp Japanese-style gin smashes, shiso martinis & classics',
          sake: 'Umeshu-kissed Bitter Ume, shochu & Taiwanese/Japanese spirit riffs'
        },
        serves: {
          whisky: 'Crisp highballs & stirred Scotch/bourbon classics',
          amaro: 'Bitter-sweet aperitifs & Negroni variations',
          tequila: 'Bright citrus agave twists',
          mocktails: 'Balanced zero-proof yuzu & shiso creations'
        }
      }
    },
    {
      id: 'plume',
      name: 'PLUME',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Hotel Bar',
      area: 'Marina Bay',
      landmark: 'Pan Pacific Singapore',
      address: '7 Raffles Boulevard, Level 1 Pan Pacific Singapore, Singapore 039595',
      lat: 1.29225,
      lng: 103.85871,
      style: 'Art Deco Destination Hotel Bar',
      cats: ['toprated', 'hotel'],
      photo: 'plume',
      googleRating: 4.8,
      reviewCount: 148,
      price: '$$$$',
      avgDrink: 'S$27',
      hours: 'Daily 5pm–1am',
      shortHours: 'Open 5pm – 1am',
      signature: 'Singapore bird-inspired theatrical cocktails',
      summary: 'Glamorous destination cocktail bar inside Pan Pacific Singapore celebrating Singapore\'s native birdlife through vivid, botanical cocktails and warm Art Deco styling.',
      reservation: {
        url: 'https://www.tablecheck.com/en/pan-pacific-singapore-plume/reserve/landing',
        platform: 'TableCheck',
        phone: '+65 9459 7165',
        email: 'plume.ppsin@panpacific.com',
        note: 'Online reservations via TableCheck (Pan Pacific Singapore)'
      },
      alcohol: {
        specialties: {
          gin: 'Botanical bird-inspired gin signatures & theatrical hotel serves',
          champagne: 'Luxury hotel champagne pours & sparkling aperitifs'
        },
        serves: {
          whisky: 'Curated single malt Scotch & Japanese whisky shelf',
          rum: 'Tropical heritage rum signatures',
          wine: 'Pan Pacific fine wine selection',
          mocktails: 'Colourful zero-proof botanical bird signatures'
        }
      }
    },
    {
      id: 'the-backdrop',
      name: 'The Backdrop',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Speakeasy',
      area: 'Orchard',
      landmark: 'voco Orchard Singapore',
      address: '581 Orchard Road, #01-15/16 voco Orchard Singapore, Singapore 238883',
      lat: 1.30584,
      lng: 103.82932,
      style: 'Passcode Velvet Speakeasy',
      cats: ['toprated', 'speakeasy', 'hotel'],
      photo: 'the-backdrop',
      googleRating: 4.8,
      reviewCount: 220,
      price: '$$$$',
      avgDrink: 'S$28',
      hours: 'Wed–Thu & Sun 6pm–2am · Fri–Sat 7pm–3am · Mon–Tue Closed',
      shortHours: 'Wed–Sun · until 3am',
      signature: 'Sub-zero percolated cocktails & late-night Orchard glamour',
      summary: 'Hidden behind a passcode-protected doorway inside voco Orchard, Dario Knox\'s velvet-draped 37-seat cabaret speakeasy wows guests with fire-and-ice percolated cocktails until 3am.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-backdrop',
        platform: 'Chope',
        phone: '+65 9645 4780',
        website: 'https://www.thebackdrop.sg/',
        note: 'Online reservations via Chope only; walk-ins also welcome'
      },
      alcohol: {
        specialties: {
          whisky: 'Open-flame percolated whisky signatures & rare late-night drams',
          rum: 'Theatrical spiced & aged rum creations'
        },
        serves: {
          gin: 'Sub-zero clarified gin classics',
          champagne: 'Late-night prestige champagne & bubbles',
          tequila: 'Smoky mezcal & agave signatures',
          cognac: 'Velvety brandy nightcaps'
        }
      }
    },
    {
      id: 'singapore-martini-club',
      name: 'The Singapore Martini Club',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Martini Club',
      area: 'Orchard',
      landmark: 'Orchard Rendezvous Hotel',
      address: '1 Tanglin Road, #01-01 Orchard Rendezvous Hotel, Singapore 247905',
      lat: 1.30667,
      lng: 103.82820,
      style: 'Dedicated Martini Lounge',
      cats: ['toprated', 'hotel'],
      photo: 'singapore-martini-club',
      googleRating: 4.8,
      reviewCount: 67,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Sat 6pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 2am',
      signature: 'Bespoke freezing-cold martinis & late-night Tanglin lounge',
      summary: 'Sleek 2026 Tanglin cocktail club devoted to the art of the sub-zero Martini — from bone-dry gin and dirty olive pours to espresso and Vesper variations served in frosted stemware.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-singapore-martini-club',
        platform: 'Chope',
        phone: '+65 9550 8080',
        email: 'events@thesingaporemartiniclub.sg',
        website: 'https://www.thesingaporemartiniclub.sg/',
        note: 'Online reservations via Chope; walk-ins welcome'
      },
      alcohol: {
        specialties: {
          gin: 'Dedicated menu of sub-zero dry, dirty, Gibson & botanical gin Martinis',
          vodka: 'Ultra-chilled vodka Martinis, Vesper & silky Espresso Martinis'
        },
        serves: {
          champagne: 'Chilled champagne flutes & caviar-friendly bubbles',
          amaro: 'Dry vermouth flights & crisp Negronis',
          whisky: 'Late-night stirred Manhattan & Scotch pours',
          mocktails: 'Zero-proof botanical spirit-free martinis'
        }
      }
    },
    {
      id: 'the-store-sg',
      name: 'The Store SG',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Craft & Bites',
      area: 'Tanjong Pagar',
      landmark: 'Neil Road',
      address: '11 Neil Road, Singapore 088809',
      lat: 1.27995,
      lng: 103.84322,
      style: 'Neighbourhood Craft Cocktail Bar',
      cats: ['toprated', 'heritage'],
      photo: 'the-store-sg',
      googleRating: 4.8,
      reviewCount: 345,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Tue–Sat 4pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 4pm – 12am',
      signature: 'Experimental pantry cocktails & elevated bar food',
      summary: 'Warm brick-lined shophouse bar on Neil Road beloved for inventive house-tinctured cocktails, legendary bar burgers, and genuine neighbourhood hospitality from 4pm.',
      reservation: {
        url: 'https://www.chope.co/singapore-restaurants/restaurant/the-store-sg',
        platform: 'Chope',
        phone: '+65 8731 1883',
        whatsapp: '6587311883',
        email: 'hello@thestoresg.com',
        website: 'https://www.thestoresg.com/',
        note: 'Online reservations via Chope or WhatsApp'
      },
      alcohol: {
        specialties: {
          gin: 'Pantry-infused botanical gin & savoury craft cocktails',
          whisky: 'Fat-washed bourbon, smoky Scotch & hearty stirred classics'
        },
        serves: {
          tequila: 'Bright agave & chilli-infused signatures',
          rum: 'Spiced & tropical house pours',
          wine: 'Approachable wines by the glass',
          beer: 'Cold craft beers & lagers',
          mocktails: 'House pantry-syrup zero-proof sodas'
        }
      }
    },
    {
      id: 'hi-stranger',
      name: 'Hi Stranger',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Spirits Playground',
      area: 'Tanjong Pagar',
      landmark: 'Neil Road (opp. Maxwell MRT)',
      address: '27 Neil Road, Singapore 088817',
      lat: 1.27948,
      lng: 103.84295,
      style: 'Boutique Spirits & Cocktail Bar',
      cats: ['toprated'],
      photo: 'hi-stranger',
      googleRating: 4.8,
      reviewCount: 117,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Tue–Sat 6pm–11:30pm · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 11:30pm',
      signature: 'Curated rare independent spirits & sensory house cocktails',
      summary: 'Buzzy 2026 Neil Road opening opposite Maxwell MRT — an intimate 26-seat cocktail playground and independent spirits bottle shop glowing with warm sculptural curves.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/histranger/reservations/create/search/',
        platform: 'SevenRooms',
        website: 'https://www.histranger-sg.com/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          gin: 'Independent craft gins & bright sensory house serves',
          tequila: 'Rare small-batch agave, mezcal & craft distillates'
        },
        serves: {
          whisky: 'Curated indie single malts & boutique rye/bourbon',
          rum: 'Craft independent rum bottlings',
          amaro: 'Small-batch botanical aperitifs & vermouths',
          mocktails: 'Zero-proof botanical tastings'
        }
      }
    },
    {
      id: 'dimple',
      name: 'DIMPLE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Intimate Craft',
      area: 'Bugis & Purvis St',
      landmark: 'Hotel NuVe Heritage',
      address: '13 Purvis Street, Hotel NuVe Heritage, Singapore 188592',
      lat: 1.29651,
      lng: 103.85534,
      style: 'Intimate Craft Cocktail Bar',
      cats: ['toprated', 'hotel'],
      photo: 'dimple',
      googleRating: 4.8,
      reviewCount: 75,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Mon–Sat 6pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Approachable Asian-twist cocktails & Purvis Street charm',
      summary: 'Cosy, warmly lit gem on Purvis Street steps from Nutmeg & Clove, lauded for friendly counter banter and imaginative cocktails built around familiar Asian flavours.',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 8221 1250',
        whatsapp: '6582211250',
        email: 'contact@hotelnuveheritage.com',
        website: 'https://www.hotelnuveheritage.com/dimple/',
        note: 'Walk-ins primarily — no online booking page. Call or WhatsApp to check table availability.'
      },
      alcohol: {
        specialties: {
          gin: 'Approachable Asian-botanical gin sours & sparkling highballs',
          rum: 'Playful spiced & tropical fruit rum signatures'
        },
        serves: {
          whisky: 'Smooth whisky highballs & modern Old Fashioneds',
          vodka: 'Crisp fruit-led & coffee martinis',
          tequila: 'Zesty agave signatures',
          mocktails: 'Custom fruity & tea-based zero-proof serves'
        }
      }
    },
    {
      id: 'puffy-bois',
      name: 'Puffy Bois',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Pizza & Cocktails',
      area: 'Duxton Hill',
      landmark: 'Duxton Road',
      address: '15 Duxton Road, Singapore 089481',
      lat: 1.27962,
      lng: 103.84322,
      style: 'Cocktail Bar & Sourdough Pizza',
      cats: ['toprated'],
      photo: 'puffy-bois',
      googleRating: 4.8,
      reviewCount: 202,
      price: '$$',
      avgDrink: 'S$23',
      hours: 'Daily 6pm–12am',
      shortHours: 'Open 6pm – 12am',
      signature: 'Punchy craft cocktails, natural wines & sourdough pies',
      summary: 'No-ego Duxton Road favourite pairing leopard-spotted sourdough pizzas with seriously good, bartender-driven cocktails, cold Negronis, and breezy energy every night of the week.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@puffyboispizzas',
        instagramUrl: 'https://www.instagram.com/puffyboispizzas/',
        website: 'https://www.puffybois.com/',
        note: 'Walk-ins always welcome — reservations are handled via Instagram DM (@puffyboispizzas).'
      },
      alcohol: {
        specialties: {
          amaro: 'Crisp aperitivo spritzes, house Negronis & pizza-pairing bitters',
          tequila: 'Punchy margaritas, palomas & smoky mezcal pours'
        },
        serves: {
          gin: 'Sharp dry martinis & G&Ts',
          wine: 'Easy-drinking Italian & natural wines by glass/bottle',
          beer: 'Cold craft lagers & pale ales',
          whisky: 'Classic sours & highballs',
          champagne: 'Prosecco & sparkling wine pours'
        }
      }
    },
    {
      id: 'silly-goose',
      name: 'Silly Goose',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Hidden Bar',
      area: 'Amoy Street',
      landmark: 'Stanley Street',
      address: '9A Stanley Street, #02-01, Singapore 068728',
      lat: 1.28011,
      lng: 103.84795,
      style: 'Playful Hidden Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'silly-goose',
      googleRating: 4.8,
      reviewCount: 104,
      price: '$$',
      avgDrink: 'S$23',
      hours: 'Tue–Sat 6pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 12am',
      signature: 'Nostalgic hip-hop & cartoon-inspired cocktails behind the red door',
      summary: 'Up a staircase behind an unmarked red door with a goose decal on Stanley Street, Sago House alumni pour whimsical, deliciously balanced cocktails inspired by hip-hop and 90s cartoons.',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 8618 3424',
        whatsapp: '6586183424',
        note: 'No online booking portal — message on WhatsApp or call ahead to reserve (Tue–Sat 6pm–12am).'
      },
      alcohol: {
        specialties: {
          gin: 'Playful milk-clarified & nostalgic gin creations (Cereal Killers, Gin & Juice)',
          whisky: 'Chocolate-coffee rye riffs (Let Me Rye\'d) & bold sours'
        },
        serves: {
          tequila: 'Spicy mango-padron margaritas (Hold Ya Head)',
          rum: 'Frothy banana & tropical dessert-style cocktails',
          beer: 'Cold dive-bar & craft cans',
          mocktails: 'Playful house zero-proof shakes & sodas'
        }
      }
    },
    {
      id: 'the-otherside',
      name: 'The Otherside',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Craft Beer & Wine',
      area: 'Duxton Hill',
      landmark: 'Erskine Road L2',
      address: '7 Erskine Road, #02-00, Singapore 069320',
      lat: 1.28067,
      lng: 103.84530,
      style: 'Craft Beer & Natural Wine Bar',
      cats: ['toprated', 'wine'],
      photo: 'the-otherside',
      googleRating: 4.8,
      reviewCount: 220,
      price: '$$',
      avgDrink: 'S$17',
      hours: 'Mon–Thu 4pm–11:30pm · Fri–Sat 4pm–12am · Sun 2pm–10pm',
      shortHours: 'Open 4pm – 12am',
      signature: 'Rotating indie craft beer taps & funky natural wines',
      summary: 'Laid-back upstairs shophouse hangout opposite Maxwell Food Centre celebrating rotating independent craft beer taps, chilled natural wines, and welcoming Chinatown vibes.',
      reservation: {
        url: 'https://dineout.grab.com/sg/en/restaurants/the-otherside-rooftop-craft-bar-natural-wine-the-scarlet-singapore--4-C7MGVJ4FMFWZJN',
        platform: 'Grab Dine Out',
        phone: '+65 9736 9768',
        note: 'Online reservations via Grab Dine Out'
      },
      alcohol: {
        specialties: {
          beer: 'Rotating independent craft beer taps: juicy IPAs, crisp lagers, sours & stouts',
          wine: 'Chillable natural wines, skin-contact orange wines & pét-nats'
        },
        serves: {
          champagne: 'Lively pét-nat & sparkling wines by the bottle',
          gin: 'Easy-drinking craft G&Ts'
        }
      }
    },
    {
      id: 'earworm',
      name: 'Earworm',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Live Listening',
      area: 'Boat Quay',
      landmark: 'North Canal Road',
      address: '16 North Canal Road, #01-01, Singapore 048828',
      lat: 1.28592,
      lng: 103.84899,
      style: 'Live Music & Vinyl Listening Bar',
      cats: ['toprated', 'listening'],
      photo: 'earworm',
      googleRating: 4.8,
      reviewCount: 39,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Tue–Thu 6pm–1am · Fri–Sat 6pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 2am',
      signature: 'Black Olive Spritz, Green Mile Negroni & live bands',
      summary: 'Offtrack\'s vibrant 2026 sibling bar on North Canal Road bringing together live bands, international DJ takeovers, savoury-leaning spritzes, and killer Pan-Asian plates.',
      reservation: {
        url: 'https://book.bistrochat.com/earworm',
        platform: 'Bistrochat',
        phone: '+65 8891 8808',
        email: 'hello@earworm.sg',
        website: 'https://www.earworm.sg/',
        note: 'Online reservations via Bistrochat'
      },
      alcohol: {
        specialties: {
          amaro: 'Black Olive Spritz (Aperol, Cynar, olive brine) & Green Mile Negroni',
          tequila: 'Toreador & creative blanco agave signatures'
        },
        serves: {
          gin: 'Monkey 47 & Gin Mare herbaceous serves',
          champagne: 'Sparkling wine & spritz-base bubbles',
          whisky: 'Crisp highballs & late-night pours',
          beer: 'Cold lagers for live music nights',
          mocktails: 'Savoury & botanical zero-proof spritzers'
        }
      }
    },
    {
      id: 'bar-somma',
      name: 'Bar Somma',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Italian Craft',
      area: 'River Valley',
      landmark: 'New Bahru L4',
      address: '46 Kim Yam Road, #04-02A New Bahru, Singapore 239351',
      lat: 1.29254,
      lng: 103.83856,
      style: 'Contemporary Italian Cocktail Bar',
      cats: ['toprated', 'wine'],
      photo: 'bar-somma',
      googleRating: 4.7,
      reviewCount: 478,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Wed 6pm–11pm · Thu–Sat 6pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 12am',
      signature: 'Puglian-inspired Italian cocktails, amari & artisanal wines',
      summary: 'Design-led Italian cocktail bar under barrel-vaulted ceilings at New Bahru from chef Mirko Febbrile, pairing soulful Puglian aperitifs, amari, and small-producer Italian wines.',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/somma/somma-bar-5089982440030208',
        platform: 'SevenRooms',
        phone: '+65 9756 1590',
        email: 'enquiry@somma.world',
        website: 'https://www.somma.world/bar',
        note: 'Online reservations via SevenRooms; walk-ins welcome'
      },
      alcohol: {
        specialties: {
          amaro: 'Contemporary Italian aperitifs, rare Puglian amari & Negroni riffs',
          wine: 'Boutique Southern Italian & artisanal natural wines'
        },
        serves: {
          champagne: 'Franciacorta, Prosecco & Italian sparkling pours',
          gin: 'Mediterranean olive & herb-forward martinis',
          cognac: 'Artisanal Italian grappa & digestif pours',
          mocktails: 'Zero-proof Italian bitter aperitifs'
        }
      }
    },
    {
      id: 'highhouse',
      name: 'HighHouse',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Level 61-62',
      area: 'Marina Bay',
      landmark: 'One Raffles Place L61-62',
      address: '1 Raffles Place, Levels 61–62, Singapore 048616',
      lat: 1.28430,
      lng: 103.85106,
      style: 'Skyline Culinary Lounge & Bar',
      cats: ['toprated', 'rooftop', 'listening'],
      photo: 'highhouse',
      googleRating: 4.7,
      reviewCount: 1307,
      price: '$$$$',
      avgDrink: 'S$26',
      hours: 'Mon–Fri 11:30am–11pm · Sat 5pm–11pm · Sun Closed',
      shortHours: 'Mon–Sat · until 11pm',
      signature: 'Pacific Coast cocktails & 360° skyline views 62 floors up',
      summary: 'Soaring 10,000 sq ft culinary and music lounge spanning Levels 61–62 of One Raffles Place with sweeping Marina Bay panoramas, curated DJ sets, and vibrant Pacific Coast cocktails.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/highhouse/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+65 9677 8074',
        email: 'hello@highhouse.sg',
        website: 'https://highhouse.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          champagne: '360° skyline champagne service, grower bubbles & celebratory magnums',
          tequila: 'Pacific-Coast inspired agave, yuzu & mezcal sunset serves'
        },
        serves: {
          gin: 'Elevated coastal botanical gin cocktails',
          wine: 'Extensive Pacific Rim & European cellar list',
          whisky: 'Japanese whisky & single malt pours',
          vodka: 'Skyline Espresso Martinis & crisp vodka serves',
          mocktails: 'Tropical zero-proof skyline refreshers'
        }
      }
    },
    {
      id: 'tess-bar',
      name: 'Tess Bar & Kitchen',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Craft Classics',
      area: 'Bugis & Purvis St',
      landmark: 'Seah Street',
      address: '36 Seah Street, Singapore 188392',
      lat: 1.29601,
      lng: 103.85503,
      style: 'Bespoke Cocktail & Dining Bar',
      cats: ['toprated', 'heritage'],
      photo: 'tess-bar',
      googleRating: 4.7,
      reviewCount: 1321,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Mon–Thu 4pm–1am · Fri 4pm–3am · Sat 12pm–3am · Sun 12pm–1am',
      shortHours: 'Open until 3am (Fri–Sat)',
      signature: 'Bespoke craft cocktails, glowing bottle wall & late-night buzz',
      summary: 'Long-standing Seah Street institution (1,300+ glowing reviews) anchored by a soaring backlit spirits library, award-winning bartenders, and lively hospitality until 3am on weekends.',
      reservation: {
        url: 'https://book.bistrochat.com/tessbar-and-kitchen',
        platform: 'Bistrochat',
        phone: '+65 6337 7355',
        whatsapp: '6598267355',
        email: 'ops@tessbar.com',
        website: 'http://www.tessbar.com/',
        note: 'Online reservations via Bistrochat'
      },
      alcohol: {
        specialties: {
          gin: 'Bespoke botanical gin signatures & crisp modern martinis',
          whisky: 'Expansive backlit wall of Scotch, bourbon & smoky house classics'
        },
        serves: {
          rum: 'Tropical & aged rum craft pours',
          vodka: 'Late-night Espresso Martinis & house vodka infusions',
          tequila: 'Zesty margaritas & smoky mezcal twists',
          champagne: 'Sparkling & champagne celebrations',
          wine: 'Dining-friendly international wines',
          beer: 'Cold draft beers & craft bottles'
        }
      }
    },
    {
      id: 'mama-diam',
      name: 'Mama Diam',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Mama Shop Bar',
      area: 'Bugis & Purvis St',
      landmark: 'Prinsep Street',
      address: '38 Prinsep Street, #01-01, Singapore 188665',
      lat: 1.30225,
      lng: 103.85178,
      style: 'Heritage Mama-Shop Speakeasy',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'mama-diam',
      googleRating: 4.7,
      reviewCount: 2601,
      price: '$$',
      avgDrink: 'S$22',
      hours: 'Sun–Thu 4pm–10:30pm · Fri–Sat 4pm–12am',
      shortHours: 'Open 4pm – 12am',
      signature: 'Kopi, Teh Tarik & nostalgic Singapore-inspired cocktails',
      summary: 'Step past a nostalgic old-school Singaporean mama shop storefront on Prinsep Street into a buzzing speakeasy famed for local kopi- and kueh-inspired cocktails (2,600+ reviews).',
      reservation: {
        url: 'https://inline.app/booking/-OzP5RRZsyWFy5q7IJxQ:inline-live-4/-OzP5SP8gofwy4I6HJYr',
        platform: 'Inline',
        phone: '+65 8533 0792',
        email: 'info@mamadiamsg.com',
        website: 'https://www.mamadiamsg.com/',
        note: 'Online reservations via Inline; walk-in tables also available'
      },
      alcohol: {
        specialties: {
          rum: 'Chai Tarik Brew & nostalgic local-spiced rum creations',
          gin: 'Pandan, chrysanthemum & local heritage gin cocktails'
        },
        serves: {
          vodka: 'Local Kopi-O Espresso Martinis & playful shooters',
          whisky: 'Spiced & nostalgic whisky highballs',
          beer: 'Cold local & craft lagers',
          mocktails: 'Nostalgic Bandung & local zero-proof drinks'
        }
      }
    },
    {
      id: 'brooklyn-bar',
      name: 'Brooklyn Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Hip-Hop Lounge',
      area: 'Duxton Hill',
      landmark: 'Ann Siang Road',
      address: '14 Ann Siang Road, #01-01, Singapore 069694',
      lat: 1.28122,
      lng: 103.84552,
      style: 'NYC Hip-Hop Cocktail Bar',
      cats: ['toprated', 'listening'],
      photo: 'brooklyn-bar',
      googleRating: 4.7,
      reviewCount: 209,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Tue–Sat 5pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 5pm – 12am',
      signature: 'Golden-era hip-hop soundtrack & bold NYC-style cocktails',
      summary: 'High-vibe Ann Siang Road hideout channelling 90s Brooklyn with golden-era hip-hop beats, illuminated arched bottle shelves, and punchy New York-inspired craft cocktails.',
      reservation: {
        url: 'https://www.eventful-sg.com/tables-brooklyn-bar',
        platform: 'Eventful Tables',
        phone: '+65 8495 9691',
        website: 'https://thebrooklynbars.com/',
        note: 'Online reservations via Eventful Tables'
      },
      alcohol: {
        specialties: {
          whisky: 'Bold Brooklyn-style bourbon, rye Manhattans & Old Fashioneds',
          tequila: 'Lively spicy margaritas & mezcal hip-hop signatures'
        },
        serves: {
          gin: 'Crisp NYC sours & gin classics',
          vodka: 'Punchy Espresso Martinis & late-night vodka serves',
          rum: 'Caribbean-Brooklyn spiced rum cocktails',
          beer: 'Cold craft beers & lagers'
        }
      }
    },
    {
      id: 'bitters-and-love',
      name: 'Bitters & Love',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · OG Bespoke',
      area: 'Amoy Street',
      landmark: 'Telok Ayer Street',
      address: '118 Telok Ayer Street, Singapore 068587',
      lat: 1.28195,
      lng: 103.84823,
      style: 'Bespoke Craft Cocktail Bar',
      cats: ['toprated', 'heritage'],
      photo: 'bitters-and-love',
      googleRating: 4.6,
      reviewCount: 593,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Wed–Sat 6pm–12am · Sun–Tue Closed',
      shortHours: 'Wed–Sat · 6pm – 12am',
      signature: 'Kaya Toast cocktail & bespoke bartender-led serves',
      summary: 'One of Singapore\'s beloved craft cocktail originals on Telok Ayer Street, famous for its iconic Kaya Toast cocktail, zero pretension, and custom-made drinks tailored to your mood.',
      reservation: {
        url: 'https://tableagent.com/singapore/bitters-love/',
        platform: 'TableAgent',
        phone: '+65 6438 1836',
        note: 'Online reservations via TableAgent'
      },
      alcohol: {
        specialties: {
          rum: 'Iconic Kaya Toast (Mount Gay rum, pandan kaya, Earl Grey) & bespoke tropical pours',
          whisky: 'Hearty bespoke bourbon, rye & Scotch creations'
        },
        serves: {
          gin: 'Bespoke botanical gin sours & martinis',
          tequila: 'Playful fruit & chilli agave pours',
          amaro: 'Custom bitter & herbal stirred classics',
          mocktails: 'Tailor-made zero-proof bespoke drinks'
        }
      }
    },
    {
      id: 'the-bar-at-15-stamford',
      name: 'The Bar at 15 Stamford',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Rum & Hotel',
      area: 'Bugis & Purvis St',
      landmark: 'The Capitol Kempinski',
      address: '15 Stamford Road, The Capitol Kempinski Hotel, Singapore 178906',
      lat: 1.29352,
      lng: 103.85182,
      style: 'Heritage Rum & Hotel Bar',
      cats: ['toprated', 'hotel', 'whisky', 'heritage'],
      photo: 'the-bar-at-15-stamford',
      googleRating: 4.6,
      reviewCount: 146,
      price: '$$$$',
      avgDrink: 'S$26',
      hours: 'Daily 4pm–12am',
      shortHours: 'Open 4pm – 12am',
      signature: '160+ curated rums, Plantation 1840 & Kempinski heritage glamour',
      summary: 'Stately colonial-meets-modern hotel bar inside The Capitol Kempinski housing one of Singapore\'s finest collections of 160+ rums alongside historic Singapore Sling riffs and bespoke flights.',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/thebarat15stamford',
        platform: 'SevenRooms',
        email: 'reservation.15stamford@kempinski.com',
        website: 'https://www.kempinski.com/en/the-capitol-singapore/restaurants-bars/the-bar-at-15-stamford',
        note: 'Online reservations via SevenRooms (The Capitol Kempinski)'
      },
      alcohol: {
        specialties: {
          rum: '160+ rare Caribbean, Latin & single-estate rums with guided rum flights',
          whisky: 'Fine hotel single malt Scotch & bourbon classics'
        },
        serves: {
          champagne: 'Kempinski luxury champagne by the glass & bottle',
          gin: 'Heritage Singapore Sling riffs & grand hotel martinis',
          cognac: 'Aged cognacs & vintage brandies',
          wine: 'Sommelier-selected grand hotel wines',
          mocktails: 'Tropical zero-proof heritage creations'
        }
      }
    },
    {
      id: 'punch-room',
      name: 'Punch Room Singapore',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · EDITION Punch',
      area: 'Orchard',
      landmark: 'The Singapore EDITION',
      address: '38 Cuscaden Road, LG, The Singapore EDITION, Singapore 249731',
      lat: 1.30529,
      lng: 103.82725,
      style: 'Velvet Punch Speakeasy',
      cats: ['toprated', 'hotel', 'speakeasy'],
      photo: 'punch-room',
      googleRating: 4.6,
      reviewCount: 71,
      price: '$$$$',
      avgDrink: 'S$27',
      hours: 'Thu–Sat 8pm–2am · Sun–Wed Closed',
      shortHours: 'Thu–Sat · 8pm – 2am',
      signature: 'Southeast Asian spice-route punch bowls in Yves Klein blue velvet',
      summary: 'Sultry Yves Klein blue velvet sanctuary at The Singapore EDITION — the first Punch Room in Asia — serving theatrical clarified punches for one or to share from silver bowls.',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/punchroomsingapore',
        platform: 'SevenRooms',
        website: 'https://www.editionhotels.com/punch-room/',
        note: 'Online reservations via SevenRooms (The Singapore EDITION)'
      },
      alcohol: {
        specialties: {
          rum: 'Clarified & spiced Southeast Asian heritage punches served by glass or silver bowl',
          champagne: 'Luxury EDITION champagne punches & late-night prestige pours'
        },
        serves: {
          gin: 'Botanical clarified punches & crisp hotel martinis',
          cognac: 'Classic 19th-century brandy & tea-infused punches',
          whisky: 'Rare Scotch & Japanese whisky pours',
          mocktails: 'Artisanal clarified zero-proof punches'
        }
      }
    },
    {
      id: 'baia',
      name: 'Baia',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Esplanade Rooftop',
      area: 'Marina Bay',
      landmark: 'Esplanade Mall L4',
      address: '8 Raffles Avenue, Level 4 Esplanade Mall, Singapore 039802',
      lat: 1.28969,
      lng: 103.85561,
      style: 'Italian Rooftop Cocktail Lounge',
      cats: ['toprated', 'rooftop', 'wine'],
      photo: 'baia',
      googleRating: 4.6,
      reviewCount: 681,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Sun–Thu 11:30am–11pm · Fri–Sat 11:30am–1am',
      shortHours: 'Open until 1am (Fri–Sat)',
      signature: 'Roman-inspired cocktails, Italian bubbles & Marina Bay sunset views',
      summary: 'Dramatic velvet-and-terracotta Italian rooftop lounge atop Esplanade Mall with front-row Marina Bay views, artisanal Roman cocktails by Proof & Co., and celebratory bubbles.',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/baia',
        platform: 'SevenRooms',
        phone: '+65 9070 1978',
        email: 'book@baia.sg',
        website: 'https://www.baia.sg/',
        note: 'Online reservations via SevenRooms'
      },
      alcohol: {
        specialties: {
          amaro: 'Roman-inspired aperitivo spritzes, bitter cocktails & velvet Negronis',
          champagne: 'Franciacorta, Prosecco & champagne bottles facing Marina Bay'
        },
        serves: {
          wine: 'Italian coastal & Piedmont wines by the glass',
          gin: 'Mediterranean citrus & botanical martinis',
          whisky: 'Smooth Italian-twist Old Fashioneds',
          mocktails: 'Sunset zero-proof Italian spritzes'
        }
      }
    },
    {
      id: 'taylor-adam',
      name: 'Taylor Adam',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Tailor Speakeasy',
      area: 'Marina Bay',
      landmark: 'One Raffles Place #01-03',
      address: '1 Raffles Place, #01-03, Singapore 048616',
      lat: 1.28452,
      lng: 103.85130,
      style: 'Hidden Tailor-Shop Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'taylor-adam',
      googleRating: 4.6,
      reviewCount: 467,
      price: '$$$',
      avgDrink: 'S$25',
      hours: 'Mon–Tue 12–2pm, 5–11pm · Wed–Thu 12–2pm, 3pm–12am · Fri 12–2pm, 3pm–1am · Sat 6–11pm · Sun Closed',
      shortHours: 'Mon–Sat · until 1am (Fri)',
      signature: 'Bespoke fitting-room cocktails behind a working Raffles Place tailor',
      summary: 'Walk past bespoke suiting bolts inside a real Raffles Place tailor shop and through a hidden fitting room into a dimly lit, globe-trotting speakeasy beloved by CBD cocktail fans.',
      reservation: {
        url: 'https://www.opentable.sg/r/taylor-adam-reservations-singapore?restref=290276&lang=en-US',
        platform: 'OpenTable',
        phone: '+65 8878 3395',
        whatsapp: '6588783395',
        email: 'info@tayloradamsg.com',
        website: 'https://tayloradamsg.com/',
        note: 'Online reservations via OpenTable'
      },
      alcohol: {
        specialties: {
          whisky: 'Tailored globe-trotting Scotch, bourbon & smoked whisky classics',
          gin: 'Bespoke savoury & botanical gin signatures'
        },
        serves: {
          rum: 'Spiced & colonial trade-route rum serves',
          tequila: 'Bold agave & tropical signatures',
          champagne: 'After-work champagne & sparkling flutes',
          wine: 'Curated wines by the glass',
          mocktails: 'Tailored zero-proof house creations'
        }
      }
    },
    {
      id: 'bar-stories',
      name: 'Bar Stories',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · No-Menu OG',
      area: 'Bugis & Purvis St',
      landmark: 'Haji Lane L2',
      address: '55-57A Haji Lane, Level 2, Singapore 189248',
      lat: 1.30120,
      lng: 103.85868,
      style: 'No-Menu Bespoke Cocktail Bar',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'bar-stories',
      googleRating: 4.6,
      reviewCount: 818,
      price: '$$$',
      avgDrink: 'S$26',
      hours: 'Tue–Sun 5:30pm–10:30pm · Mon Closed',
      shortHours: 'Tue–Sun · 5:30pm – 10:30pm',
      signature: '100% bespoke no-menu artisanal cocktails crafted to your mood',
      summary: 'Singapore\'s original bespoke no-menu cocktail bar thriving above Haji Lane for over 15 years — tell the bartender your favourite flavours and spirits and watch a one-off drink take shape.',
      reservation: {
        url: 'https://inline.app/booking/-MtmH3_-zR8TQ_GkG3Gq:inline-live-2/-MtmH44AZob8I4zSpdyw?language=en',
        platform: 'Inline',
        phone: '+65 6298 0838',
        website: 'https://www.barstories.sg/',
        note: 'Online reservations via Inline'
      },
      alcohol: {
        specialties: {
          gin: 'Fresh herb, fruit & floral bespoke gin creations tailored to your palate',
          whisky: 'Custom-crafted smoky, spiced or fruity whisky serves'
        },
        serves: {
          rum: 'Bespoke tropical & spiced rum cocktails',
          tequila: 'Custom bright or smoky agave creations',
          vodka: 'Fresh-pressed fruit & botanical vodka serves',
          mocktails: 'Bespoke fresh-fruit & herb zero-proof creations'
        }
      }
    },
    {
      id: 'goodbye-alibi',
      name: 'Goodbye, Alibi',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Vinyl & Craft',
      area: 'Duxton Hill',
      landmark: 'Duxton Road',
      address: '53A Duxton Road, Singapore 089517',
      lat: 1.27815,
      lng: 103.84292,
      style: 'Modern Craft Cocktail Lounge',
      cats: ['toprated', 'speakeasy'],
      photo: 'goodbye-alibi',
      googleRating: 4.6,
      reviewCount: 146,
      price: '$$$',
      avgDrink: 'S$24',
      hours: 'Tue–Thu 4pm–11pm · Fri–Sat 4pm–12am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 4pm – 12am',
      signature: 'Sleek upstairs monochrome counter & clarified house cocktails',
      summary: 'Minimalist monochrome sanctuary tucked on the second floor of Duxton Road, serving sleek clarified cocktails, sharp classics, and relaxed early-evening aperitifs from 4pm.',
      reservation: {
        url: 'https://www.opentable.sg/r/goodbye-alibi-reservations-singapore?restref=312293&lang=en-US',
        platform: 'OpenTable',
        phone: '+65 8922 1818',
        whatsapp: '6589221818',
        email: 'goodbyealibi.sg@gmail.com',
        website: 'https://goodbye-alibi.com/',
        note: 'Online reservations via OpenTable'
      },
      alcohol: {
        specialties: {
          gin: 'Ultra-clean clarified gin signatures & architectural martinis',
          amaro: 'Early-evening aperitivo spritzes & bitter modern classics'
        },
        serves: {
          whisky: 'Crisp highballs & stirred whisky nightcaps',
          tequila: 'Bright clarified agave cocktails',
          wine: 'Clean natural & crisp white wines',
          mocktails: 'Clarified zero-proof house creations'
        }
      }
    },
    {
      id: 'foxtail',
      name: 'Foxtail',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Keong Saik Terrace',
      area: 'Duxton Hill',
      landmark: 'Keong Saik Road L2',
      address: '1 Keong Saik Road, #02-01 The Working Capitol, Singapore 089109',
      lat: 1.27887,
      lng: 103.84144,
      style: 'Sheltered Terrace Cocktail Bar',
      cats: ['toprated', 'rooftop'],
      photo: 'foxtail',
      googleRating: 4.6,
      reviewCount: 189,
      price: '$$',
      avgDrink: 'S$18',
      hours: 'Mon 4pm–11:30pm · Wed–Sun 4pm–12am · Tue Closed',
      shortHours: 'Open 4pm – 12am',
      signature: 'S$18 nett breezy terrace cocktails overlooking Keong Saik',
      summary: 'Unpretentious sheltered rooftop terrace perched above Keong Saik Road serving breezy S$18 nett cocktails, prosecco spritzes, and glowing shophouse street views.',
      reservation: {
        url: null,
        platform: null,
        phone: '+65 8951 7178',
        whatsapp: '6589517178',
        note: 'No online booking portal — call or WhatsApp ahead to reserve a terrace table; early walk-ins welcome.'
      },
      alcohol: {
        specialties: {
          champagne: 'Breezy terrace Prosecco cocktails (Doses & Mimosas) & sparkling pours',
          tequila: 'Smoky mezcal & approachable terrace margaritas at S$18 nett'
        },
        serves: {
          gin: 'Easy-drinking botanical G&Ts & sours',
          rum: 'Tropical sunset terrace punches',
          wine: 'Wallet-friendly wines by the glass',
          beer: 'Cold craft cans & bottled beers'
        }
      }
    },

    // ==================== THE50.COM SHANGHAI COLLECTION (10 ACTIVE BARS) ====================
    {
      id: 'sh-pony-up',
      country: 'sh',
      name: 'Pony Up',
      source: 'the50',
      worldRank: null,
      asiaRank: 19,
      ribbon: 'Best in SH · #19',
      area: 'Former French Concession',
      landmark: 'Jinxian Road',
      address: '230 Jinxian Road, Huangpu, Shanghai (进贤路230号)',
      lat: 31.22295,
      lng: 121.45478,
      style: 'High-Energy Modern Craft Cocktail Bar',
      cats: ['top50', 'world', 'speakeasy'],
      photo: 'sh-pony-up',
      googleRating: 4.8,
      reviewCount: 46,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Sun–Thu 1pm–1am · Fri–Sat 1pm–2am',
      shortHours: 'Daily · 1pm – 2am',
      signature: 'Clarified savory-sweet signatures, slushy twists & high-precision classics',
      summary: 'Crowned Best Bar in Mainland China at #19 on Asia\'s 50 Best Bars 2026, Dre Yang\'s Jinxian Road flagship transitions effortlessly from daytime espresso-tonic lounge into Shanghai\'s electric late-night cocktail clubhouse.',
      the50Url: 'https://www.the50.com/bars/asia/pony-up',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 184 6698 6722',
        website: 'https://www.ponyupshanghai.com/',
        note: 'Walk-ins only — arrive early on Friday & Saturday nights or call ahead to check counter wait time.'
      },
      alcohol: {
        specialties: {
          gin: 'Hyper-precise dry martinis, clarified botanical gin signatures & savory twists',
          whisky: 'Japanese & Scotch whisky highballs, fat-washed Old Fashioneds & nightcaps'
        },
        serves: {
          tequila: 'Bright agave & citrus signatures',
          rum: 'Tropical clarified rum serves',
          amaro: 'Playful aperitivo spritzes & bitter classics',
          champagne: 'Champagne & sparkling celebratory pours',
          mocktails: 'Day-to-night zero-proof botanical cocktails & cold-brew creations'
        }
      }
    },
    {
      id: 'sh-coa',
      country: 'sh',
      name: 'COA Shanghai',
      source: 'the50',
      worldRank: null,
      asiaRank: 95,
      ribbon: 'Asia #95 · Agave Temple',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'Fuxing Middle Road',
      address: '580 Fuxing Middle Road, Huangpu, Shanghai (复兴中路580号)',
      lat: 31.21632,
      lng: 121.46078,
      style: 'Four-Floor Oaxacan Agave & Mezcal Bar',
      cats: ['top50', 'world'],
      photo: 'sh-coa',
      googleRating: 4.8,
      reviewCount: 38,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'La Paloma de Oaxaca, Coconut Milk Punch & 200+ artisanal agave bottles',
      summary: 'Jay Khan\'s Shanghai sister to Hong Kong\'s legendary #1 Asia bar occupies a warm terracotta four-storey house across from Speak Low, dedicated to rare artisanal mezcal, tequila, raicilla, and sotol.',
      the50Url: 'https://www.the50.com/bars/asia/coa-shanghai',
      reservation: {
        url: null,
        platform: null,
        website: 'https://coa.com.hk/',
        instagram: '@coashanghai',
        instagramUrl: 'https://www.instagram.com/coashanghai/',
        note: 'Walk-ins only across all four floors — arrive before 8:30pm on weekends to skip the queue.'
      },
      alcohol: {
        specialties: {
          tequila: '200+ artisanal Oaxacan mezcal, highland tequila, raicilla, sotol & La Paloma de Oaxaca'
        },
        serves: {
          rum: 'Clarified milk punch & Mexican rum pours',
          whisky: 'Mexican corn whisky & classic stirred pours',
          amaro: 'Agave Negronis & bitter aperitivo twists',
          beer: 'Crisp Mexican lagers & micheladas',
          mocktails: 'Zero-proof roasted agave & hibiscus refreshers'
        }
      }
    },
    {
      id: 'sh-speak-low',
      country: 'sh',
      name: 'Speak Low',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Former #2 Asia',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'Behind OCHO Bar Tools',
      address: '579 Fuxing Middle Road, Huangpu, Shanghai (复兴中路579号)',
      lat: 31.21674,
      lng: 121.46125,
      style: 'Multi-Floor Hidden Speakeasy Icon',
      cats: ['top50', 'speakeasy', 'world', 'ginza'],
      photo: 'sh-speak-low',
      googleRating: 4.6,
      reviewCount: 412,
      price: '$$$',
      avgDrink: '¥118',
      hours: 'Daily 6pm–1:30am',
      shortHours: 'Daily · 6pm – 1:30am',
      signature: 'Speak Low (matcha & rum), Smoked Japanese Whisky & hidden 4th-floor salon',
      summary: 'Shingo Gokan\'s legendary speakeasy hidden behind a sliding bookshelf inside the OCHO bartending shop — four escalating floors progressing from upbeat New York cocktail bar to intimate Ginza-style whisky sanctuary.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Speak-Low',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 184 6698 6729',
        website: 'https://sg-group.jp/',
        note: 'Walk-ins only — put your name down on the 2nd floor upon arrival; call ahead for group inquiries.'
      },
      alcohol: {
        specialties: {
          rum: 'Signature Speak Low (matcha, rum & sherry) & aged Caribbean sipping rums',
          whisky: 'Japanese single malts, smoked whisky flights & precision highballs on 3F/4F'
        },
        serves: {
          gin: 'Ginza-technique frozen dry martinis',
          sake: 'Japanese shochu & sake-laced craft cocktails',
          cognac: 'Vintage Cognac, Armagnac & sherry pours',
          champagne: 'Classic Champagne cocktails & vintage bottles',
          mocktails: 'Bespoke zero-proof tea & citrus serves'
        }
      }
    },
    {
      id: 'sh-sober-company',
      country: 'sh',
      name: 'Sober Company',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Former #5 Asia',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'INS Fuxing Park',
      address: 'INS, 109 Yandang Road, Fuxing Park, Huangpu, Shanghai (雁荡路109号复兴公园INS)',
      lat: 31.21979,
      lng: 121.46570,
      style: 'Multi-Concept Cafe, Izakaya & Secret Tipsy Room',
      cats: ['top50', 'world', 'speakeasy'],
      photo: 'sh-sober-company',
      googleRating: 4.7,
      reviewCount: 56,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Four-room progression from Sober Cafe to Izakaya, Society & secret Tipsy bar',
      summary: 'SG Group\'s celebrated multi-room playground inside Fuxing Park\'s INS complex — collect tokens across Sober Cafe, Sober Kitchen, and Sober Society to unlock the hidden velvet Tipsy speakeasy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Sober-Company',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 5353 0065',
        website: 'https://sg-group.jp/',
        note: 'Call +86 21 5353 0065 or book via WeChat mini-program ("Sober Company"); walk-ins welcome at the bar.'
      },
      alcohol: {
        specialties: {
          sake: 'Japanese shochu, premium junmai sake & Japanese-Chinese culinary pairings',
          whisky: 'Precision Japanese whisky highballs & smoked stirred signatures'
        },
        serves: {
          gin: 'Botanical espresso-cafe & herbal gin cocktails',
          rum: 'Aged rum & spice-driven signatures',
          tequila: 'Playful agave & umami cocktails',
          champagne: 'Champagne & sparkling wine pours',
          mocktails: 'Specialty coffee & zero-proof craft creations'
        }
      }
    },
    {
      id: 'sh-union-trading',
      country: 'sh',
      name: 'The Union Trading Company',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Former #31 Asia',
      area: 'Former French Concession',
      landmark: 'Hengshan Road',
      address: '306 Hengshan Road, Xuhui, Shanghai (衡山路306号)',
      lat: 31.20455,
      lng: 121.44023,
      style: 'Neighborhood Craft Cocktail Institution',
      cats: ['top50', 'world'],
      photo: 'sh-union-trading',
      googleRating: 4.7,
      reviewCount: 168,
      price: '$$$',
      avgDrink: '¥105',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Paper Plane riffs, American comfort plates & warm unpretentious hospitality',
      summary: 'Yao Lu and Austin Hu\'s beloved Shanghai institution on Hengshan Road blends a vibrant neighbourhood dive energy with world-class cocktail craft, towering backbars, and craveable late-night bites.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/The-Union-Trading-Company',
      reservation: {
        url: null,
        platform: null,
        instagram: '@uniontradingcompany',
        instagramUrl: 'https://www.instagram.com/uniontradingcompany/',
        note: 'Walk-ins only — lively bar seats and wooden booths fill up fast after 9pm.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep American bourbon, rye & Scotch library powering bold stirred classics',
          amaro: 'Extensive amari shelf for Paper Planes, Negronis & bitter-sweet house originals'
        },
        serves: {
          gin: 'Crisp martinis & seasonal botanical sours',
          rum: 'Playful tropical & spiced rum punches',
          tequila: 'Zesty margaritas & smoky mezcal signatures',
          beer: 'Cold craft beers & boiler-maker pairings',
          mocktails: 'House zero-proof shrubs & sodas'
        }
      }
    },
    {
      id: 'sh-paal',
      country: 'sh',
      name: 'Paal',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 5.0★ Nordic-Cantonese',
      area: 'Former French Concession',
      landmark: 'Nanchang Road',
      address: '94 Nanchang Road, Huangpu, Shanghai (南昌路94号)',
      lat: 31.21972,
      lng: 121.46110,
      style: 'Minimalist Culinary Cocktail Bar',
      cats: ['top50', 'sustainable'],
      photo: 'sh-paal',
      googleRating: 5.0,
      reviewCount: 22,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Daily 7:30pm–2am',
      shortHours: 'Daily · 7:30pm – 2am',
      signature: 'Nordic fermentation meets Cantonese magnolia, pandan & bael-fruit distillates',
      summary: 'A serene, stripped-back jewel on tree-lined Nanchang Road where founders Crawford Su and Aya Guan fuse Nordic lab techniques with Southern Chinese botanicals for crystalline, boundary-pushing drinks.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Paal',
      reservation: {
        url: null,
        platform: null,
        note: 'Intimate minimalist room — walk-ins welcome, or reserve via Dianping / WeChat ("PAAL Shanghai").'
      },
      alcohol: {
        specialties: {
          gin: 'Crystalline redistilled botanical gin & magnolia-pandan clarified cocktails',
          sake: 'Fermented rice-wine, huangjiu & koji-driven Asian spirit creations'
        },
        serves: {
          whisky: 'Clean minimalist whisky highballs & wood-aged infusions',
          tequila: 'Clarified herbaceous agave drinks',
          wine: 'Low-intervention & crisp white wines',
          mocktails: 'Fermented botanical & tea zero-proof flights'
        }
      }
    },
    {
      id: 'sh-suzu-bar',
      country: 'sh',
      name: 'Suzu Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 5.0★ Ginza',
      area: "Jing'an",
      landmark: 'Huashan Road',
      address: '301 Huashan Road, Jing\'an, Shanghai (华山路301号)',
      lat: 31.21995,
      lng: 121.44182,
      style: 'Ginza-Style Japanese Cocktail & Whisky Salon',
      cats: ['top50', 'ginza'],
      photo: 'sh-suzu-bar',
      googleRating: 5.0,
      reviewCount: 19,
      price: '$$$',
      avgDrink: '¥128',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Hand-carved crystal ice, fresh seasonal Japanese fruit cocktails & rare malts',
      summary: 'An immaculate, hushed slice of Tokyo\'s Ginza on Huashan Road — Suzuki-san and his white-jacketed team serve whisper-quiet hospitality, seasonal fruit creations, and museum-grade Japanese whiskies.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Suzu-Bar',
      reservation: {
        url: null,
        platform: null,
        note: 'Quiet Ginza counter best for 1–3 guests — walk-ins welcome; book via Dianping or hotel concierge for small groups.'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare Japanese single malts (Yamazaki, Hakushu, Karuizawa) & Scotch over hand-carved ice',
          gin: 'Silky Ginza dry martinis, Gimlets & seasonal Japanese citrus/melon cocktails'
        },
        serves: {
          cognac: 'Vintage Cognac, Calvados & fruit brandies',
          sake: 'Premium shochu & craft umeshu pours',
          champagne: 'Fresh Japanese fruit Bellinis & Champagne splits',
          mocktails: 'Freshly muddled seasonal Japanese fruit non-alcoholic cocktails'
        }
      }
    },
    {
      id: 'sh-healer',
      country: 'sh',
      name: 'Healer',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 5.0★ Chinese Spirits',
      area: 'Former French Concession',
      landmark: 'Tianping Road',
      address: '30 Tianping Road, Xuhui, Shanghai (天平路30号)',
      lat: 31.20503,
      lng: 121.43312,
      style: 'Chinese Herbal Apothecary & Baijiu Bar',
      cats: ['top50', 'heritage'],
      photo: 'sh-healer',
      googleRating: 5.0,
      reviewCount: 24,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: '40+ regional Chinese baijiu & aged Shaoxing huangjiu herbal cocktails',
      summary: 'A dark-wood sanctuary in Xuhui celebrating China\'s own distilling heritage — bartenders prescribe aromatic, smoky cocktails steeped with traditional botanicals, regional baijiu, and vintage huangjiu.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Healer',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 6299 6022',
        note: 'Call +86 21 6299 6022 to reserve an apothecary counter seat; small walk-in parties welcome.'
      },
      alcohol: {
        specialties: {
          sake: '40+ artisanal Chinese baijiu, vintage Shaoxing huangjiu & rice-spirit apothecary cocktails',
          gin: 'Traditional Chinese botanical & tea-infused gin signatures'
        },
        serves: {
          whisky: 'Smoky tea-infused Scotch & Chinese single malt pours',
          rum: 'Spiced herbal & aged rum infusions',
          cognac: 'Fruit brandy & herbal digestif serves',
          mocktails: 'Aromatic Chinese herbal & oolong zero-proof tonics'
        }
      }
    },
    {
      id: 'sh-sky59',
      country: 'sh',
      name: 'Sky59 Rooftop Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 5.0★ Level 59',
      area: 'Lujiazui & West Bund',
      landmark: 'MGM Shanghai West Bund 59F',
      address: '59/F, MGM Shanghai West Bund, 688 Yunjin Road, Xuhui, Shanghai (云锦路688号上海西岸美高梅酒店59楼)',
      lat: 31.16950,
      lng: 121.45387,
      style: 'Sky-High Art-District Rooftop Lounge',
      cats: ['top50', 'rooftop', 'hotel', 'listening'],
      photo: 'sh-sky59',
      googleRating: 5.0,
      reviewCount: 29,
      price: '$$$$',
      avgDrink: '¥148',
      hours: 'Tue–Thu 6pm–12am · Fri–Sun 4pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · until 1am',
      signature: 'West Bund Museum art-inspired cocktails, vintage Champagne & sunset skyline views',
      summary: 'Atop the 59th floor of MGM Shanghai West Bund beneath rainforest-green mosaic chandeliers, Sky59 pairs sweeping Huangpu River panoramas and Forbes-recognised service with gallery-inspired cocktails and DJ sets.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Shanghai/Sky59-Rooftop-Bar',
      reservation: {
        url: 'https://www.mgmhospitality.com/en/mgmshanghai/dining/36884',
        platform: 'MGM Shanghai',
        phone: '+86 21 6058 8888',
        website: 'https://www.mgmhospitality.com/en/mgmshanghai/dining/36884',
        note: 'Reserve terrace window tables via MGM Shanghai West Bund (+86 21 6058 8888).'
      },
      alcohol: {
        specialties: {
          champagne: 'Prestige cuvée Champagne by glass & bottle for 59F West Bund sunset toasts',
          gin: 'Art-gallery inspired botanical gin signatures (West Bund Museum)'
        },
        serves: {
          whisky: 'Rare single malt Scotch & Japanese whisky pours',
          wine: 'Sommelier-curated French & Italian fine wines',
          tequila: 'Ultra-premium reposado & añejo pours',
          cognac: 'XO Cognac & vintage digestifs',
          mocktails: 'Art-themed zero-proof botanical spritzes'
        }
      }
    },
    {
      id: 'sh-odd-couple',
      country: 'sh',
      name: 'The Odd Couple',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Former #38 Asia',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'Xintiandi North Block',
      address: '25 Lane 181 Taicang Road, Xintiandi, Huangpu, Shanghai (太仓路181弄25号新天地)',
      lat: 31.22265,
      lng: 121.47022,
      style: '80s Retro-Futurist Neon Cocktail Bar',
      cats: ['top50', 'toprated'],
      photo: 'sh-odd-couple',
      googleRating: 4.6,
      reviewCount: 45,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Mon–Sat 5pm–2am · Sun 4pm–2am',
      shortHours: 'Daily · 5pm – 2am',
      signature: 'East-meets-West Shingo Gokan × Steve Schneider retro arcade cocktails',
      summary: 'A collaboration between Tokyo legend Shingo Gokan and Employees Only\'s Steve Schneider — neon 80s arcade nostalgia meets crisp, fast-paced hospitality and inventive East-meets-West cocktails in Xintiandi.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 132 4831 7985',
        website: 'https://sg-group.jp/',
        note: 'Walk-ins welcome; call +86 132 4831 7985 for booth reservations on weekends.'
      },
      alcohol: {
        specialties: {
          whisky: 'Punchy New York rye & Japanese whisky mash-ups',
          vodka: 'Playful clarified & retro-pop vodka and espresso cocktails'
        },
        serves: {
          gin: 'Crisp shaken sours & vibrant botanical fizzes',
          tequila: 'Spicy agave & citrus crowd-pleasers',
          rum: 'Nostalgic tiki-inspired rum concoctions',
          sake: 'Shochu & Japanese-accented highballs',
          mocktails: 'Retro soda-fountain zero-proof drinks'
        }
      }
    },

    // ==================== CENTRAL SHANGHAI 4.6★+ & 2026 ACCLAIMED BARS (31 BARS) ====================
    {
      id: 'sh-bar-leone',
      country: 'sh',
      name: 'Bar Leone Shanghai',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Top 500 #58',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'Sinan Mansions',
      address: '527 Fuxing Middle Road, Sinan Mansions, Huangpu, Shanghai (复兴中路527号思南公馆)',
      lat: 31.21606,
      lng: 121.46443,
      style: 'Roman "Cocktail Popolari" Aperitivo Bar',
      cats: ['toprated', 'world', 'heritage'],
      photo: 'sh-bar-leone',
      googleRating: 4.9,
      reviewCount: 84,
      price: '$$$',
      avgDrink: '¥98',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Filthy Martini, Olive Oil Sour, Negroni Popolare & mortadella focaccia',
      summary: 'Lorenzo Antinori\'s blockbuster Shanghai outpost of Hong Kong\'s World\'s #1 Bar Leone inside a historic Sinan Mansions townhouse — celebrating unpretentious Roman "cocktail popolari", cold Negronis, and smoked olives.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@barleoneshanghai',
        instagramUrl: 'https://www.instagram.com/barleoneshanghai/',
        note: 'Walk-in focused downstairs; check WeChat ("Bar Leone Shanghai") for upstairs lounge bookings.'
      },
      alcohol: {
        specialties: {
          amaro: 'Iconic Roman aperitivo, Negroni Popolare, bitter spritzes & vintage Italian amari',
          gin: 'Ice-cold Filthy Martini, Olive Oil Sour & Italian botanical gin classics'
        },
        serves: {
          champagne: 'Franciacorta, Prosecco & Champagne aperitivo pours',
          wine: 'Italian natural & regional cellar wines',
          whisky: 'Classic Boulevardiers & stirred digestifs',
          cognac: 'Artisanal Italian grappa & vermouth serves',
          mocktails: 'Crodino-style bitter zero-proof Italian spritzes'
        }
      }
    },
    {
      id: 'sh-bar-no-3',
      country: 'sh',
      name: 'Bar No. 3',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · OHA Group',
      area: 'Former French Concession',
      landmark: 'Opp. Wukang Mansion',
      address: '277-1 Xingguo Road, Xuhui, Shanghai (兴国路277-1号)',
      lat: 31.20657,
      lng: 121.43310,
      style: 'Precision Craft & Modern Classics Bar',
      cats: ['toprated'],
      photo: 'sh-bar-no-3',
      googleRating: 4.9,
      reviewCount: 42,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Sun–Thu 5pm–2am · Fri–Sat 5pm–3am',
      shortHours: 'Daily · 5pm – 3am',
      signature: 'Ultra-clean classics & seasonal micro-menus across from Wukang Mansion',
      summary: 'Tucked across from Shanghai\'s iconic Wukang Mansion by OHA Group, Bar No. 3 pairs warm wood-and-concrete architecture with razor-sharp classics, seasonal tasting cocktails, and effortlessly welcoming service until 3am.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome at the warm wooden bar counter; arrive early on weekends for window seats.'
      },
      alcohol: {
        specialties: {
          gin: 'Razor-sharp dry martinis, Gin Fizzes & clarified seasonal botanical pours',
          whisky: 'Balanced Old Fashioneds, Scotch highballs & late-night stirred classics'
        },
        serves: {
          amaro: 'Crisp Negronis & bitter-sweet aperitifs',
          tequila: 'Clean citrus-forward agave signatures',
          rum: 'Precision daiquiris & aged rum pours',
          wine: 'Curated natural & crisp white wines',
          mocktails: 'Seasonal zero-proof craft sodas'
        }
      }
    },
    {
      id: 'sh-penicillin',
      country: 'sh',
      name: 'Penicillin Shanghai',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Zero-Waste Lab',
      area: 'Former French Concession',
      landmark: 'Nanchang Road',
      address: '62 Nanchang Road, Huangpu, Shanghai (南昌路62号)',
      lat: 31.21941,
      lng: 121.45951,
      style: 'Closed-Loop Sustainable Cocktail Lab',
      cats: ['toprated', 'sustainable'],
      photo: 'sh-penicillin',
      googleRating: 4.8,
      reviewCount: 31,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Mon–Sat 5pm–2am · Sun 5pm–1am',
      shortHours: 'Daily · 5pm – 2am',
      signature: 'One Penicillin, One Tree — closed-loop upcycled local botanicals & ferments',
      summary: 'Sister to Hong Kong\'s Asia\'s 50 Best sustainable pioneer, Penicillin Shanghai (freshly relaunched under its HK founders in 2026) houses an open fermentation lab crafting wild, zero-waste cocktails from local Chinese produce.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@penicillinshanghai',
        instagramUrl: 'https://www.instagram.com/penicillinshanghai/',
        note: 'Walk-ins welcome; book lab-bar counter seats via WeChat ("Penicillin Shanghai").'
      },
      alcohol: {
        specialties: {
          whisky: 'House Penicillin riffs, upcycled barley spirits & smoky Scotch blends',
          gin: 'Foraged Chinese botanical redistillates & fermented citrus gin drinks'
        },
        serves: {
          rum: 'Upcycled fruit & zero-waste fermented rum cocktails',
          tequila: 'Eco-conscious agave & charred-peel signatures',
          sake: 'House koji & rice-ferment creations',
          mocktails: 'House-fermented kombucha & botanical zero-proof drinks'
        }
      }
    },
    {
      id: 'sh-bvlgari-bar',
      country: 'sh',
      name: 'The Bvlgari Bar & La Terrazza',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 47F–48F Skyline',
      area: "Jing'an",
      landmark: 'Bvlgari Hotel Shanghai 47–48F',
      address: '47–48/F, Bvlgari Hotel Shanghai, Lane 108 North Shanxi Road, Jing\'an, Shanghai (山西北路108弄上海宝格丽酒店47-48楼)',
      lat: 31.24542,
      lng: 121.48096,
      style: 'Luxury Italian Rooftop & Champagne Bar',
      cats: ['toprated', 'hotel', 'rooftop'],
      photo: 'sh-bvlgari-bar',
      googleRating: 4.8,
      reviewCount: 145,
      price: '$$$$',
      avgDrink: '¥168',
      hours: 'Daily 10am–1am (La Terrazza 5pm–1am)',
      shortHours: 'Daily · until 1am',
      signature: 'Bvlgari Cocktail, Krug & Ruinart Champagne and 48F Pudong-Bund skyline views',
      summary: 'Crowning the 47th and 48th floors of Bvlgari Hotel Shanghai above Suzhou Creek, this glamorous black-marble bar and open-air Italian rooftop terrace pairs Krug Champagne and Roman aperitivo with cinema-grade Pudong skyline views.',
      reservation: {
        url: 'https://www.bulgarihotels.com/en-US/shanghai/dining/the-bvlgari-bar',
        platform: 'Bvlgari Hotels',
        phone: '+86 21 3606 7788',
        website: 'https://www.bulgarihotels.com/en-US/shanghai/dining/the-bvlgari-bar',
        note: 'Reserve sunset terrace tables via Bvlgari Hotel Shanghai (+86 21 3606 7788).'
      },
      alcohol: {
        specialties: {
          champagne: 'Prestige cuvées (Krug, Dom Pérignon, Ruinart, Franciacorta) by glass & magnum',
          amaro: 'Signature Bvlgari Cocktail, Italian aperitivo spritzes & vintage Negronis'
        },
        serves: {
          wine: 'Super Tuscans, Barolo & fine Italian cellar pours',
          gin: 'Italian botanical gin & crisp rooftop martinis',
          whisky: 'Aged single malts & rare Japanese drams',
          cognac: 'Luxury XO Cognac & Italian grappa',
          mocktails: 'Zero-proof Italian citrus & botanical spritzes'
        }
      }
    },
    {
      id: 'sh-root-down',
      country: 'sh',
      name: 'Root Down',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Hi-Fi Vinyl Bar',
      area: 'Former French Concession',
      landmark: 'Nanchang Road',
      address: '145 Nanchang Road, Huangpu, Shanghai (南昌路145号)',
      lat: 31.21907,
      lng: 121.45859,
      style: 'Japanese Hi-Fi Vinyl Listening Bar',
      cats: ['toprated', 'listening'],
      photo: 'sh-root-down',
      googleRating: 4.8,
      reviewCount: 41,
      price: '$$$',
      avgDrink: '¥105',
      hours: 'Mon–Thu 7pm–1:30am · Fri 7pm–2am · Sat–Sun 3pm–2am',
      shortHours: 'Daily · until 2am',
      signature: 'Altec Lansing hi-fi vinyl wall, coffee-infused cocktails & Japanese highballs',
      summary: 'Shanghai\'s original Japanese-style audiophile listening bar (a former Asia\'s 50 Best alum) lined with 1,500+ jazz, soul, and funk vinyl LPs, pouring warm whisky highballs and silky coffee-cocktails.',
      reservation: {
        url: null,
        platform: null,
        note: 'Intimate listening room — walk-ins welcome; quiet conversation encouraged near the speakers.'
      },
      alcohol: {
        specialties: {
          whisky: 'Crisp Japanese whisky highballs, Scotch drams & slow-sipping Old Fashioneds',
          gin: 'Clean aromatic gin classics & bespoke counter drinks'
        },
        serves: {
          sake: 'Japanese shochu & craft umeshu pours',
          vodka: 'Signature cold-brew coffee & espresso cocktails',
          rum: 'Dark rum & spice-led nightcaps',
          beer: 'Japanese draft & craft bottled beers'
        }
      }
    },
    {
      id: 'sh-just-grapes',
      country: 'sh',
      name: 'Just Grapes',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 500+ Wines',
      area: 'Former French Concession',
      landmark: 'Anfu Road',
      address: '162 Anfu Road, Xuhui, Shanghai (安福路162号)',
      lat: 31.21618,
      lng: 121.44010,
      style: 'Neighborhood Fine Wine & Champagne Bar',
      cats: ['toprated'],
      photo: 'sh-just-grapes',
      googleRating: 4.7,
      reviewCount: 64,
      price: '$$',
      avgDrink: '¥85',
      hours: 'Daily 1pm–12am',
      shortHours: 'Daily · 1pm – 12am',
      signature: '500+ global bottles, grower Champagnes & Anfu Road sidewalk tastings since 2006',
      summary: 'A beloved Shanghai wine institution on leafy Anfu Road since 2006, offering over 500 approachable-to-collectible bottles with zero markup retail-to-table pricing, generous Champagne pours, and warm sommelier guidance.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 5404 6505',
        wechat: 'justgrapescn',
        website: 'https://www.justgrapes.cn/',
        note: 'Book tastings or terrace tables via WeChat (justgrapescn) or call +86 21 5404 6505.'
      },
      alcohol: {
        specialties: {
          wine: '500+ global red, white, Burgundy, Bordeaux & boutique New World bottles by glass/bottle',
          champagne: 'Grower Champagne, Prosecco, Crémant & vintage sparkling tastings'
        },
        serves: {
          cognac: 'Port, Madeira & fortified dessert wines',
          amaro: 'Aperitivo vermouth & light spritzes'
        }
      }
    },
    {
      id: 'sh-skyline-dome',
      country: 'sh',
      name: 'Skyline Dome',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · New Bund Rooftop',
      area: 'The Bund',
      landmark: 'No. 1 The Bund 6F',
      address: '6/F, 1 Yan\'an East Road, The Bund, Huangpu, Shanghai (延安东路1号6楼)',
      lat: 31.23492,
      lng: 121.48678,
      style: 'Heritage-Dome Bund Rooftop Lounge',
      cats: ['toprated', 'rooftop', 'heritage'],
      photo: 'sh-skyline-dome',
      googleRating: 4.7,
      reviewCount: 66,
      price: '$$$$',
      avgDrink: '¥140',
      hours: 'Daily 5:30pm–2am',
      shortHours: 'Daily · 5:30pm – 2am',
      signature: 'Japanese-accented Bund cocktails, Champagne & glowing historic dome terrace',
      summary: 'Perched atop the historic 1916 Asia Building right above 4.9★ The Dome, this glamorous 2026 Bund rooftop frames the illuminated heritage cupola against the full Pudong skyline with sharp cocktails, sake, and weekend DJs.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 189 1601 0632',
        note: 'Call +86 189 1601 0632 or book via WeChat / Nomfluence for front-row Bund terrace tables.'
      },
      alcohol: {
        specialties: {
          champagne: 'Chilled Champagne & sparkling wine bottles against the Bund cupola & skyline',
          sake: 'Curated Japanese junmai daiginjo sake & yuzu-accented cocktails'
        },
        serves: {
          whisky: 'Japanese whisky highballs & single malts',
          gin: 'Crisp citrus & floral rooftop gin signatures',
          wine: 'International white, rosé & red wine list',
          mocktails: 'Refreshing yuzu & green-tea mocktails'
        }
      }
    },
    {
      id: 'sh-avenue-joffre',
      country: 'sh',
      name: 'Avenue Joffre',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Ginza Classic',
      area: 'Former French Concession',
      landmark: 'Yongjia Road Courtyard',
      address: 'Bldg 5, 570 Yongjia Road, Xuhui, Shanghai (永嘉路570号5号楼)',
      lat: 31.20816,
      lng: 121.44519,
      style: 'White-Jacket Ginza Cocktail Salon',
      cats: ['toprated', 'ginza'],
      photo: 'sh-avenue-joffre',
      googleRating: 4.8,
      reviewCount: 34,
      price: '$$$',
      avgDrink: '¥118',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Harada Munenori\'s masterclass classics, Bamboo & rare single malts since 2013',
      summary: 'Run by veteran Japanese bartender Harada Munenori inside a quiet Yongjia Road courtyard, Avenue Joffre is one of Shanghai\'s longest-standing temples to textbook Ginza technique, plush leather booths, and deep whisky shelves.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome; reserve booths on weekend evenings via Dianping.'
      },
      alcohol: {
        specialties: {
          whisky: 'Extensive Scotch & Japanese single malt library served with hand-cut crystal ice',
          gin: 'Textbook Ginza Martinis, White Ladies & seasonal fresh-fruit cocktails'
        },
        serves: {
          cognac: 'Classic Sidecars, vintage Cognac & sherry Bamboo cocktails',
          rum: 'Silky Daiquiris & aged rum nightcaps',
          amaro: 'Negronis & stirred vermouth classics',
          champagne: 'Classic Champagne cocktails'
        }
      }
    },
    {
      id: 'sh-laizhou-bar',
      country: 'sh',
      name: 'Laizhou Bar Shanghai',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Chinese Single Malt',
      area: 'Former French Concession',
      landmark: 'Fumin Road',
      address: 'A108, 291 Fumin Road, Xuhui, Shanghai (富民路291号A108室)',
      lat: 31.21967,
      lng: 121.44841,
      style: 'Distillery Flagship Whisky & Cocktail Bar',
      cats: ['toprated'],
      photo: 'sh-laizhou-bar',
      googleRating: 4.8,
      reviewCount: 28,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Exclusive Laizhou Chinese single malt cask flights, huangjiu-cask whisky & highballs',
      summary: 'The sleek Fumin Road flagship of Sichuan\'s pioneering Laizhou Distillery — taste distillery-only Chinese single malts finished in Mongolian oak and Shaoxing huangjiu casks alongside crisp whisky cocktails.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome; book tasting flights via WeChat ("Laizhou Bar").'
      },
      alcohol: {
        specialties: {
          whisky: 'Exclusive Laizhou Chinese single malt cask flights (Mongolian oak, huangjiu & sherry casks)'
        },
        serves: {
          gin: 'Laizhou house craft gin & Sichuan peppercorn G&Ts',
          vodka: 'Clean grain-distilled vodka signatures',
          sake: 'Huangjiu-cask inspired Asian spirit cocktails',
          mocktails: 'Smoked tea & botanical zero-proof highballs'
        }
      }
    },
    {
      id: 'sh-barules',
      country: 'sh',
      name: 'Barules Cocktail Club',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Bespoke Craft',
      area: "Jing'an",
      landmark: 'Tongren Road',
      address: '304-2 Tongren Road, Jing\'an, Shanghai (铜仁路304-2号)',
      lat: 31.22792,
      lng: 121.44628,
      style: 'Bespoke Prohibition-Style Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'sh-barules',
      googleRating: 4.7,
      reviewCount: 37,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: '100-ingredient flavour matrix & Sam Kuan\'s custom bartender-led creations',
      summary: 'Freshly reborn in Jing\'an behind an art-splashed red brick doorway, Sam Kuan\'s acclaimed Barules pairs moody, velvet-warm speakeasy glamour with an interactive 100-ingredient bespoke cocktail program.',
      reservation: {
        url: 'https://barules.com/barules-cocktail-club',
        platform: 'Barules Official',
        website: 'https://barules.com/barules-cocktail-club',
        note: 'Check table availability & house rules on barules.com; walk-ins welcome when seats allow.'
      },
      alcohol: {
        specialties: {
          gin: 'Bespoke botanical & herbal gin cocktails tailored to your palate',
          whisky: 'Rich barrel-aged classics, Scotch & bourbon custom builds'
        },
        serves: {
          rum: 'Spiced & aged Caribbean rum cocktails',
          tequila: 'Smoky mezcal & artisanal tequila builds',
          amaro: 'Bittersweet digestif & vermouth creations',
          mocktails: 'Custom zero-proof bespoke drinks'
        }
      }
    },
    {
      id: 'sh-j-boroski',
      country: 'sh',
      name: 'J. Boroski',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · No-Menu Speakeasy',
      area: "Jing'an",
      landmark: 'Fumin Road 2F',
      address: '2/F, 177 Fumin Road, Jing\'an, Shanghai (富民路177号2楼)',
      lat: 31.22156,
      lng: 121.44720,
      style: 'No-Menu Mahogany Bespoke Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'sh-j-boroski',
      googleRating: 4.7,
      reviewCount: 52,
      price: '$$$$',
      avgDrink: '¥138',
      hours: 'Mon, Fri–Sun 7pm–3am · Tue–Thu 8pm–3am',
      shortHours: 'Daily · until 3am',
      signature: 'No written menu — bespoke cocktails crafted to your mood behind an unmarked door',
      summary: 'Slip behind an unmarked black door on Fumin Road into Joseph Boroski\'s dimly lit mahogany sanctuary with leather club chairs, scarab-beetle walls, and zero menus — just describe your favourite flavours until 3am.',
      reservation: {
        url: null,
        platform: null,
        note: 'Hidden entrance on Fumin Rd (press the discreet button); walk-ins welcome for couples & small groups.'
      },
      alcohol: {
        specialties: {
          whisky: 'Bespoke bourbon, rye & smoky Scotch cocktails built to taste',
          gin: 'Custom aromatic & herbaceous gin martinis and sours'
        },
        serves: {
          rum: 'Bespoke aged rum & spiced tropical pours',
          tequila: 'Custom mezcal & agave creations',
          cognac: 'Luxury Cognac & dark-spirit nightcaps',
          champagne: 'Bespoke Champagne & sparkling builds'
        }
      }
    },
    {
      id: 'sh-dead-poet',
      country: 'sh',
      name: 'Dead Poet',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Literary Bar',
      area: 'Former French Concession',
      landmark: 'Jinxian Road',
      address: '158 Jinxian Road, Huangpu, Shanghai (进贤路158号)',
      lat: 31.22335,
      lng: 121.45615,
      style: 'Literary Craft Cocktail & Vinyl Bar',
      cats: ['toprated', 'listening'],
      photo: 'sh-dead-poet',
      googleRating: 4.7,
      reviewCount: 44,
      price: '$$$',
      avgDrink: '¥105',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Poetry-inspired house originals, moody timber counter & classic vinyl',
      summary: 'Steps down Jinxian Road from Pony Up, OHA Group\'s atmospheric Dead Poet charms with warm timber counters, portrait-lined walls, great indie-jazz acoustics, and thoughtful, spirit-forward literary cocktails.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome — cosy timber bar ideal for an intimate nightcap on Jinxian Road.'
      },
      alcohol: {
        specialties: {
          whisky: 'Spirit-forward bourbon, rye & peated Scotch literary signatures',
          amaro: 'Moody bitter-sweet Negroni variations & herbal digestifs'
        },
        serves: {
          gin: 'Dry botanical classics & savory martinis',
          rum: 'Aged rum stirred cocktails',
          tequila: 'Smoky agave signatures',
          wine: 'Selected natural & classic wines'
        }
      }
    },
    {
      id: 'sh-gallows-humor',
      country: 'sh',
      name: 'Gallows Humor',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Dark Avant-Garde',
      area: 'Former French Concession',
      landmark: 'Shaanxi South Road',
      address: '35 Shaanxi South Road, Huangpu, Shanghai (陕西南路35号)',
      lat: 31.22185,
      lng: 121.45348,
      style: 'Edgy Avant-Garde Cocktail Bar',
      cats: ['toprated'],
      photo: 'sh-gallows-humor',
      googleRating: 4.8,
      reviewCount: 25,
      price: '$$$',
      avgDrink: '¥110',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Bold culinary-lab infusions & cheeky dark-humour menu from the Paal founders',
      summary: 'The moody, razor-sharp sibling to Paal by Crawford Su and Aya Guan — glowing emerald-lit minimalism paired with playfully irreverent, fiercely flavourful modern cocktails.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome; book via Dianping or WeChat ("Gallows Humor") on Friday & Saturday nights.'
      },
      alcohol: {
        specialties: {
          tequila: 'Inventive smoky mezcal & chili-fruit culinary cocktails',
          gin: 'Clarified herbaceous & bold botanical gin creations'
        },
        serves: {
          whisky: 'Fat-washed & savoury stirred whisky drinks',
          rum: 'Funky ester-rich rum signatures',
          amaro: 'Bitter, spicy aperitivo riffs',
          mocktails: 'Sharp zero-proof botanical creations'
        }
      }
    },
    {
      id: 'sh-a-bar-has-no-name',
      country: 'sh',
      name: 'A Bar Has No Name',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 1930s Shikumen',
      area: 'Former French Concession',
      landmark: 'Bugaoli, Shaanxi South Rd',
      address: '1/F Bldg 12, 287 Shaanxi South Road, Huangpu, Shanghai (陕西南路287弄步高里12号楼1楼)',
      lat: 31.20902,
      lng: 121.45785,
      style: 'Architectural Light-and-Shadow Cocktail Bar',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'sh-a-bar-has-no-name',
      googleRating: 4.8,
      reviewCount: 27,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Poetry-themed Chinese-ingredient cocktails inside a 1930s red-brick lane house',
      summary: 'Created by Hope & Sesame veteran Ming Liao at the entrance to historic 1930s Bugaoli, this dramatic light-and-shadow sanctuary pairs exposed century-old red brick with evocative local-ingredient cocktails and bespoke off-menu pours.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome; reserve intimate window seats via Dianping ("没有名字的酒吧").'
      },
      alcohol: {
        specialties: {
          gin: 'Poetic local-botanical & tea-perfumed gin signatures',
          sake: 'Chinese rice wine, huangjiu & Asian spirit-accented originals'
        },
        serves: {
          whisky: 'Bespoke stirred whisky & smoky highballs',
          rum: 'Spiced & fruity off-menu rum drinks',
          tequila: 'Clean citrus-agave creations',
          mocktails: 'Delicate tea & floral zero-proof serves'
        }
      }
    },
    {
      id: 'sh-asian-flush',
      country: 'sh',
      name: 'Asian Flush',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Koji & Tea Lab',
      area: 'Xintiandi & Fuxing Park',
      landmark: 'Fuxing Middle Road',
      address: '592 Fuxing Middle Road, Huangpu, Shanghai (复兴中路592号)',
      lat: 31.21595,
      lng: 121.46015,
      style: 'Asian Flavour-Reconstruction Cocktail Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'sh-asian-flush',
      googleRating: 4.8,
      reviewCount: 23,
      price: '$$$',
      avgDrink: '¥105',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Fermented tea, koji, Asian spirits & low-ABV culinary cocktails steps from COA',
      summary: 'A stone\'s throw from COA and Speak Low, Asian Flush playfully celebrates Asian drinking culture with crystal-clear koji ferments, roasted Chinese teas, low-ABV highballs, and bright tropical flavours.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome — an easy, lively addition to a Fuxing Middle Road bar crawl.'
      },
      alcohol: {
        specialties: {
          sake: 'Koji-fermented cocktails, shochu, sake & baijiu-kissed originals',
          mocktails: 'Inventive low-ABV & zero-proof roasted tea and fermented fruit serves'
        },
        serves: {
          gin: 'Asian citrus, yuzu & tea-infused gin cocktails',
          whisky: 'Crisp tea-highballs & Asian malt pours',
          rum: 'Tropical Southeast Asian inspired rum drinks'
        }
      }
    },
    {
      id: 'sh-bar-blanc',
      country: 'sh',
      name: 'Bar Blanc',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 12-Seat Counter',
      area: "Jing'an",
      landmark: 'Julu Road',
      address: '542 Julu Road, Jing\'an, Shanghai (巨鹿路542号)',
      lat: 31.22246,
      lng: 121.44780,
      style: 'Minimalist 12-Seat Craft Counter',
      cats: ['toprated', 'ginza'],
      photo: 'sh-bar-blanc',
      googleRating: 4.8,
      reviewCount: 21,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Tue–Sun 7pm–2am · Mon Closed',
      shortHours: 'Tue–Sun · 7pm – 2am',
      signature: 'Ultra-intimate 12-seat counter pouring hyper-seasonal clarified & classic drinks',
      summary: 'Featured by Cathay Pacific among Shanghai\'s finest modern bars, this hushed 12-seat white-toned sanctuary on Julu Road strips away every distraction to focus purely on crystalline ice, texture, and balance.',
      reservation: {
        url: null,
        platform: null,
        note: 'Only 12 counter seats — best for 1–2 guests; walk-ins welcome early evening or reserve via Dianping.'
      },
      alcohol: {
        specialties: {
          gin: 'Silky clarified gin signatures & ultra-cold minimalist martinis',
          whisky: 'Precision Japanese whisky highballs & rare single malts'
        },
        serves: {
          cognac: 'Delicate brandy & sherry-laced stirred drinks',
          sake: 'Clean sake & shochu infusions',
          champagne: 'Crisp sparkling & Champagne cocktails'
        }
      }
    },
    {
      id: 'sh-flask',
      country: 'sh',
      name: 'Flask',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Hidden Trapdoor',
      area: 'Former French Concession',
      landmark: 'Xiangyang North Road',
      address: '108 North Xiangyang Road, Xuhui, Shanghai (襄阳北路108号)',
      lat: 31.21985,
      lng: 121.45082,
      style: 'Hidden-Door Speakeasy Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'sh-flask',
      googleRating: 4.7,
      reviewCount: 73,
      price: '$$$',
      avgDrink: '¥105',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Secret portal entrance, dramatic vaulted copper ceiling & theatrical craft pours',
      summary: 'One of the originals that sparked Shanghai\'s speakeasy boom — step through the concealed entrance behind a sandwich shop on Xiangyang North Road into an atmospheric amber-lit chamber of serious cocktails and cigars.',
      reservation: {
        url: null,
        platform: null,
        note: 'Enter through the hidden portal inside the storefront at 108 North Xiangyang Rd; walk-ins welcome.'
      },
      alcohol: {
        specialties: {
          whisky: 'Smoky bourbon, peated Scotch & theatrical barrel-aged Old Fashioneds',
          rum: 'Dark rum & spiced speakeasy signatures'
        },
        serves: {
          gin: 'Aromatic herbal martinis & smoked sours',
          tequila: 'Bold mezcal & spiced agave cocktails',
          cognac: 'Classic cognac & cigar-pairing digestifs'
        }
      }
    },
    {
      id: 'sh-barber-shop',
      country: 'sh',
      name: 'Barber Shop',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Vintage Speakeasy',
      area: 'Former French Concession',
      landmark: 'Yongjia Road',
      address: '615 Yongjia Road, Xuhui, Shanghai (永嘉路615号)',
      lat: 31.20634,
      lng: 121.44305,
      style: 'Vintage Barbershop Speakeasy & Whisky Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'sh-barber-shop',
      googleRating: 4.7,
      reviewCount: 68,
      price: '$$$',
      avgDrink: '¥108',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Secret barber-cabinet door, 1930s swing jazz, single malts & garden courtyard',
      summary: 'Push the right tonic bottle inside a working vintage barbershop on Yongjia Road to unlock a sprawling 1930s townhouse speakeasy with leather lounges, smoky whisky cocktails, and a leafy courtyard.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome — look for the red-and-white barber pole at 615 Yongjia Road.'
      },
      alcohol: {
        specialties: {
          whisky: 'Single malt Scotch, Japanese whiskies & smoky grandfather stirred cocktails',
          rum: '1930s tiki-tinged spiced & aged rum creations'
        },
        serves: {
          gin: 'Prohibition-era gin sours & bees-knees twists',
          tequila: 'Citrus & smoky agave serves',
          beer: 'Imported craft ales & bottled beers'
        }
      }
    },
    {
      id: 'sh-botanist',
      country: 'sh',
      name: 'Botanist',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Botanical Lab',
      area: "Jing'an",
      landmark: 'Xiangyang North Road',
      address: '17-2 North Xiangyang Road, Jing\'an, Shanghai (襄阳北路17-2号)',
      lat: 31.22202,
      lng: 121.44997,
      style: 'Futuristic Botanical Cocktail Bar',
      cats: ['toprated'],
      photo: 'sh-botanist',
      googleRating: 4.6,
      reviewCount: 41,
      price: '$$$',
      avgDrink: '¥98',
      hours: 'Tue–Sun 7pm–2am · Mon Closed',
      shortHours: 'Tue–Sun · 7pm – 2am',
      signature: 'Lightbulb floral serves, herb-garden infusions & sleek Alberto Caiola design',
      summary: 'From the Flask Group and designer Alberto Caiola, Botanist pairs sleek metallic-mesh modernism and a leafy outdoor deck with inventive, aromatic herb-and-flower cocktails presented with playful theatricality.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 6433 0538',
        note: 'Call +86 21 6433 0538 to book patio or indoor booths; walk-ins welcome.'
      },
      alcohol: {
        specialties: {
          gin: 'Fresh-herb, rosewater & floral botanical gin cocktails served in glass bulbs'
        },
        serves: {
          vodka: 'Crisp cucumber, dill & garden-herb infusions',
          tequila: 'Botanical & spiced agave signatures',
          whisky: 'Herbal-smoked whisky sours',
          mocktails: 'Fresh garden-herb & floral zero-proof drinks'
        }
      }
    },
    {
      id: 'sh-oji',
      country: 'sh',
      name: 'Oji Cocktail & Whisky',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Japanese Whisky',
      area: "Jing'an",
      landmark: 'Taixing Road 3F',
      address: '3/F Bldg A, 99 Taixing Road, Jing\'an, Shanghai (泰兴路99号A栋3楼)',
      lat: 31.23039,
      lng: 121.45513,
      style: 'No-Menu Japanese Whisky & Cocktail Bar',
      cats: ['toprated', 'ginza'],
      photo: 'sh-oji',
      googleRating: 4.7,
      reviewCount: 33,
      price: '$$$',
      avgDrink: '¥128',
      hours: 'Daily 7pm–2am',
      shortHours: 'Daily · 7pm – 2am',
      signature: 'Naoji Oji\'s bespoke fresh-fruit cocktails & rare Japanese single malt collection',
      summary: 'Hidden on the third floor of a quiet Jing\'an compound, bartender Naoji Oji runs an intimate wooden sanctuary without a printed menu — specializing in museum-grade Japanese whiskies and luminous fresh-fruit classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 131 6277 3450',
        note: 'Call +86 131 6277 3450 to reserve counter seats; ideal for quiet groups of 1–4.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep Japanese single malt & independent Scotch whisky archive over hand-carved ice',
          gin: 'Bespoke Ginza fresh-fruit cocktails (shiso, yuzu, melon) & icy martinis'
        },
        serves: {
          cognac: 'Rare vintage Cognac & Calvados drams',
          rum: 'Aged sipping rums & precision Daiquiris',
          sake: 'Artisanal shochu & plum wine pours'
        }
      }
    },
    {
      id: 'sh-constellation',
      country: 'sh',
      name: 'Bar Constellation (Xinle Lu)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Whisky Museum',
      area: 'Former French Concession',
      landmark: 'Xinle Road',
      address: '86 Xinle Road, Xuhui, Shanghai (新乐路86号)',
      lat: 31.22041,
      lng: 121.45327,
      style: 'Legendary 38m² Single Malt Whisky Bar',
      cats: ['toprated', 'ginza', 'heritage'],
      photo: 'sh-constellation',
      googleRating: 4.7,
      reviewCount: 54,
      price: '$$$',
      avgDrink: '¥115',
      hours: 'Mon–Sat 7pm–2am · Sun 7pm–1am',
      shortHours: 'Daily · 7pm – 2am',
      signature: '500+ single malt whiskies packed into Shanghai\'s pioneering 38m² "whisky museum"',
      summary: 'One of the original godfathers of China\'s cocktail and whisky renaissance — this intimate 38-square-metre hideaway on Xinle Road feels like a vintage railway carriage lined floor-to-ceiling with rare single malts.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 5404 0970',
        note: 'Very intimate 38m² room — call +86 21 5404 0970 ahead or arrive early.'
      },
      alcohol: {
        specialties: {
          whisky: '500+ Islay, Speyside, Highland & Japanese single malts plus classic whisky cocktails'
        },
        serves: {
          gin: 'Classic Japanese-style dry martinis & Gimlets',
          cognac: 'Fine Cognac, Armagnac & Sherry pours',
          rum: 'Aged sipping rums'
        }
      }
    },
    {
      id: 'sh-lucky-mart',
      country: 'sh',
      name: 'Lucky Mart',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Konbini Highballs',
      area: "Jing'an",
      landmark: 'Fumin Road',
      address: '158 Fumin Road, Jing\'an, Shanghai (富民路158号)',
      lat: 31.22077,
      lng: 121.44658,
      style: 'Japanese Konbini Highball & Late-Night Bar',
      cats: ['toprated'],
      photo: 'sh-lucky-mart',
      googleRating: 4.6,
      reviewCount: 49,
      price: '$$',
      avgDrink: '¥58',
      hours: 'Daily 3pm–4am',
      shortHours: 'Daily · 3pm – 4am',
      signature: 'Ice-cold house-soda Japanese whisky highballs, sake & konbini sandos until 4am',
      summary: 'Dressed up like a neon Tokyo convenience store on lively Fumin Road, Lucky Mart pours razor-crisp Japanese whisky highballs and cold sake alongside katsu sandos and oden as crowds spill onto the sidewalk until 4am.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 131 6209 1342',
        note: 'Casual walk-in only — grab a highball at the counter or join the Fumin Road sidewalk crowd.'
      },
      alcohol: {
        specialties: {
          whisky: 'Ultra-fizzy house-carbonated Japanese whisky highballs from ¥58',
          sake: 'Chilled Japanese sake, umeshu & chu-hi cans'
        },
        serves: {
          beer: 'Ice-cold Asahi, Sapporo & Japanese craft cans',
          gin: 'Crisp yuzu gin-tonics & highballs',
          mocktails: 'Japanese craft sodas & zero-proof citrus fizzes'
        }
      }
    },
    {
      id: 'sh-webrew',
      country: 'sh',
      name: 'Webrew',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 56 Craft Taps',
      area: "Jing'an",
      landmark: 'Star Plaza 4F (Jing\'an Temple)',
      address: '4/F Star Plaza, 1718 Beijing West Road, Jing\'an, Shanghai (北京西路1718号星荟广场4楼)',
      lat: 31.22552,
      lng: 121.44132,
      style: 'Skyline-View Craft Beer Taproom',
      cats: ['toprated'],
      photo: 'sh-webrew',
      googleRating: 4.7,
      reviewCount: 58,
      price: '$$',
      avgDrink: '¥68',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: '56 rotating Chinese & global craft beer taps (Longjing Tea Wheat, Guava IPA)',
      summary: 'Perched on the fourth floor of Star Plaza overlooking golden-roofed Jing\'an Temple, Webrew commands Shanghai\'s biggest craft beer tap wall with 56 rotating pours from China\'s best indie breweries plus truffle scallion pancakes.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome — grab a window table looking out over Jing\'an Temple.'
      },
      alcohol: {
        specialties: {
          beer: '56 rotating craft beer taps: Longjing Tea Wheat Beer, Guava IPA, stouts, sours & local Chinese microbrews'
        },
        serves: {
          whisky: 'Casual highballs & neat pours',
          wine: 'Easy-drinking house wines by the glass',
          mocktails: 'House craft sodas & non-alcoholic beers'
        }
      }
    },
    {
      id: 'sh-long-bar',
      country: 'sh',
      name: 'The Long Bar (Waldorf Astoria)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 1911 Bund Icon',
      area: 'The Bund',
      landmark: 'Waldorf Astoria on the Bund',
      address: 'Waldorf Astoria Shanghai on the Bund, 2 Zhongshan East 1st Road, Huangpu, Shanghai (中山东一路2号上海外滩华尔道夫酒店)',
      lat: 31.23579,
      lng: 121.48655,
      style: 'Historic 1911 Grand Hotel Heritage Bar',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'sh-long-bar',
      googleRating: 4.6,
      reviewCount: 100,
      price: '$$$$',
      avgDrink: '¥145',
      hours: 'Daily 4pm–1am',
      shortHours: 'Daily · 4pm – 1am',
      signature: '34-metre mahogany bar, Shanghai Buck, fresh oysters, Champagne & live jazz',
      summary: 'Painstakingly restored from the legendary 1911 Shanghai Club, the 34-metre mahogany Long Bar oozes old-world Bund glamour with live jazz, freshly shucked oysters, vintage Champagne, and classic single malts.',
      reservation: {
        url: 'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/dining/',
        platform: 'Waldorf Astoria',
        phone: '+86 21 6322 9988',
        website: 'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/dining/',
        note: 'Reserve jazz-evening tables via Waldorf Astoria Shanghai (+86 21 6322 9988).'
      },
      alcohol: {
        specialties: {
          champagne: 'Vintage & prestige Champagne paired with the Long Bar oyster bar',
          whisky: 'Extensive rare Scotch single malts, Japanese whiskies & historic Shanghai Buck'
        },
        serves: {
          gin: 'Classic Bund martinis & heritage gin slings',
          wine: 'Grand hotel fine wine cellar pours',
          cognac: 'Old-world XO Cognac & vintage Armagnac',
          mocktails: 'Classic zero-proof hotel refreshers'
        }
      }
    },
    {
      id: 'sh-sir-ellys',
      country: 'sh',
      name: "Sir Elly's Terrace (The Peninsula)",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Peninsula 14F',
      area: 'The Bund',
      landmark: 'The Peninsula Shanghai 14F',
      address: '14/F, The Peninsula Shanghai, 32 Zhongshan East 1st Road, Huangpu, Shanghai (中山东一路32号上海半岛酒店14楼)',
      lat: 31.24326,
      lng: 121.48476,
      style: 'Grand Hotel Bund Rooftop & Champagne Terrace',
      cats: ['toprated', 'hotel', 'rooftop', 'heritage'],
      photo: 'sh-sir-ellys',
      googleRating: 4.6,
      reviewCount: 112,
      price: '$$$$',
      avgDrink: '¥158',
      hours: 'Sun–Thu 5pm–12am · Fri–Sat 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: '270° Bund & Pudong sunset panorama, Peninsula Champagne & bespoke cocktails',
      summary: 'Crowning The Peninsula Shanghai on the northern bend of the Bund, Sir Elly\'s glamorous Art Deco terrace commands uninterrupted 270-degree views across the Huangpu River and glowing Pudong towers.',
      reservation: {
        url: 'https://www.peninsula.com/en/shanghai/hotel-fine-dining/sir-ellys-terrace',
        platform: 'The Peninsula',
        phone: '+86 21 2327 6756',
        email: 'sirellyspsh@peninsula.com',
        website: 'https://www.peninsula.com/en/shanghai/hotel-fine-dining/sir-ellys-terrace',
        note: 'Reserve sunset terrace seating via The Peninsula Shanghai (+86 21 2327 6756).'
      },
      alcohol: {
        specialties: {
          champagne: 'Peninsula Champagne, Dom Pérignon, Krug & sunset sparkling pours',
          gin: 'Classic Peninsula botanical martinis & seasonal terrace cocktails'
        },
        serves: {
          wine: 'Michelin-starred restaurant fine Burgundy & Bordeaux list',
          whisky: 'Luxury single malts & Japanese whiskies',
          cognac: 'Rare Cognac & Art Deco digestifs',
          mocktails: 'Signature Peninsula zero-proof botanical cocktails'
        }
      }
    },
    {
      id: 'sh-roof-edition',
      country: 'sh',
      name: 'ROOF & Punch Room (EDITION)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · EDITION 28–29F',
      area: 'The Bund',
      landmark: 'The Shanghai EDITION 28–29F',
      address: '28–29/F, The Shanghai EDITION, 199 Nanjing Road East, Huangpu, Shanghai (南京东路199号上海艾迪逊酒店28-29楼)',
      lat: 31.23892,
      lng: 121.48315,
      style: 'Ivy-Trellis Rooftop & Oak-Panelled Punch Lounge',
      cats: ['toprated', 'hotel', 'rooftop', 'listening'],
      photo: 'sh-roof-edition',
      googleRating: 4.6,
      reviewCount: 154,
      price: '$$$$',
      avgDrink: '¥148',
      hours: 'Daily 2:30pm–12am (Punch Room 7pm–1am)',
      shortHours: 'Daily · until 1am',
      signature: '29F ivy-wrapped Bund rooftop cocktails & 28F artisanal silver-bowl rum punches',
      summary: 'Two iconic destinations in one landmark hotel: sip crisp sundowners amid lush ivy trellises facing the Oriental Pearl at 29F ROOF, then slip down to the intimate 28F Punch Room for vintage soul vinyl and shared silver punch bowls.',
      reservation: {
        url: 'https://www.editionhotels.com/shanghai/restaurants-and-bars/',
        platform: 'EDITION Hotels',
        phone: '+86 21 5368 9999',
        website: 'https://www.editionhotels.com/shanghai/restaurants-and-bars/',
        note: 'Reserve ROOF daybeds or Punch Room tables via The Shanghai EDITION (+86 21 5368 9999).'
      },
      alcohol: {
        specialties: {
          rum: '28F Punch Room silver-bowl artisanal rum, tea & spice punches',
          champagne: '29F ROOF sunset Champagne & sparkling wine bottles'
        },
        serves: {
          gin: 'Breezy rooftop botanical spritzes & martinis',
          whisky: 'Fine Scotch, bourbon & Punch Room nightcaps',
          wine: 'Chilled rosé, crisp whites & fine reds',
          mocktails: 'Garden-fresh zero-proof punches & spritzers'
        }
      }
    },
    {
      id: 'sh-flair',
      country: 'sh',
      name: 'Flair Rooftop Bar (Ritz-Carlton)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 58F Highest Bar',
      area: 'Lujiazui & West Bund',
      landmark: 'Ritz-Carlton Pudong 58F',
      address: '58/F, The Ritz-Carlton Shanghai, Pudong, 8 Century Avenue, Lujiazui, Shanghai (世纪大道8号上海浦东丽思卡尔顿酒店58楼)',
      lat: 31.23856,
      lng: 121.49681,
      style: 'Iconic 58th-Floor Skyscraper Rooftop Bar',
      cats: ['toprated', 'hotel', 'rooftop'],
      photo: 'sh-flair',
      googleRating: 4.6,
      reviewCount: 233,
      price: '$$$$',
      avgDrink: '¥158',
      hours: 'Mon–Fri 5:30pm–1am · Sat–Sun 12pm–1am',
      shortHours: 'Daily · until 1am',
      signature: 'Eye-level Oriental Pearl Tower views, Champagne & Pan-Asian rooftop cocktails',
      summary: 'China\'s most famous open-air skyscraper terrace — perched 58 storeys up in Lujiazui literally eye-to-eye with the glowing Oriental Pearl Tower, pouring signature cocktails, Champagne, and Japanese tapas.',
      reservation: {
        url: 'https://www.flairrooftopbarshanghai.com/',
        platform: 'Flair Official',
        phone: '+86 21 2020 1717',
        website: 'https://www.flairrooftopbarshanghai.com/',
        note: 'Outdoor terrace tables require minimum spend or advance booking via +86 21 2020 1717; indoor lounge welcomes walk-ins.'
      },
      alcohol: {
        specialties: {
          champagne: 'Celebratory Champagne & sparkling bottles with eye-level Oriental Pearl views',
          vodka: 'Signature sky-high Flair martinis & Pan-Asian fruit infusions'
        },
        serves: {
          gin: 'Botanical sunset G&Ts & citrus sours',
          whisky: 'Premium single malts & Japanese whiskies',
          sake: 'Chilled junmai sake paired with sushi & skewers',
          wine: 'International luxury wine list',
          mocktails: 'Signature skyline zero-proof mocktails'
        }
      }
    },
    {
      id: 'sh-1515-west',
      country: 'sh',
      name: '1515 West Bar (Jing An Shangri-La)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Old Shanghai Glam',
      area: "Jing'an",
      landmark: 'Jing An Shangri-La L4',
      address: 'L4, Jing An Shangri-La, 1218 Middle Yan\'an Road, Jing\'an, Shanghai (延安中路1218号静安香格里拉4楼)',
      lat: 31.22494,
      lng: 121.44614,
      style: 'Classic New York Chophouse & Whisky Bar',
      cats: ['toprated', 'hotel'],
      photo: 'sh-1515-west',
      googleRating: 4.6,
      reviewCount: 86,
      price: '$$$$',
      avgDrink: '¥135',
      hours: 'Sun–Wed 5pm–12am · Thu–Sat 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Old-Shanghai-meets-NY steakhouse martinis, bourbon flights & smoked classics',
      summary: 'A buzzing, darkly glamorous New York-meets-1930s-Shanghai cocktail lounge inside Jing An Shangri-La — renowned for big, crisp martinis, deep American bourbon and Scotch shelves, and late-night steakhouse energy.',
      reservation: {
        url: 'https://www.shangri-la.com/restaurants-bars/shanghai/jinganshangrila/the-1515-west-chophouse-and-bar/book-a-table/',
        platform: 'Shangri-La',
        phone: '+86 21 2203 8888',
        website: 'https://www.shangri-la.com/restaurants-bars/shanghai/jinganshangrila/the-1515-west-chophouse-and-bar/',
        note: 'Book online via Shangri-La or walk in for bar counter seating.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep American bourbon, rye & single malt Scotch flights plus smoked Old Fashioneds',
          gin: 'Ice-cold steakhouse martinis & classic Vesper pours'
        },
        serves: {
          wine: 'Big Napa Cabs, Bordeaux & steakhouse cellar bottles',
          champagne: 'Classic Champagne & sparkling aperitifs',
          cognac: 'Digestif Cognac & vintage Port pours',
          mocktails: 'Zero-proof botanical & citrus classics'
        }
      }
    },
    {
      id: 'sh-ritz-bar',
      country: 'sh',
      name: 'The Ritz Bar & Lounge (Portman)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Art Deco Jazz',
      area: "Jing'an",
      landmark: 'Portman Ritz-Carlton',
      address: 'The Portman Ritz-Carlton, 1376 Nanjing West Road, Jing\'an, Shanghai (南京西路1376号上海波特曼丽思卡尔顿酒店)',
      lat: 31.22907,
      lng: 121.44706,
      style: '1920s Art Deco Hotel Cocktail & Jazz Lounge',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'sh-ritz-bar',
      googleRating: 4.6,
      reviewCount: 74,
      price: '$$$$',
      avgDrink: '¥138',
      hours: 'Sun–Wed 9am–12am · Thu–Sat 9am–1am',
      shortHours: 'Daily · until 1am',
      signature: '1920s Shanghai Art Deco craft cocktails, Champagne trolley & live evening jazz',
      summary: 'Newly refreshed in warm 1920s Art Deco elegance along West Nanjing Road, The Ritz Bar & Lounge channels golden-era Shanghai glamour with velvety jazz, classic martinis, and an impeccable Champagne and single malt program.',
      reservation: {
        url: 'https://www.marriott.com/en-us/dining/restaurant-bar/sharz-the-portman-ritz-carlton-shanghai/6397432-the-ritz-bar-lounge.mi',
        platform: 'Marriott Bonvoy',
        phone: '+86 21 6279 8888',
        website: 'https://www.marriott.com/en-us/dining/restaurant-bar/sharz-the-portman-ritz-carlton-shanghai/6397432-the-ritz-bar-lounge.mi',
        note: 'Reserve via Marriott Bonvoy or call +86 21 6279 8888.'
      },
      alcohol: {
        specialties: {
          champagne: 'Classic Art Deco Champagne cocktails & prestige cuvées by the glass',
          gin: 'Silky 1920s dry martinis & botanical hotel signatures'
        },
        serves: {
          whisky: 'Aged Scotch, Japanese whisky & classic Manhattans',
          wine: 'Sommelier-selected Old & New World wines',
          cognac: 'XO Cognac & vintage Armagnac pours',
          mocktails: 'Refined tea & botanical zero-proof cocktails'
        }
      }
    },
    {
      id: 'sh-fellas-terrace',
      country: 'sh',
      name: 'The Fellas Terrace',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Bund Views',
      area: 'The Bund',
      landmark: '7 Yan\'an East Rd 7F',
      address: '7/F, 7 Yan\'an East Road, The Bund, Huangpu, Shanghai (延安东路7号7楼)',
      lat: 31.23455,
      lng: 121.48592,
      style: 'Italian Rooftop Cocktail & Aperitivo Terrace',
      cats: ['toprated', 'rooftop'],
      photo: 'sh-fellas-terrace',
      googleRating: 4.6,
      reviewCount: 301,
      price: '$$$',
      avgDrink: '¥118',
      hours: 'Sun–Thu 5:30pm–1am · Fri–Sat 5:30pm–2am',
      shortHours: 'Daily · 5:30pm – 2am',
      signature: 'Wraparound Bund & Lujiazui terrace, Italian Spritzes, Prosecco & Negronis',
      summary: 'A perennial Bund favourite on the 7th floor of Qianchen Building offering front-row views of the Lujiazui skyline without the stiff hotel attitude — come at golden hour for crisp Italian spritzes, Prosecco, and wood-fired bites.',
      reservation: {
        url: null,
        platform: null,
        phone: '+86 21 6316 9119',
        note: 'Call +86 21 6316 9119 ahead to request an outdoor Bund-view terrace table.'
      },
      alcohol: {
        specialties: {
          amaro: 'Golden-hour Aperol & Campari Spritzes, barrel-aged Negronis & Italian bitters',
          champagne: 'Chilled Prosecco, Franciacorta & Champagne for Bund sunset toasts'
        },
        serves: {
          wine: 'Italian coastal whites, Chianti & Super Tuscan reds',
          gin: 'Mediterranean citrus G&Ts & terrace cocktails',
          whisky: 'Classic sours & stirred Italian twists',
          mocktails: 'Breezy zero-proof Italian citrus spritzers'
        }
      }
    },
    {
      id: 'sh-the-captain',
      country: 'sh',
      name: 'The Captain',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Hidden Bund Rooftop',
      area: 'The Bund',
      landmark: '37 Fuzhou Road 6F',
      address: '6/F, 37 Fuzhou Road, The Bund, Huangpu, Shanghai (福州路37号6楼)',
      lat: 31.23730,
      lng: 121.48497,
      style: 'Nautical Speakeasy-Style Bund Rooftop Bar',
      cats: ['toprated', 'rooftop'],
      photo: 'sh-the-captain',
      googleRating: 4.6,
      reviewCount: 92,
      price: '$$',
      avgDrink: '¥88',
      hours: 'Daily 12pm–2am',
      shortHours: 'Daily · 12pm – 2am',
      signature: 'Breezy L-shaped Bund skyline terrace, wallet-friendly cocktails & rum drinks',
      summary: 'Tucked atop the historic Captain Hostel steps off the Bund, this nautical-themed hidden rooftop delivers million-dollar Huangpu River and Pudong skyline views at refreshingly approachable neighbourhood prices.',
      reservation: {
        url: null,
        platform: null,
        note: 'Walk-ins welcome — arrive before 7pm on clear evenings to snag an L-terrace railing seat.'
      },
      alcohol: {
        specialties: {
          rum: 'Nautical spiced rum signatures, Dark \'n\' Stormys & tropical terrace punches',
          gin: 'Breezy rooftop G&Ts & citrus-forward house cocktails'
        },
        serves: {
          champagne: 'Approachable sparkling wine & Prosecco bottles',
          wine: 'Easy-drinking international wines by the glass',
          beer: 'Cold draft lagers & craft beers',
          whisky: 'Classic highballs & Old Fashioneds'
        }
      }
    },

    // ==================== THE50.COM KUALA LUMPUR COLLECTION (10 ACTIVE BARS) ====================
    {
      id: 'kl-three-x-co',
      country: 'my',
      name: 'Three X Co',
      source: 'the50',
      worldRank: null,
      asiaRank: 32,
      ribbon: 'Best in MY · #32',
      area: 'Bangsar & Damansara',
      landmark: 'Bangsar Shopping Centre L3',
      address: 'Lot T6A, Level 3, Bangsar Shopping Centre, 285 Jalan Maarof, Bangsar, 59000 Kuala Lumpur',
      lat: 3.14322,
      lng: 101.66729,
      style: 'Art-Deco Oriental Barbershop Speakeasy',
      cats: ['top50', 'world', 'toprated', 'speakeasy'],
      photo: 'kl-three-x-co',
      googleRating: 4.6,
      reviewCount: 238,
      price: '$$$',
      avgDrink: 'RM55',
      hours: 'Mon–Thu 5pm–12am · Fri–Sat 5pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Whimsy Wabbit, Mellow Michel, Smokey Sierra & heritage Malaysian-Chinese signatures',
      summary: 'Crowned Best Bar in Malaysia at #32 on Asia\'s 50 Best Bars 2026, Three X Co hides behind an emerald barbershop door in Bangsar — serving jewel-like, hyper-technical cocktails rooted in Southeast Asian pantry flavours and legendary warm hospitality.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/the-list/three-x-co.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 19-336 6031',
        whatsapp: '60193366031',
        email: 'hello@threexco.com',
        website: 'https://www.threexco.com/',
        note: 'WhatsApp or call +60 19-336 6031 to reserve bar counter or lounge seats, especially on Fridays & Saturdays.'
      },
      alcohol: {
        specialties: {
          gin: 'Botanical & clarified Malaysian-accented gin signatures & precision Martinis',
          whisky: 'Smoky tea-infused Scotch, Japanese whisky twists & Old Fashioned riffs (Smokey Sierra)'
        },
        serves: {
          rum: 'Spiced & tropical clarified rum signatures',
          tequila: 'Bright agave & citrus cocktails',
          sake: 'Umeshu, sake & Sarawak tuak-accented Asian spirit creations',
          amaro: 'Herbal aperitivo & bitter-sweet house riffs',
          champagne: 'Champagne & sparkling pours by the bottle',
          mocktails: 'Artisanal zero-proof botanical & tea cocktails'
        }
      }
    },
    {
      id: 'kl-bar-trigona',
      country: 'my',
      name: 'Bar Trigona',
      source: 'the50',
      worldRank: null,
      asiaRank: 38,
      ribbon: 'Asia #38 · Sustainable',
      area: 'KLCC & TRX',
      landmark: 'Four Seasons Hotel KL L6',
      address: 'Level 6, Four Seasons Hotel Kuala Lumpur, 145 Jalan Ampang, 50450 Kuala Lumpur',
      lat: 3.15938,
      lng: 101.71484,
      style: 'Sustainable Luxury Hotel Cocktail Bar',
      cats: ['top50', 'world', 'hotel', 'sustainable'],
      photo: 'kl-bar-trigona',
      googleRating: 4.5,
      reviewCount: 685,
      price: '$$$$',
      avgDrink: 'RM68',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Trigona stingless-bee honey flights, claypot-aged cocktails & Telmont Champagne',
      summary: 'Perched beneath soaring mirrored arches at Four Seasons Hotel KL, #38 Asia\'s 50 Best Bar Trigona champions Malaysia\'s farm-to-glass movement — working directly with local stingless-bee keepers, fig orchards, and sustainable growers.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/the-list/bar-trigona.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2382 8670',
        website: 'https://www.fourseasons.com/kualalumpur/dining/lounges/bar-trigona/',
        note: 'Call +60 3-2382 8670 or book via Four Seasons KL Concierge for skyline window tables.'
      },
      alcohol: {
        specialties: {
          whisky: 'Claypot-aged Scotch & trigona honey Old Fashioned flights plus rare single malts',
          champagne: 'Sustainable Maison Telmont & prestige cuvée Champagne by the glass and bottle',
          gin: 'Foraged Malaysian botanical & citrus-peel sustainable gin cocktails'
        },
        serves: {
          rum: 'Root-to-shoot tropical spiced & aged rum serves',
          tequila: 'Artisanal blanco & mezcal signatures',
          wine: 'Sommelier-selected Old & New World cellar wines',
          cognac: 'Vintage Cognac & artisanal digestifs',
          mocktails: 'Zero-waste farm-to-glass non-alcoholic elixirs'
        }
      }
    },
    {
      id: 'kl-reka-bar',
      country: 'my',
      name: 'Reka:Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: 63,
      ribbon: 'Asia #63 · Flavour Lab',
      area: 'Bangsar & Damansara',
      landmark: 'Jalan Setia Bakti',
      address: '67M, Jalan Setia Bakti, Bukit Damansara, 50490 Kuala Lumpur',
      lat: 3.15469,
      lng: 101.65612,
      style: 'Post-Modern Culinary Cocktail Flavour Lab',
      cats: ['top50', 'world', 'toprated', 'sustainable'],
      photo: 'kl-reka-bar',
      googleRating: 4.8,
      reviewCount: 284,
      price: '$$$',
      avgDrink: 'RM55',
      hours: 'Mon & Thu 6pm–1am · Wed 6pm–12am · Fri–Sat 6pm–2am · Sun 5pm–12am · Tue Closed',
      shortHours: 'Wed–Mon · until 2am',
      signature: 'Naughty Congee, rotary-evaporated savoury spirits & neon sci-fi bar counter',
      summary: 'Ranked #63 on Asia\'s 50 Best Bars 2026 and Tatler\'s Best Innovation winner, Reka:Bar pairs a sleek retro-futuristic Damansara lounge with a full rotary-evaporator flavour lab turning local dishes into crystal-clear cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Reka.html',
      reservation: {
        url: 'https://reservation.umai.io/en/widget/reka-bar',
        platform: 'UMAI',
        phone: '+60 10-287 8908',
        whatsapp: '60102878908',
        note: 'Reserve counter seats via UMAI or WhatsApp +60 10-287 8908.'
      },
      alcohol: {
        specialties: {
          gin: 'Rotary-distilled savoury & aromatic botanical gin signatures',
          vodka: 'Clarified culinary spirit creations including the signature Naughty Congee'
        },
        serves: {
          whisky: 'Redistilled & fat-washed single malt & bourbon signatures',
          tequila: 'Clarified smoky mezcal & agave highballs',
          rum: 'Tropical clarified rum & lacto-fermented fruit pours',
          amaro: 'House-built bitter aperitifs & herbal vermouth riffs',
          mocktails: 'Lab-distilled zero-proof culinary cocktails'
        }
      }
    },
    {
      id: 'kl-penrose',
      country: 'my',
      name: 'Penrose KL',
      source: 'the50',
      worldRank: null,
      asiaRank: 64,
      ribbon: 'Asia #64 · 5-Pillar Craft',
      area: 'Chinatown & Petaling St',
      landmark: 'Jalan Petaling',
      address: '149 Jalan Petaling, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14143,
      lng: 101.69790,
      style: 'Minimalist Counter-Style Craft Cocktail Bar',
      cats: ['top50', 'world', 'toprated', 'ginza', 'heritage'],
      photo: 'kl-penrose',
      googleRating: 4.6,
      reviewCount: 471,
      price: '$$$',
      avgDrink: 'RM60',
      hours: 'Wed–Sun 7pm–1am · Mon–Tue Closed',
      shortHours: 'Wed–Sun · 7pm – 1am',
      signature: 'Ume Fuji, Xoco Negro, Rum Musa & 5-pillar minimalist modern classics',
      summary: 'Jon Lee\'s razor-sharp 25-seat Chinatown flagship — Asia #64 (2026), former #10 Asia, and Tatler Malaysia Bar of the Year — builds every cocktail around five disciplined pillars: Alcohol, Taste, Flavour, Dilution, and Body.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Penrose.html',
      reservation: {
        url: 'https://reservation.umai.io/en/widget/penrose',
        platform: 'UMAI',
        note: 'Reservations strongly recommended via UMAI; intimate 25-seat counter fills quickly.'
      },
      alcohol: {
        specialties: {
          gin: 'Architectural dry Martinis, Gibsons & botanical five-pillar gin classics',
          whisky: 'Crystal-clear ice highballs, stirred Scotch & bourbon masterpieces',
          rum: 'Banana-infused Rum Musa & spirit-forward aged rum riffs'
        },
        serves: {
          sake: 'Umeshu & Japanese plum signatures (Ume Fuji)',
          tequila: 'Precision agave & cacao cocktails (Xoco Negro)',
          cognac: 'Structured Cognac & sherry-accented nightcaps',
          amaro: 'Balanced Negronis & bitter-sweet digestifs',
          mocktails: 'Five-pillar calibrated zero-proof cocktails'
        }
      }
    },
    {
      id: 'kl-cabinet-8',
      country: 'my',
      name: 'Cabinet 8 KL',
      source: 'the50',
      worldRank: null,
      asiaRank: 65,
      ribbon: 'Asia #65 · Bookshelf Door',
      area: 'Chinatown & Petaling St',
      landmark: 'Jalan Sultan',
      address: '70 Jalan Sultan, Chinatown, 50000 Kuala Lumpur (behind Neighbour Club bookshelf)',
      lat: 3.14402,
      lng: 101.69852,
      style: 'Hidden Tea-Infused Bookshelf Speakeasy',
      cats: ['top50', 'world', 'toprated', 'speakeasy'],
      photo: 'kl-cabinet-8',
      googleRating: 4.7,
      reviewCount: 158,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Daily 7pm–1am',
      shortHours: 'Daily · 7pm – 1am',
      signature: 'Jasmine Tea Sour, Pu Er Tea Fizzy, Lapsang Souchong Old Fashioned & Guava Paloma',
      summary: 'A breakout 2026 Asia\'s 50 Best #65 new entry hidden behind a sliding bookshelf inside Chinatown\'s Neighbour Club, celebrating artisanal Chinese loose-leaf teas paired with modern cocktail craft in a warm, low-lit room.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Cabinet-8-KL.html',
      reservation: {
        url: 'https://www.myfunnow.com/en/branches/3368404763712',
        platform: 'FunNow',
        note: 'Book counter or booth seating via FunNow; walk into Neighbour Club and look for Cabinet 8.'
      },
      alcohol: {
        specialties: {
          whisky: 'Lapsang Souchong Old Fashioned & tea-steeped Scotch & bourbon pours',
          gin: 'Jasmine Tea Sour & floral Chinese tea-infused gin cocktails'
        },
        serves: {
          tequila: 'Guava Paloma & citrus agave refreshers',
          rum: 'Pu Er Tea Fizzy & aged rum serves',
          amaro: 'Herbal tea-vermouth aperitivo riffs',
          mocktails: 'Cold-brewed artisanal Chinese tea zero-proof pours'
        }
      }
    },
    {
      id: 'kl-coley',
      country: 'my',
      name: 'Coley',
      source: 'the50',
      worldRank: null,
      asiaRank: 83,
      ribbon: 'Asia #83 · KL Institution',
      area: 'Bangsar & Damansara',
      landmark: 'Jalan Abdullah, Bangsar',
      address: '6-G, Jalan Abdullah, Bangsar, 59000 Kuala Lumpur',
      lat: 3.13034,
      lng: 101.67845,
      style: 'Unpretentious Neighbourhood Cocktail Institution',
      cats: ['top50', 'world', 'toprated', 'heritage'],
      photo: 'kl-coley',
      googleRating: 4.6,
      reviewCount: 520,
      price: '$$$',
      avgDrink: 'RM46',
      hours: 'Mon–Sat 5pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 1am',
      signature: 'Gin & Coconut, claypot-aged Hanky Panky & classic cocktail mastery',
      summary: 'Named after Savoy legend Ada "Coley" Coleman, CK Kho\'s beloved Bangsar pioneer (#83 Asia\'s 50 Best 2026) sets the gold standard for warm, zero-pretension neighbourhood hospitality and pitch-perfect classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Coley.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 19-270 9179',
        whatsapp: '60192709179',
        note: 'WhatsApp or call +60 19-270 9179 for table reservations; bar stools welcome walk-ins.'
      },
      alcohol: {
        specialties: {
          gin: 'Signature Gin & Coconut, claypot-aged Hanky Panky & classic Martinis',
          amaro: 'Fernet-Branca & sweet vermouth classics honoring Ada Coleman'
        },
        serves: {
          whisky: 'Balanced Boulevardiers, Whisky Sours & single malt drams',
          rum: 'Crisp Daiquiris & tropical Malaysian-fruit rum pours',
          tequila: 'Clean Margaritas & agave highballs',
          cognac: 'Sidecars & classic brandy cocktails',
          mocktails: 'Fresh tropical citrus & botanical zero-proof coolers'
        }
      }
    },
    {
      id: 'kl-junglebird',
      country: 'my',
      name: 'JungleBird',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Rum Temple',
      area: 'Bangsar & Damansara',
      landmark: 'Plaza Damansara',
      address: '61M, Jalan Medan Setia 1, Plaza Damansara, Bukit Damansara, 50490 Kuala Lumpur',
      lat: 3.15026,
      lng: 101.65345,
      style: 'Malaysia\'s First Dedicated Rum & Tiki Bar',
      cats: ['top50'],
      photo: 'kl-junglebird',
      googleRating: 4.5,
      reviewCount: 508,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Mon–Thu 5pm–1am · Fri 5pm–2am · Sat 3pm–2am · Sun 3pm–1am',
      shortHours: 'Daily · until 2am',
      signature: 'House Jungle Bird, Cendol Piña Colada & 100+ Caribbean and Asian rums',
      summary: 'Named after Malaysia\'s most famous contribution to cocktail history, this breezy, rattan-clad 50 Best Discovery rum temple in Plaza Damansara boasts 100+ rums from Jamaica to Martinique alongside infectious island hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/JungleBird.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 13-839 5715',
        whatsapp: '60138395715',
        note: 'WhatsApp or call +60 13-839 5715 to book a booth or tropical lounge table.'
      },
      alcohol: {
        specialties: {
          rum: '100+ rare Caribbean, agricole & spiced rums, House Jungle Bird & Cendol Piña Colada',
          amaro: 'Campari-driven Jungle Bird riffs & bittersweet tropical aperitifs'
        },
        serves: {
          tequila: 'Agave & charred-pineapple tropical serves',
          gin: 'Botanical island sours & highballs',
          whisky: 'Rum-cask finished whiskies & stirred classics',
          beer: 'Crisp tropical lagers & craft brews',
          mocktails: 'Fresh pineapple, pandan & coconut zero-proof tiki coolers'
        }
      }
    },
    {
      id: 'kl-bar-mizukami',
      country: 'my',
      name: 'Bar Mizukami',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.9★ Omakase',
      area: 'KLCC & TRX',
      landmark: 'Bangunan Ming Annexe',
      address: 'Bangunan Ming Annexe, 9 Jalan Ampang, City Centre, 50100 Kuala Lumpur',
      lat: 3.15135,
      lng: 101.69772,
      style: '10-Seat Ginza-Style No-Menu Omakase Bar',
      cats: ['top50', 'toprated', 'ginza', 'speakeasy'],
      photo: 'kl-bar-mizukami',
      googleRating: 4.9,
      reviewCount: 91,
      price: '$$$',
      avgDrink: 'RM55',
      hours: 'Tue–Fri 6pm–12am · Sat 1pm–7pm · Sun–Mon Closed',
      shortHours: 'Tue–Sat · Omakase',
      signature: 'FloWari (umeshu & Hinoki bitters) & bespoke Midnight Diner omakase cocktails',
      summary: 'A newly minted 2026 50 Best Discovery gem tucked inside Ming Annexe, where Malaysian bartending legend Shawn Chong crafts bespoke, zero-menu cocktails across an intimate 10-seat Japanese-minimalist wooden counter.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Bar-Mizukami.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 16-301 6498',
        whatsapp: '60163016498',
        website: 'https://solo.to/bar.mizukami',
        note: 'Only 10 counter seats — WhatsApp +60 16-301 6498 in advance to secure a seating.'
      },
      alcohol: {
        specialties: {
          sake: 'Artisanal umeshu, shochu & Japanese mizuwari craft pours (FloWari)',
          whisky: 'Hand-carved ice Japanese whisky highballs & bespoke single malt cocktails',
          gin: 'Ginza-precision dry Martinis & seasonal fruit omakase serves'
        },
        serves: {
          rum: 'Aged rum stirred bespoke nightcaps',
          cognac: 'Brandy & seasonal orchard fruit classics',
          amaro: 'Bitter-sweet Japanese herbal digestifs',
          mocktails: 'Tailored bespoke zero-proof omakase pours on request'
        }
      }
    },
    {
      id: 'kl-franks-bar',
      country: 'my',
      name: "Frank's Bar",
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Jazz Speakeasy',
      area: 'KLCC & TRX',
      landmark: 'Avenue K Level 3',
      address: 'Unit 06, Level 3, Avenue K, 156 Jalan Ampang, KLCC, 50450 Kuala Lumpur',
      lat: 3.15927,
      lng: 101.71351,
      style: 'Sinatra-Era Classic Speakeasy & Vinyl Lounge',
      cats: ['top50', 'speakeasy', 'listening'],
      photo: 'kl-franks-bar',
      googleRating: 4.5,
      reviewCount: 240,
      price: '$$$',
      avgDrink: 'RM52',
      hours: 'Sun–Mon 6pm–12am · Tue–Sat 6pm–2am',
      shortHours: 'Daily · until 2am',
      signature: 'Sound-aged Negronis & Manhattans, bespoke Martinis & live jazz vinyl sets',
      summary: 'Hidden behind a discreet door off Avenue K directly across from the Petronas Twin Towers, this 50 Best Discovery velvet-and-brass speakeasy pays homage to Frank Sinatra with sound-aged spirits and timeless cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Franks-Bar.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/franksinatrascocktailbar/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+60 12-674 4860',
        whatsapp: '60126744860',
        note: 'Reserve plush velvet booths or bar seats online via SevenRooms.'
      },
      alcohol: {
        specialties: {
          whisky: 'Sound-aged Manhattans, Old Fashioneds & vintage Bourbon/Scotch pours',
          gin: 'Ice-cold Sinatra-era Dry Martinis & Gibsons',
          amaro: 'Barrel & sonic-aged Negronis & classic Italian aperitifs'
        },
        serves: {
          champagne: 'Classic Champagne cocktails & celebratory bottles',
          cognac: 'Vintage Cognac, Armagnac & Sidecars',
          rum: 'Dark rum sours & Old Cuban serves',
          wine: 'Curated Italian & French red and white pours'
        }
      }
    },
    {
      id: 'kl-terumi',
      country: 'my',
      name: 'TERUMI the tender bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.8★ Tender Bar',
      area: 'Bangsar & Damansara',
      landmark: 'Taman Paramount',
      address: '9a, Jalan 20/16, Taman Paramount, 46300 Petaling Jaya, Selangor (Greater KL)',
      lat: 3.10819,
      lng: 101.62411,
      style: 'Female-Led Japanese-Inspired Intimate Cocktail Bar',
      cats: ['top50', 'toprated', 'ginza'],
      photo: 'kl-terumi',
      googleRating: 4.8,
      reviewCount: 164,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Tue–Thu & Sun 6pm–12am · Fri–Sat 6pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · until 1am',
      signature: 'Delicate seasonal fruit & botanical signatures with Japanese omotenashi service',
      summary: 'A serene 50 Best Discovery sanctuary led by industry veteran Grace Choong — blending Japanese "tender bar" poise, crystal-clear hand-cut ice, and deeply comforting local-meets-Japanese flavour profiles.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Malaysia/Kuala-Lumpur/Terumi.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 11-5915 0308',
        whatsapp: '601159150308',
        note: 'WhatsApp +60 11-5915 0308 to reserve counter seating; intimate space fills on weekends.'
      },
      alcohol: {
        specialties: {
          gin: 'Silky Japanese-style botanical gin sours, florals & precision Martinis',
          sake: 'Delicate sake, umeshu & yuzu-accented Japanese cocktail creations'
        },
        serves: {
          whisky: 'Japanese whisky highballs & gently stirred classics',
          rum: 'Light orchard-fruit & spiced rum signatures',
          amaro: 'Subtle bitter-sweet vermouth & herbal nightcaps',
          mocktails: 'Thoughtfully crafted zero-proof seasonal fruit infusions'
        }
      }
    },

    // ==================== CENTRAL KL 4.6★–5.0★ & 2026 ACCLAIMED BARS (34 BARS) ====================
    {
      id: 'kl-ps150',
      country: 'my',
      name: 'PS150',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Toy-Shop Speakeasy',
      area: 'Chinatown & Petaling St',
      landmark: '150 Jalan Petaling',
      address: 'Ground Floor, 150 Jalan Petaling, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14102,
      lng: 101.69811,
      style: 'Iconic Heritage Toy-Shop Speakeasy',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'kl-ps150',
      googleRating: 4.6,
      reviewCount: 1875,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Lychee No. 3, Pandan-infused classics & 5-era Southeast Asian cocktail menu',
      summary: 'KL\'s most iconic speakeasy enters its 10th year behind a vintage Petaling Street toy shop — unfolding across an intimate Opium Den, open-air tropical courtyard, and moody main bar with Southeast Asian-spiced classics.',
      reservation: {
        url: 'https://inline.app/booking/-N_iRMV2BeMC_RCtV6jK:inline-live-3/-N_iRMgeZlEn9Le3bvp5',
        platform: 'Inline',
        phone: '+60 3-7622 8777',
        email: 'cocktails@ps150.my',
        note: 'Book courtyard or main bar tables via Inline; walk-ins accepted subject to space.'
      },
      alcohol: {
        specialties: {
          gin: 'Lychee No. 3 & Southeast Asian botanical gin twists across five cocktail eras',
          rum: 'Spiced pandan & dark rum heritage cocktails'
        },
        serves: {
          whisky: 'Smoky & spiced whisky sours, Old Fashioneds & highballs',
          tequila: 'Chili, tamarind & citrus agave signatures',
          amaro: 'Tropical-bitter Negronis & digestifs',
          champagne: 'Sparkling cocktails & celebratory bottles',
          mocktails: 'Asian-botanical zero-proof house creations'
        }
      }
    },
    {
      id: 'kl-lavantha',
      country: 'my',
      name: 'Lavantha',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Best New Bar 2026',
      area: 'Chinatown & Petaling St',
      landmark: 'Moxy KL Chinatown Vault',
      address: 'Lower Ground Floor, Moxy Kuala Lumpur Chinatown, 1 Jalan Hang Lekiu, 50100 Kuala Lumpur',
      lat: 3.14854,
      lng: 101.69828,
      style: 'Bank-Vault Library of Modern Classics',
      cats: ['toprated', 'speakeasy', 'hotel'],
      photo: 'kl-lavantha',
      googleRating: 4.7,
      reviewCount: 130,
      price: '$$$$',
      avgDrink: 'RM65',
      hours: 'Tue–Thu 5:30pm–12am · Fri 5:30pm–2am · Sat 7pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · until 2am',
      signature: 'Corpse Revivor #6 & 120 made-to-order modern classics across 10 spirits',
      summary: 'Crowned Tatler Best New Bar 2026, Penrose founder Jon Lee\'s dramatic second act hides behind the heavy steel door of the historic Oriental Bank vault — housing black marble, champagne light, and a 120-drink library of modern classics.',
      reservation: {
        url: 'https://reservation.umai.io/en/widget/lavantha',
        platform: 'UMAI',
        phone: '+60 11-1706 3680',
        whatsapp: '601117063680',
        note: 'Reserve counter, lounge couches, or private vault room via UMAI.'
      },
      alcohol: {
        specialties: {
          cognac: 'Corpse Revivor #6 (Martell Noblige, fino sherry, blackberry & fig) & classic brandy pours',
          champagne: 'Dedicated Champagne & sparkling classic cocktail chapter plus vintage bottles',
          whisky: 'Spotlight bottle-to-cocktail service & rare Scotch, Bourbon and Japanese whisky'
        },
        serves: {
          gin: 'Dedicated Martini section & 10-spirit classic library',
          rum: 'Refined vintage & spiced rum classics',
          tequila: 'Spirit-forward agave & mezcal classics',
          amaro: 'Layered bittersweet aperitivo & sherry signatures',
          vodka: 'Crisp modern classic vodka cocktails'
        }
      }
    },
    {
      id: 'kl-cacao-mixology',
      country: 'my',
      name: 'Cacao Mixology & Chocolate',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Level 75 Sky Bar',
      area: 'Chinatown & Petaling St',
      landmark: 'Park Hyatt KL · Merdeka 118',
      address: 'Level 75, Park Hyatt Kuala Lumpur, Presint Merdeka 118, 50118 Kuala Lumpur',
      lat: 3.14162,
      lng: 101.70069,
      style: 'KL\'s Highest Chocolate & Cocktail Sky Bar',
      cats: ['toprated', 'rooftop', 'hotel', 'listening'],
      photo: 'kl-cacao-mixology',
      googleRating: 4.6,
      reviewCount: 411,
      price: '$$$$',
      avgDrink: 'RM72',
      hours: 'Daily 5pm–12am',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'The Cacao Club, Cacao Semai Martini, single-origin Malaysian cacao pairings & bossa nova',
      summary: 'Floating 75 storeys up inside Merdeka 118 at Park Hyatt Kuala Lumpur — KL\'s highest cocktail bar and a Tatler Best 20 Malaysia 2026 standout — pairing single-origin Malaysian cacao infusions with live bossa nova and jaw-dropping clouds-eye views.',
      reservation: {
        url: 'https://www.tablecheck.com/en/park-hyatt-kl-cacao-mixology/reserve/message',
        platform: 'TableCheck',
        phone: '+60 19-235 1234',
        email: 'diningreservations.kulph@hyatt.com',
        note: 'Reserve window sunset seating well ahead via TableCheck (smart-casual dress code).'
      },
      alcohol: {
        specialties: {
          cognac: 'Single-origin Malaysian cacao-paired XO Cognac, Armagnac & dessert-spirit flights',
          gin: 'Cacao Semai Martini & aromatic cacao-husk botanical gin creations',
          champagne: 'Prestige Champagne pairings served 75 floors above KL'
        },
        serves: {
          whisky: 'Sherry-cask single malts & cacao-butter washed Old Fashioneds',
          rum: 'Dark aged rum & spiced chocolate elixirs',
          wine: 'Sommelier-selected dessert, red & sparkling wines',
          mocktails: 'Artisanal single-origin cacao & botanical zero-proof pours'
        }
      }
    },
    {
      id: 'kl-pahit',
      country: 'my',
      name: 'Pahit',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Heritage Gin Bar',
      area: 'Bukit Bintang',
      landmark: 'Jalan Sin Chew Kee',
      address: '3 Jalan Sin Chew Kee, Bukit Bintang, 50150 Kuala Lumpur',
      lat: 3.14336,
      lng: 101.70513,
      style: '1920s Courtyard Shophouse Gin Temple',
      cats: ['toprated', 'heritage'],
      photo: 'kl-pahit',
      googleRating: 4.6,
      reviewCount: 733,
      price: '$$$',
      avgDrink: 'RM45',
      hours: 'Tue–Sun 5pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · 5pm – 1am',
      signature: 'Gin Pahit #2, Kopi Negroni, Jackfruit G&T & 80+ artisanal gins',
      summary: 'Set beneath a glowing "Juniper & Joy" sign inside a crumbling 1920s shophouse courtyard on Jalan Sin Chew Kee, CK Kho\'s beloved gin temple celebrates 80+ global gins and sous-vide Malaysian tropical fruit infusions.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2110 0776',
        whatsapp: '601123392756',
        note: 'Call +60 3-2110 0776 or WhatsApp +60 11-2339 2756 to reserve courtyard or bar seats.'
      },
      alcohol: {
        specialties: {
          gin: '80+ independent global gins, Gin Pahit #2 & sous-vide Malaysian fruit G&Ts (pomelo, jackfruit, calamansi)',
          amaro: 'Kopi Negroni & colonial aromatic-bitters aperitivo serves'
        },
        serves: {
          whisky: 'Classic highballs & stirred whisky pours',
          rum: 'Clean tropical rum sours',
          wine: 'Refreshing crisp white & sparkling wines',
          mocktails: 'Botanical house-infused non-alcoholic tonics'
        }
      }
    },
    {
      id: 'kl-humboldt',
      country: 'my',
      name: 'Humboldt',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · South American',
      area: 'Bangsar & Damansara',
      landmark: 'Bukit Damansara',
      address: '73-1, Jalan Setia Bakti, Bukit Damansara, 50490 Kuala Lumpur',
      lat: 3.15487,
      lng: 101.65624,
      style: 'South American Pisco, Agave & Rum Cocktail Bar',
      cats: ['toprated'],
      photo: 'kl-humboldt',
      googleRating: 4.9,
      reviewCount: 64,
      price: '$$$',
      avgDrink: 'RM50',
      hours: 'Wed–Thu & Sun 5pm–1am · Fri–Sat 5pm–2am · Mon–Tue Closed',
      shortHours: 'Wed–Sun · until 2am',
      signature: 'Chilcano, Chocolate Santafereño, Anisada & rare Latin American spirits',
      summary: 'From the JungleBird founders and honoured in Tatler Best-in-Class 2026, Humboldt channels the Chilean ocean current through glowing amber geometric interiors, penguin art, and vivid Peruvian, Chilean & Colombian cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 17-325 6448',
        whatsapp: '60173256448',
        note: 'WhatsApp or call +60 17-325 6448 to reserve counter or lounge tables.'
      },
      alcohol: {
        specialties: {
          cognac: 'Chilean & Peruvian Pisco signatures including the vibrant ginger-citrus Chilcano',
          rum: 'Clarified Chocolate Santafereño (parmesan & cacao rum) & Latin cane spirits',
          tequila: 'Artisanal Mexican mezcal, agave & Andean botanical serves'
        },
        serves: {
          gin: 'Anisada (Tanqueray No. 10, Aperol, fig & eucalyptus) & botanical highballs',
          wine: 'South American Chilean & Argentinian wine pours',
          amaro: 'Bitter-citrus aperitivos',
          mocktails: 'Dedicated low-proof & zero-proof South American coolers'
        }
      }
    },
    {
      id: 'kl-bar-gaya',
      country: 'my',
      name: 'Bar Gaya',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Bangsar Hit 2026',
      area: 'Bangsar & Damansara',
      landmark: 'Jalan Telawi 5',
      address: '11A Jalan Telawi 5, Bangsar Baru, 59100 Kuala Lumpur',
      lat: 3.13284,
      lng: 101.67143,
      style: 'Nostalgic Malaysian Craft Cocktail Bar',
      cats: ['toprated', 'heritage'],
      photo: 'kl-bar-gaya',
      googleRating: 5.0,
      reviewCount: 345,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Mon–Sat 5pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 1am',
      signature: 'Balik Pulau, Pei Pa Koa Gin Tonic & playful Malaysian nostalgia cocktails',
      summary: 'Boasting a stellar 5.0★ rating across 345+ reviews, ex-Three X Co veteran David Hans\'s warm Bangsar bar celebrates Malaysian childhood memories in liquid form — from nutmeg-spiced Balik Pulau to soothing Pei Pa Koa G&Ts.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 11-3941 3019',
        whatsapp: '601139413019',
        note: 'WhatsApp +60 11-3941 3019 to reserve bar stools or tables; lively Bangsar crowd on weekends.'
      },
      alcohol: {
        specialties: {
          gin: 'Pei Pa Koa Gin Tonic, Balik Pulau nutmeg & Malaysian-herb gin creations',
          whisky: 'Nostalgic kopitiam & local-spice whisky riffs'
        },
        serves: {
          rum: 'Tropical gula melaka & pandan rum signatures',
          tequila: 'Bright calamansi & asam boi agave highballs',
          sake: 'Umeshu & Asian rice-spirit signatures',
          mocktails: 'Herbal & tropical Malaysian zero-proof mocktails'
        }
      }
    },
    {
      id: 'kl-bar-none',
      country: 'my',
      name: 'Bar None',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Day-to-Night Craft',
      area: 'Bangsar & Damansara',
      landmark: 'Jalan Kemuja, Bangsar',
      address: '28A Jalan Kemuja, Bangsar, 59000 Kuala Lumpur',
      lat: 3.12880,
      lng: 101.67905,
      style: 'Art-Filled AM-to-PM Modern Classics Bar',
      cats: ['toprated'],
      photo: 'kl-bar-none',
      googleRating: 4.7,
      reviewCount: 23,
      price: '$$$',
      avgDrink: 'RM46',
      hours: 'Mon–Thu 3pm–12am · Fri 3pm–1am · Sat 6pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · 3pm – 1am',
      signature: 'None-tini, Carinosa, charred-pineapple Jungle Bird & 24-drink classic roster',
      summary: 'Created by ex-Sugarhall veterans Raz Ng and Ash Mariano Jr., this intimate 40-seat Jalan Kemuja gem champions sophisticated afternoon day-drinking and razor-sharp modern classics surrounded by Malaysian local art.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@barnone.kl',
        instagramUrl: 'https://www.instagram.com/barnone.kl/',
        note: 'Walk-ins welcome from 3pm; DM @barnone.kl on Instagram for evening group reservations.'
      },
      alcohol: {
        specialties: {
          gin: 'Ice-cold None-tini & sunlit daytime botanical aperitif cocktails',
          rum: 'Charred-pineapple Jungle Bird & crisp Sugarhall-pedigree Daiquiris'
        },
        serves: {
          whisky: 'Crisp highballs & stirred evening classics',
          tequila: 'Bright agave Palomas & citrus sours',
          amaro: 'Afternoon spritzes & bitter-sweet Negroni riffs',
          mocktails: 'Daytime low-ABV & zero-proof refreshers'
        }
      }
    },
    {
      id: 'kl-the-riff-district',
      country: 'my',
      name: 'The Riff District',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Local Flavours',
      area: 'Bangsar & Damansara',
      landmark: 'Jalan Maarof, Bangsar',
      address: '54-1 Jalan Maarof, Bangsar, 59100 Kuala Lumpur',
      lat: 3.12687,
      lng: 101.67595,
      style: 'Modern Malaysian Culinary Cocktail Lounge',
      cats: ['toprated'],
      photo: 'kl-the-riff-district',
      googleRating: 5.0,
      reviewCount: 100,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Mon & Wed–Sun 3pm–12am · Tue Closed',
      shortHours: 'Wed–Mon · 3pm – 12am',
      signature: 'Nasi Kerabu cocktail, Papatini & creative zero-proof flavour riffs',
      summary: 'A cobalt-lit Bangsar standout with a spotless 5.0★ rating, known for playful, balanced riffs on classic cocktails infused with Malaysian culinary icons like Nasi Kerabu herbs, papaya, and pandan.',
      reservation: {
        url: 'https://reservation.umai.io/widget/the-riff-district',
        platform: 'UMAI',
        phone: '+60 12-434 5401',
        whatsapp: '60124345401',
        note: 'Book bar counter or lounge booths online via UMAI.'
      },
      alcohol: {
        specialties: {
          gin: 'Blue-pea Nasi Kerabu botanical gin riff & silky Papatini',
          mocktails: 'Dedicated zero-proof culinary mocktail program mirroring every signature flavour'
        },
        serves: {
          whisky: 'Spiced & smoked whisky riffs and highballs',
          rum: 'Tropical Malaysian-fruit rum cocktails',
          tequila: 'Zesty chili-lime agave pours',
          vodka: 'Crisp fruit-infused Martinis'
        }
      }
    },
    {
      id: 'kl-whisky-house',
      country: 'my',
      name: 'Whisky House Kuala Lumpur',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Level 47 Whisky',
      area: 'Bukit Bintang',
      landmark: 'TSLAW Tower L47',
      address: 'Level 47, TSLAW Tower, 39 Jalan Kamuning, Imbi, 55100 Kuala Lumpur',
      lat: 3.14418,
      lng: 101.71980,
      style: '47th-Floor Skyline Whisky & Live Jazz Lounge',
      cats: ['toprated', 'rooftop', 'listening'],
      photo: 'kl-whisky-house',
      googleRating: 4.9,
      reviewCount: 2209,
      price: '$$$$',
      avgDrink: 'RM65',
      hours: 'Daily 3pm–3am',
      shortHours: 'Daily · 3pm – 3am',
      signature: '100+ single malts & Japanese whiskies, TRX skyline panoramas & nightly live bands',
      summary: 'Perched on the 47th floor of TSLAW Tower with sweeping floor-to-ceiling TRX and KLCC views (4.9★ across 2,200+ reviews), Whisky House combines an encyclopaedic single-malt vault, velvet lounges, and nightly live jazz until 3am.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 11-2795 8866',
        whatsapp: '601127958866',
        website: 'https://whiskyhouse.asia/kl/',
        note: 'WhatsApp or call +60 11-2795 8866 to reserve skyline window sofas or private tasting rooms.'
      },
      alcohol: {
        specialties: {
          whisky: '100+ rare Scotch, Speyside, Islay, Japanese single malts & curated tasting flights',
          cognac: 'Premium XO Cognac, Armagnac & vintage cigar-pairing digestifs'
        },
        serves: {
          champagne: 'Prestige Champagne bottles for skyline celebrations',
          wine: 'Cellar-aged Bordeaux, Burgundy & New World reds',
          gin: 'Classic dry Martinis & botanical G&Ts',
          rum: 'Aged sipping rums & stirred classics'
        }
      }
    },
    {
      id: 'kl-the-whisky-bar',
      country: 'my',
      name: 'The Whisky Bar KL',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 800+ Whiskies',
      area: 'Bukit Bintang',
      landmark: 'Changkat Bukit Bintang',
      address: '46–48 Changkat Bukit Bintang, 50200 Kuala Lumpur',
      lat: 3.14733,
      lng: 101.70848,
      style: 'Malaysia\'s Largest Dedicated Whisky Bar',
      cats: ['toprated'],
      photo: 'kl-the-whisky-bar',
      googleRating: 4.6,
      reviewCount: 881,
      price: '$$$',
      avgDrink: 'RM55',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: '800+ global whiskies, bespoke 6-dram tasting flights & Scottish bar classics',
      summary: 'A KL institution since 2010 along Changkat Bukit Bintang, housing over 800 bottles spanning Scottish independent bottlings, rare Japanese malts, Taiwanese Kavalan, and American ryes with expert guided tasting flights.',
      reservation: {
        url: 'https://inline.app/booking/-OeoYMLubNo4oHuSGbCO:inline-live-3/-OeoYMS-pNO_lqXYmr9P',
        platform: 'Inline',
        phone: '+60 12-735 6709',
        whatsapp: '60127356709',
        website: 'https://thewhiskybarkl.com/',
        note: 'Reserve indoor leather booths or tasting flight tables via Inline.'
      },
      alcohol: {
        specialties: {
          whisky: '800+ single malts, independent bottlings, Japanese whiskies, Bourbon & bespoke regional tasting flights'
        },
        serves: {
          gin: 'Small-batch Scottish & craft gins',
          rum: 'Cask-strength & aged dark sipping rums',
          cognac: 'Fine Cognac & Armagnac digestifs',
          beer: 'Scottish & craft ales on bottle and draft',
          wine: 'Curated red & white pours'
        }
      }
    },
    {
      id: 'kl-luna-champagne',
      country: 'my',
      name: 'Luna Champagne Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Champagne & Caviar',
      area: 'KLCC & TRX',
      landmark: 'Seibu · The Exchange TRX',
      address: 'G.C1–G.DS, Seibu, The Exchange TRX, Persiaran TRX, 55188 Kuala Lumpur',
      lat: 3.14254,
      lng: 101.71808,
      style: 'Intimate Luxury Champagne, Caviar & Oyster Bar',
      cats: ['toprated'],
      photo: 'kl-luna-champagne',
      googleRating: 4.9,
      reviewCount: 130,
      price: '$$$$',
      avgDrink: 'RM85',
      hours: 'Daily 11:30am–10pm',
      shortHours: 'Daily · 11:30am – 10pm',
      signature: 'Pol Roger & vintage Grower Champagnes by the glass, Kaluga caviar & fresh oysters',
      summary: 'A jewel-box Champagne sanctuary tucked discreetly inside Seibu at The Exchange TRX (4.9★), pouring prestigious Grande Marque and grower cuvées by the flute alongside freshly shucked oysters and caviar pairings.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 12-243 8816',
        whatsapp: '60122438816',
        instagram: '@lunachampagnebar',
        instagramUrl: 'https://www.instagram.com/lunachampagnebar/',
        note: 'WhatsApp +60 12-243 8816 to book the intimate Champagne counter or table seating.'
      },
      alcohol: {
        specialties: {
          champagne: 'Pol Roger, Blanc de Blancs, vintage & Grower Champagnes poured by glass and bottle with caviar',
          wine: 'Chilled Chablis, Burgundy whites & French oysters-pairing pours'
        },
        serves: {
          gin: 'French 75 & delicate sparkling gin aperitifs',
          cognac: 'Fine French digestif pours',
          mocktails: 'Sparkling non-alcoholic botanical cuvées'
        }
      }
    },
    {
      id: 'kl-four-siblings',
      country: 'my',
      name: 'Four Siblings Bar & Lounge',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · TRX Rooftop L26',
      area: 'KLCC & TRX',
      landmark: 'Kimpton Naluria KL L26',
      address: 'Level 26, Kimpton Naluria Kuala Lumpur, Lingkaran TRX, 55188 Kuala Lumpur',
      lat: 3.14277,
      lng: 101.72001,
      style: 'Spice-Themed TRX Rooftop Cocktail Bar',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'kl-four-siblings',
      googleRating: 4.9,
      reviewCount: 84,
      price: '$$$',
      avgDrink: 'RM58',
      hours: 'Daily 10am–12am',
      shortHours: 'Daily · 10am – 12am',
      signature: 'Bees Sneeze, Flor Do Mar, Sip Happens & Malaysian 4-spice cocktails',
      summary: 'TRX\'s only rooftop bar crowns the 26th floor of Kimpton Naluria — celebrating Malaysia\'s four culinary spices (star anise, cinnamon, cardamom & clove) through bold tropical-Latin cocktails and dazzling Merdeka 118 views.',
      reservation: {
        url: 'https://eatigo.com/en/branches/3396297198363',
        platform: 'Eatigo',
        phone: '+60 19-826 1785',
        whatsapp: '60198261785',
        website: 'https://www.ihg.com/kimptonhotels/hotels/gb/en/kuala-lumpur/kulte/hoteldetail/dining/four-siblings',
        note: 'Reserve sunset terrace tables via Eatigo or WhatsApp +60 19-826 1785; live DJ Sky High Sessions Fri–Sat.'
      },
      alcohol: {
        specialties: {
          rum: 'Bees Sneeze (cardamom-coconut Jungle Bird), Sip Happens (pandan-star anise Neslo) & clove-spiced rum pours',
          vodka: 'Rosca (vodka, Sarawak tuak, guava shrub & cardamom dirty martini riff)'
        },
        serves: {
          sake: 'Sarawak tuak & spiced Asian-spirit signatures',
          gin: 'Spiced citrus & Flor Do Mar low-ABV strawberry-coconut fizz',
          champagne: 'Rooftop Champagne & celebratory sparkling bottles',
          wine: 'Curated international wines by glass & bottle',
          mocktails: 'Aromatic Malaysian spice-infused zero-proof coolers'
        }
      }
    },
    {
      id: 'kl-santai-ruma',
      country: 'my',
      name: 'SANTAI Pool Bar & Lounge',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Twin Towers Pool',
      area: 'KLCC & TRX',
      landmark: 'The RuMa Hotel L6',
      address: 'Level 6, The RuMa Hotel & Residences, 7 Jalan Kia Peng, 50450 Kuala Lumpur',
      lat: 3.15272,
      lng: 101.71448,
      style: 'Luxury Infinity-Pool Skyline Bar & Lounge',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'kl-santai-ruma',
      googleRating: 4.9,
      reviewCount: 279,
      price: '$$$',
      avgDrink: 'RM56',
      hours: 'Daily 10am–12am',
      shortHours: 'Daily · 10am – 12am',
      signature: 'Sundowner tropical cocktails, chilled Champagne & Petronas Twin Towers terrace views',
      summary: 'An understated urban oasis beside The RuMa\'s cantilevered infinity pool (4.9★), offering plush cabanas, breezy Malaysian-inspired sundowners, and glowing golden-hour vistas directly toward the Twin Towers.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2778 0614',
        website: 'https://theruma.com/en/kuala-lumpur-luxury-hotel-dining/santai-pool-bar-and-lounge/',
        note: 'Call +60 3-2778 0614 to reserve sunset poolside cabanas or lounge tables.'
      },
      alcohol: {
        specialties: {
          champagne: 'Chilled Champagne & poolside sparkling bottles for KLCC sundowners',
          rum: 'Crisp tropical poolside rum cocktails & spritzes'
        },
        serves: {
          gin: 'Botanical G&Ts & cooling cucumber-citrus serves',
          amaro: 'Aperol & sunset citrus spritzes',
          wine: 'Crisp rosé, Sauvignon Blanc & chilled whites',
          beer: 'Cold craft & draft lagers',
          mocktails: 'Fresh tropical fruit poolside mocktails'
        }
      }
    },
    {
      id: 'kl-seven-lobby-bar',
      country: 'my',
      name: 'SEVEN Lobby Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 77 Craft Gins',
      area: 'KLCC & TRX',
      landmark: 'The RuMa Hotel Lobby',
      address: 'Lobby Level, The RuMa Hotel & Residences, 7 Jalan Kia Peng, 50450 Kuala Lumpur',
      lat: 3.15256,
      lng: 101.71466,
      style: 'Luxury Conservatory Gin & Cocktail Bar',
      cats: ['toprated', 'hotel'],
      photo: 'kl-seven-lobby-bar',
      googleRating: 4.9,
      reviewCount: 108,
      price: '$$$$',
      avgDrink: 'RM60',
      hours: 'Daily 7am–12am',
      shortHours: 'Daily · 7am – 12am',
      signature: '77 craft gins paired with 7 artisanal tonics & bespoke botanical garnishes',
      summary: 'Framed in warm Malaysian timber, copper lanterns, and glass conservatory light at The RuMa Hotel, SEVEN is KL\'s most refined hotel gin bar — pairing 77 global craft gins with seven tonics and elegant classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2778 0751',
        email: 'seven@theruma.com',
        website: 'https://theruma.com/en/kuala-lumpur-luxury-hotel-dining/seven-lobby-bar/',
        note: 'Call +60 3-2778 0751 or email seven@theruma.com for evening conservatory seating.'
      },
      alcohol: {
        specialties: {
          gin: '77 curated global craft gins paired with 7 artisanal tonics & bespoke spice/herb garnishes',
          champagne: 'Elegant Champagne by the glass & celebratory vintage bottles'
        },
        serves: {
          whisky: 'Rare single malt Scotch, Japanese whiskies & classic Old Fashioneds',
          wine: 'Fine French & Italian hotel cellar selections',
          cognac: 'XO Cognac & after-dinner digestifs',
          mocktails: 'Zero-proof botanical distillate & tonic pairings'
        }
      }
    },
    {
      id: 'kl-fuego-troika',
      country: 'my',
      name: 'Fuego at Troika Sky Dining',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Iconic KLCC View',
      area: 'KLCC & TRX',
      landmark: 'The Troika L23A',
      address: 'Level 23A, Tower B, The Troika, 19 Persiaran KLCC, 50450 Kuala Lumpur',
      lat: 3.15808,
      lng: 101.71794,
      style: 'Open-Air Latin American Rooftop Bar & Terrace',
      cats: ['toprated', 'rooftop'],
      photo: 'kl-fuego-troika',
      googleRating: 4.7,
      reviewCount: 3564,
      price: '$$$$',
      avgDrink: 'RM55',
      hours: 'Daily 6pm–12am',
      shortHours: 'Daily · 6pm – 12am',
      signature: 'Fuego Mojito, smoky mezcal & Latin cocktails with unobstructed Twin Towers views',
      summary: 'One of KL\'s most celebrated sunset perches (4.7★ across 3,560+ reviews), Fuego\'s sweeping open-air 23A terrace frames the Petronas Twin Towers head-on with vibrant South American grill plates and bright agave & rum cocktails.',
      reservation: {
        url: 'https://reservation.umai.io/widget/fuego',
        platform: 'UMAI',
        phone: '+60 3-2162 0886',
        website: 'https://fuegodining.com/',
        note: 'Book sunset terrace tables well in advance via UMAI (smart-casual closed-toe dress code).'
      },
      alcohol: {
        specialties: {
          tequila: 'Smoky mezcal & zesty South American agave Margaritas and Palomas',
          rum: 'Fuego Mojito, dark rum punches & grilled-pineapple Latin cocktails'
        },
        serves: {
          wine: 'Argentinian Malbec, Chilean reds & crisp whites',
          champagne: 'Sparkling wine & Champagne bottles for sunset toasts',
          whisky: 'Fuego Whiskey Sour & classic pours',
          mocktails: 'Vibrant tropical passionfruit & citrus zero-proof coolers'
        }
      }
    },
    {
      id: 'kl-canopy-lounge',
      country: 'my',
      name: 'Canopy Lounge Rooftop Bar KL',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 7.6K Reviews',
      area: 'KLCC & TRX',
      landmark: 'Jalan Mayang · KLCC',
      address: '183 Jalan Mayang, KLCC, 50450 Kuala Lumpur',
      lat: 3.16069,
      lng: 101.71269,
      style: 'Lush Open-Air Twin Towers Rooftop Lounge',
      cats: ['toprated', 'rooftop'],
      photo: 'kl-canopy-lounge',
      googleRating: 4.8,
      reviewCount: 7616,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Daily 4pm–3am',
      shortHours: 'Daily · 4pm – 3am',
      signature: 'Skyline cocktails, Champagne & late-night KLCC open-air lounge sofas',
      summary: 'A massively popular open-air rooftop lounge just steps from KLCC (4.8★ from 7,600+ guests), offering up-close views of the illuminated Twin Towers, plush outdoor sofas, fruity house cocktails, and 3am late-night energy.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2181 7907',
        note: 'Call +60 3-2181 7907 to reserve front-row Twin Towers terrace sofas.'
      },
      alcohol: {
        specialties: {
          vodka: 'Fruity rooftop signature martinis, Espresso Martinis & crowd-pleasing pitcher cocktails',
          champagne: 'Champagne & sparkling bottle service under the KLCC skyline'
        },
        serves: {
          gin: 'Refreshing botanical G&Ts & berry spritzes',
          rum: 'Mojitos & tropical rooftop serves',
          whisky: 'Scotch & bourbon bottle service and classics',
          wine: 'International wines by glass & bottle',
          mocktails: 'Fresh fruit & mint zero-proof rooftop coolers'
        }
      }
    },
    {
      id: 'kl-marquis-sky-lounge',
      country: 'my',
      name: 'Marquis Sky Lounge',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Level 29 · 5am',
      area: 'KLCC & TRX',
      landmark: 'GTower Rooftop L29',
      address: 'Level 29, Rooftop GTower, 199 Jalan Tun Razak, 50450 Kuala Lumpur',
      lat: 3.15911,
      lng: 101.71996,
      style: 'Panoramic 29th-Floor KLCC Skyline Lounge',
      cats: ['toprated', 'rooftop'],
      photo: 'kl-marquis-sky-lounge',
      googleRating: 4.7,
      reviewCount: 1169,
      price: '$$$',
      avgDrink: 'RM50',
      hours: 'Tue–Thu 5pm–3am · Fri–Sun 5pm–5am · Mon Closed',
      shortHours: 'Tue–Sun · until 5am',
      signature: 'Panoramic KLCC skyline views, classic cocktails, single malts & late-night DJs',
      summary: 'Occupying the soaring 29th-floor glass rooftop of GTower along Jalan Tun Razak (4.7★ across 1,160+ reviews), Marquis blends sunset cocktails and panoramic skyline windows with one of KL\'s best late-night lounges open till 5am.',
      reservation: {
        url: 'https://eatigo.com/en/branches/3371818511921',
        platform: 'Eatigo',
        phone: '+60 11-3716 5530',
        whatsapp: '601137165530',
        note: 'Book online via Eatigo or WhatsApp +60 11-3716 5530 for window booths.'
      },
      alcohol: {
        specialties: {
          whisky: 'Single malt Scotch, Japanese whisky bottles & late-night Old Fashioneds',
          champagne: 'Celebratory Champagne & sparkling bottles overlooking KLCC'
        },
        serves: {
          gin: 'Classic G&Ts & dry Martinis',
          vodka: 'Espresso Martinis & late-night cocktails',
          wine: 'Old & New World wines by glass and bottle',
          beer: 'Cold draught & bottled beers'
        }
      }
    },
    {
      id: 'kl-suzie-wong',
      country: 'my',
      name: 'Suzie Wong',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Theatrical Lounge',
      area: 'Bukit Bintang',
      landmark: 'Wisma Lim Foo Yong',
      address: 'Ground Floor, Wisma Lim Foo Yong, 86 Jalan Raja Chulan, 50200 Kuala Lumpur',
      lat: 3.15091,
      lng: 101.70931,
      style: 'Vintage 1950s Oriental Cabaret & Cocktail Lounge',
      cats: ['toprated', 'speakeasy', 'heritage', 'listening'],
      photo: 'kl-suzie-wong',
      googleRating: 4.8,
      reviewCount: 4162,
      price: '$$$$',
      avgDrink: 'RM58',
      hours: 'Fri–Sat 7:30pm–11:30pm · Sun–Thu Closed (Weekend Dinner Party Experience)',
      shortHours: 'Fri–Sat · 7:30 – 11:30pm',
      signature: 'Oriental glamour cocktails, live burlesque/band performances & hidden noodle-stall entry',
      summary: 'KL\'s most flamboyant vintage speakeasy (4.8★ from 4,160+ guests) — now revamped into a dazzling Friday–Saturday dinner-party theatrical experience packed with crimson velvet, live cabaret, and bold Asian-spiced cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 17-226 6480',
        whatsapp: '60172266480',
        website: 'https://www.suziewong.asia/',
        note: 'Advance reservation required for Fri–Sat dinner-party shows — WhatsApp +60 17-226 6480.'
      },
      alcohol: {
        specialties: {
          gin: 'Asian-botanical & lychee-rose theatrical signature cocktails',
          champagne: 'Showtime Champagne bottles & sparkling bellinis'
        },
        serves: {
          whisky: 'Aged Scotch, Bourbon & smoky Old Fashioned twists',
          vodka: 'Glamorous Espresso & passionfruit martinis',
          wine: 'Curated red & white bottles for dinner tables',
          rum: 'Spiced oriental rum cocktails'
        }
      }
    },
    {
      id: 'kl-yaki-soul',
      country: 'my',
      name: 'Yaki Soul KL',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Late-Night Izakaya',
      area: 'Bukit Bintang',
      landmark: 'Jalan Mesui',
      address: '1 Jalan Mesui, Bukit Bintang, 50200 Kuala Lumpur',
      lat: 3.14890,
      lng: 101.70809,
      style: 'Maximalist Japanese Izakaya & Sake Highball Bar',
      cats: ['toprated', 'ginza'],
      photo: 'kl-yaki-soul',
      googleRating: 4.8,
      reviewCount: 3522,
      price: '$$$',
      avgDrink: 'RM42',
      hours: 'Daily 4pm–3am',
      shortHours: 'Daily · 4pm – 3am',
      signature: 'Junmai Daiginjo sake, Japanese whisky highballs, umeshu & charcoal sand-grilled kinki',
      summary: 'Glowing with crimson neon and timber beams off Bukit Bintang (4.8★ across 3,500+ reviews), Yaki Soul is KL\'s premier late-night Japanese izakaya bar pouring premium sake, shochu, crisp Kakubin highballs, and acoustic soul till 3am.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 12-458 1683',
        whatsapp: '60124581683',
        website: 'https://yakisoul.com/',
        note: 'WhatsApp or call +60 12-458 1683 to book counter or izakaya tables; open nightly till 3am.'
      },
      alcohol: {
        specialties: {
          sake: 'Curated Junmai Daiginjo sakes, chilled shochu, yuzu sake & artisan umeshu pours',
          whisky: 'Crisp Japanese whisky highballs (Kakubin, Toki, Hibiki) & single malts'
        },
        serves: {
          beer: 'Ice-cold Japanese Asahi & Sapporo draft beers',
          gin: 'Japanese craft gin highballs (Roku, Ki No Bi)',
          wine: 'Light pairing whites & sparkling wines',
          mocktails: 'Yuzu & Japanese green tea zero-proof refreshers'
        }
      }
    },
    {
      id: 'kl-the-deceased',
      country: 'my',
      name: 'The Deceased',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Folklore Speakeasy',
      area: 'Chinatown & Petaling St',
      landmark: 'Jalan Sultan',
      address: '55 Jalan Sultan, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14260,
      lng: 101.69848,
      style: 'Asian-Folklore Horror Speakeasy & Rooftop',
      cats: ['toprated', 'speakeasy', 'rooftop'],
      photo: 'kl-the-deceased',
      googleRating: 4.7,
      reviewCount: 255,
      price: '$$',
      avgDrink: 'RM42',
      hours: 'Daily 5:30pm–2am',
      shortHours: 'Daily · 5:30pm – 2am',
      signature: 'Theatrical Asian-folklore cocktails, smoking potions & Chinatown rooftop terrace',
      summary: 'Walk up an unassuming Jalan Sultan staircase past Taoist talismans into KL\'s most playfully macabre speakeasy (4.7★), serving theatrical smoking potions indoors plus breezy cocktails on its hidden Chinatown rooftop.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 11-6259 5355',
        whatsapp: '601162595355',
        note: 'WhatsApp +60 11-6259 5355 to book indoor booth or rooftop terrace tables.'
      },
      alcohol: {
        specialties: {
          rum: 'Theatrical smoking spiced rum & tropical-herb horror-themed house potions',
          gin: 'Chinese herbal, chrysanthemum & botanical gin signatures'
        },
        serves: {
          whisky: 'Smoked cinnamon & dark whisky sours',
          tequila: 'Fiery chili-lime agave concoctions',
          sake: 'Umeshu & Asian rice-wine infused serves',
          beer: 'Cold bottled beers & ciders'
        }
      }
    },
    {
      id: 'kl-poo-loong',
      country: 'my',
      name: 'Poo Loong & Co',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · New Chinatown Gem',
      area: 'Chinatown & Petaling St',
      landmark: '141 Jalan Petaling',
      address: '141 Jalan Petaling, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14163,
      lng: 101.69789,
      style: 'Intimate Classic & Late-Night Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'kl-poo-loong',
      googleRating: 5.0,
      reviewCount: 17,
      price: '$$$',
      avgDrink: 'RM48',
      hours: 'Sun–Thu 6pm–2am · Fri–Sat 6pm–3am',
      shortHours: 'Daily · until 3am',
      signature: 'Gula Apong Daiquiri, smoky Mezcal Bloody Mary & freshly pulled Espresso Martini',
      summary: 'A 2026 Chinatown newcomer helmed by veteran bartender Jordan Lim (5.0★), tucked steps from Penrose and PS150 — winning instant cult love for its warm timber bar, late 3am pours, and hyper-dialed modern classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 16-311 3369',
        whatsapp: '60163113369',
        note: 'WhatsApp +60 16-311 3369 to reserve counter stools; great late-night Chinatown stop till 3am.'
      },
      alcohol: {
        specialties: {
          rum: 'Sarawak Gula Apong Daiquiri & crisp classic cane-spirit cocktails',
          tequila: 'Smoky Mezcal Bloody Mary & agave highballs',
          vodka: 'Fresh-pull espresso shot Espresso Martini'
        },
        serves: {
          gin: 'Bone-dry classic Martinis & crisp sours',
          whisky: 'Late-night stirred Old Fashioneds & highballs',
          amaro: 'Classic Negronis & bitter-sweet nightcaps'
        }
      }
    },
    {
      id: 'kl-kapitan-haus',
      country: 'my',
      name: 'Kapitan Haus',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Pre-War Shophouse',
      area: 'Chinatown & Petaling St',
      landmark: 'Above Da Bao · Petaling St',
      address: '1st Floor, 145 Jalan Petaling, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14152,
      lng: 101.69790,
      style: 'Heritage Pre-War Chinatown Cocktail & Bao Bar',
      cats: ['toprated', 'heritage'],
      photo: 'kl-kapitan-haus',
      googleRating: 4.7,
      reviewCount: 73,
      price: '$$',
      avgDrink: 'RM42',
      hours: 'Mon–Thu 4pm–12am · Fri–Sun 3pm–12am',
      shortHours: 'Daily · 3pm – 12am',
      signature: 'Asam Boi Tequila, Jackfruit Pisco, Jasmine Fino Sherry & crispy bao bites',
      summary: 'Perched upstairs above Da Bao in an exposed-brick pre-war Petaling Street shophouse (4.7★), Kapitan Haus is a relaxed heritage hangout serving clever local-fruit cocktails, sherry spritzes, and killer pork baos.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 12-602 2680',
        whatsapp: '60126022680',
        note: 'WhatsApp +60 12-602 2680 to reserve tables; walk-ins welcome from mid-afternoon.'
      },
      alcohol: {
        specialties: {
          tequila: 'Asam Boi Tequila & tangy Malaysian salted-plum agave refreshers',
          cognac: 'Jackfruit Pisco & Jasmine Fino Sherry aperitivo cocktails'
        },
        serves: {
          gin: 'Local-botanical G&Ts & tea-infused gin serves',
          rum: 'Tropical fruit & spiced rum punches',
          whisky: 'Approachable highballs & sours',
          beer: 'Crisp craft & Asian lagers'
        }
      }
    },
    {
      id: 'kl-ds-wine-bar',
      country: 'my',
      name: "D's Wine Bar",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Grower Champagne',
      area: 'Chinatown & Petaling St',
      landmark: '135G Jalan Petaling',
      address: '135G Jalan Petaling, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14180,
      lng: 101.69787,
      style: 'Sommelier Grower Champagne & Artisanal Wine Bar',
      cats: ['toprated'],
      photo: 'kl-ds-wine-bar',
      googleRating: 4.9,
      reviewCount: 43,
      price: '$$$',
      avgDrink: 'RM52',
      hours: 'Tue–Thu & Sun 4:30pm–11pm · Fri–Sat 4:30pm–12am · Mon Closed',
      shortHours: 'Tue–Sun · 4:30pm – 12am',
      signature: 'Grower Champagne, Burgundy Pinot Noir, volcanic Canary Islands & artisanal wines',
      summary: 'A passionate sommelier-driven jewel on Petaling Street (4.9★) where wine lovers gather over hard-to-find Grower Champagnes, small-parcel Burgundy, and volcanic Canary Islands bottles without stiff fine-dining markups.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 12-857 6870',
        whatsapp: '60128576870',
        note: 'WhatsApp +60 12-857 6870 to reserve an intimate wine table.'
      },
      alcohol: {
        specialties: {
          wine: 'Small-production Burgundy, volcanic Canary Islands, Piedmont & artisanal Old World wines',
          champagne: 'Hand-picked Grower Champagnes, Blanc de Blancs & vintage Franciacorta'
        },
        serves: {
          amaro: 'Artisanal vermouths & wine-based aperitivos',
          cognac: 'Boutique eau-de-vie & Armagnac digestifs'
        }
      }
    },
    {
      id: 'kl-yellow-fin-horse',
      country: 'my',
      name: 'Yellow Fin Horse',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Natty Wine & Fire',
      area: 'Chinatown & Petaling St',
      landmark: 'Else Hotel 4F',
      address: '4th Floor, Else Hotel Kuala Lumpur, 145 Jalan Tun H S Lee, 50000 Kuala Lumpur',
      lat: 3.14289,
      lng: 101.69651,
      style: 'Boutique Hotel Natural Wine & Open-Fire Bar',
      cats: ['toprated', 'hotel', 'sustainable'],
      photo: 'kl-yellow-fin-horse',
      googleRating: 4.8,
      reviewCount: 277,
      price: '$$$',
      avgDrink: 'RM52',
      hours: 'Wed–Sun 6pm–12am · Mon–Tue Closed',
      shortHours: 'Wed–Sun · 6pm – 12am',
      signature: 'Low-intervention natural wines, lacto-fermented open-fire cocktails & seafood plates',
      summary: 'Set inside Chinatown\'s design-forward Else Hotel (4.8★), chef Jun Wong\'s sunlit open-fire dining bar pairs wild-fermented natural wines and pét-nats with culinary cocktails built from house ferments and hearth-charred botanicals.',
      reservation: {
        url: 'https://reservation.umai.io/en/widget/yellow-fin-horse',
        platform: 'UMAI',
        phone: '+60 18-211 0313',
        whatsapp: '60182110313',
        note: 'Reserve bar counter or dining tables online via UMAI.'
      },
      alcohol: {
        specialties: {
          wine: 'Biodynamic, skin-contact orange & low-intervention natural wines curated for open-fire dining',
          champagne: 'Artisanal pét-nats & grower sparkling wines'
        },
        serves: {
          gin: 'Lacto-fermented citrus & botanical house cocktails',
          amaro: 'Herbal aperitivo & bitter vermouth spritzes',
          whisky: 'Hearth-smoked whisky highballs',
          mocktails: 'House-fermented kombucha & zero-proof botanical infusions'
        }
      }
    },
    {
      id: 'kl-ni-kizoku',
      country: 'my',
      name: 'Ní.KIZOKU Modern Japanese Dining Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Chinatown Sake Bar',
      area: 'Chinatown & Petaling St',
      landmark: 'Jalan Sultan',
      address: '59A Jalan Sultan, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14278,
      lng: 101.69862,
      style: 'Retro-Glam Japanese Sake & Shochu Dining Bar',
      cats: ['toprated', 'ginza'],
      photo: 'kl-ni-kizoku',
      googleRating: 4.7,
      reviewCount: 546,
      price: '$$$',
      avgDrink: 'RM42',
      hours: 'Sun–Thu 12–3pm & 5:30–11pm · Fri–Sat 12–3pm & 5:30pm–12am',
      shortHours: 'Daily · until 12am',
      signature: 'Yuzu Chu-Hi, Tomato Zuke Sangria, craft sake flights & Japanese whisky highballs',
      summary: 'A velvet-and-chandelier Japanese dining bar upstairs on Jalan Sultan (4.7★ across 540+ reviews), pairing creative modern izakaya dishes with crisp shochu chu-his, artisanal umeshu, and chilled sake carafes.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-2022 3889',
        note: 'Call +60 3-2022 3889 for evening booth reservations.'
      },
      alcohol: {
        specialties: {
          sake: 'Junmai & Daiginjo sake carafes, house Yuzu Chu-Hi shochu & chilled umeshu pours',
          whisky: 'Japanese whisky highballs & single malt pours'
        },
        serves: {
          wine: 'Signature Tomato Zuke Sangria & crisp Japanese-friendly whites',
          gin: 'Japanese craft gin & yuzu tonics',
          beer: 'Cold Japanese draft beers',
          mocktails: 'Sparkling yuzu & white peach zero-proof sodas'
        }
      }
    },
    {
      id: 'kl-teetoturtle',
      country: 'my',
      name: 'TeetoTurtle',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Zero-Proof Bar',
      area: 'Chinatown & Petaling St',
      landmark: 'Jalan Hang Kasturi',
      address: '62-1 Jalan Hang Kasturi, Chinatown, 50000 Kuala Lumpur',
      lat: 3.14414,
      lng: 101.69579,
      style: 'KL\'s First 100% Zero-Proof Craft Cocktail Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'kl-teetoturtle',
      googleRating: 5.0,
      reviewCount: 8,
      price: '$$',
      avgDrink: 'RM32',
      hours: 'Tue 11:30am–8pm · Wed–Sat 11:30am–11pm · Sun 3pm–11pm · Mon Closed',
      shortHours: 'Tue–Sun · Zero-Proof',
      signature: 'Emerald Chill, Kyoto Mist, Apple Pie Sour & house Jamu / Pudina zero-proof distillates',
      summary: 'Co-created by Bar Mizukami\'s Shawn Chong above Jalan Hang Kasturi, this warm ochre-toned art gallery and sober cocktail lounge crafts serious, layered 0.0% ABV cocktails using house-built Jamu and Pudina botanical bases.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 14-621 2773',
        whatsapp: '60146212773',
        note: 'Walk-ins welcome; WhatsApp +60 14-621 2773 for evening lounge tables or private tastings.'
      },
      alcohol: {
        specialties: {
          mocktails: '100% Zero-Proof craft mixology built on house Jamu & Pudina botanical spirits (Emerald Chill, Kyoto Mist, Apple Pie Sour)'
        },
        serves: {}
      }
    },
    {
      id: 'kl-studio-fono',
      country: 'my',
      name: 'Studio Fono',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Audiophile Vinyl',
      area: 'Chinatown & Petaling St',
      landmark: 'The Zhongshan Building',
      address: 'The Zhongshan Building, 80C Jalan Rotan, Kampung Attap, 50460 Kuala Lumpur',
      lat: 3.13782,
      lng: 101.69679,
      style: 'Independent Audiophile Vinyl Listening Bar',
      cats: ['toprated', 'listening'],
      photo: 'kl-studio-fono',
      googleRating: 4.6,
      reviewCount: 65,
      price: '$$',
      avgDrink: 'RM38',
      hours: 'Wed–Thu 8pm–12am · Fri–Sat 8pm–1am · Sun–Tue Closed',
      shortHours: 'Wed–Sat · 8pm – 1am',
      signature: 'Custom rotary-mixer vinyl DJ sets, crisp highballs & Kampung Attap indie energy',
      summary: 'KL\'s cult independent listening bar tucked inside Kampung Attap\'s creative Zhongshan Building — built around warm custom speakers, an obsessive vinyl selector roster, and unfussy highballs and cold craft beers.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@fono.kl',
        instagramUrl: 'https://www.instagram.com/fono.kl/',
        note: 'Walk-ins welcome — check @fono.kl on Instagram for weekly vinyl selector lineups & live sets.'
      },
      alcohol: {
        specialties: {
          whisky: 'Crisp highballs & late-night listening-room pours',
          beer: 'Cold craft cans & indie-scene lagers'
        },
        serves: {
          gin: 'Clean G&Ts & citrus highballs',
          rum: 'Dark & Stormy and tropical coolers',
          wine: 'Approachable natural & house wines'
        }
      }
    },
    {
      id: 'kl-aviary-bar',
      country: 'my',
      name: 'Aviary Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Jungle Bird Birthplace',
      area: 'Chow Kit & KL Sentral',
      landmark: 'Hilton Kuala Lumpur',
      address: 'Lobby Level, Hilton Kuala Lumpur, 3 Jalan Stesen Sentral, 50470 Kuala Lumpur',
      lat: 3.13522,
      lng: 101.68610,
      style: 'Historic Birthplace of the Jungle Bird Cocktail',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'kl-aviary-bar',
      googleRating: 4.7,
      reviewCount: 37,
      price: '$$$',
      avgDrink: 'RM52',
      hours: 'Daily 5pm–12am',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'Original 1978 Jungle Bird cocktail served in a signature ceramic bird vessel',
      summary: 'Cocktail history lives here: invented in the 1970s at the original KL Hilton Aviary Bar, Malaysia\'s world-famous Jungle Bird (dark rum, Campari, pineapple & lime) is still poured with golden-age hotel glamour at KL Sentral.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 19-228 1253',
        whatsapp: '60192281253',
        website: 'https://www.hilton.com/en/hotels/kulhihi-hilton-kuala-lumpur/dining/',
        note: 'Call or WhatsApp +60 19-228 1253 to reserve lounge seating at Hilton KL.'
      },
      alcohol: {
        specialties: {
          rum: 'The Original 1970s Kuala Lumpur Jungle Bird & modern aged-rum Jungle Bird variations',
          amaro: 'Campari & bittersweet heritage hotel aperitifs'
        },
        serves: {
          whisky: 'Classic hotel single malts, Old Fashioneds & highballs',
          gin: 'Classic dry Martinis & botanical G&Ts',
          champagne: 'Champagne by glass & bottle',
          wine: 'International five-star hotel wine list',
          mocktails: 'Zero-proof Virgin Jungle Bird & tropical hotel coolers'
        }
      }
    },
    {
      id: 'kl-kiku',
      country: 'my',
      name: 'Kiku',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Japanese Jazz Kissa',
      area: 'Chow Kit & KL Sentral',
      landmark: 'Yap Ah Shak House 3F',
      address: 'Third Floor, Yap Ah Shak House, 17 Jalan Yap Ah Shak, Chow Kit, 50300 Kuala Lumpur',
      lat: 3.15778,
      lng: 101.70055,
      style: 'Japanese Jazzu Kissa Vinyl Listening & Sake Bar',
      cats: ['toprated', 'listening', 'ginza'],
      photo: 'kl-kiku',
      googleRating: 4.7,
      reviewCount: 163,
      price: '$$$',
      avgDrink: 'RM46',
      hours: 'Tue–Thu & Sun 12pm–10pm · Fri–Sat 12pm–11pm · Mon Closed',
      shortHours: 'Tue–Sun · Jazz & Vinyl',
      signature: 'Takeshi\'s Cooler, Japanese jazz vinyl wall, sake cocktails & artisan highballs',
      summary: 'A jewel-toned Japanese *jazzu kissa* on the third floor of Chow Kit\'s Yap Ah Shak House (4.7★), where glowing marble counters, 1,000+ jazz records, and velvety sake-and-whisky cocktails create pure Tokyo serenity.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 18-268 0656',
        whatsapp: '60182680656',
        note: 'WhatsApp +60 18-268 0656 to book bar seats in front of the audiophile speakers.'
      },
      alcohol: {
        specialties: {
          sake: 'Takeshi\'s Cooler, chilled Junmai sake pours & yuzu-umeshu Japanese cocktails',
          whisky: 'Hand-carved ice Japanese whisky highballs & quiet jazz-room drams'
        },
        serves: {
          gin: 'Japanese craft gin Martinis & matcha-botanical serves',
          wine: 'Curated boutique bottles & glass pours',
          mocktails: 'Artisanal Japanese tea & yuzu zero-proof mocktails'
        }
      }
    },
    {
      id: 'kl-up-kl',
      country: 'my',
      name: 'UP KL',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · The Row Natural Wine',
      area: 'Chow Kit & KL Sentral',
      landmark: 'The Row · Jalan Doraisamy',
      address: '40A Jalan Doraisamy, The Row, Chow Kit, 50300 Kuala Lumpur',
      lat: 3.15794,
      lng: 101.69952,
      style: 'Heritage-Row Natural Wine & Turkish Mezze Bar',
      cats: ['toprated', 'heritage', 'sustainable'],
      photo: 'kl-up-kl',
      googleRating: 4.8,
      reviewCount: 204,
      price: '$$$',
      avgDrink: 'RM45',
      hours: 'Tue–Thu 5pm–11:30pm · Fri–Sun 1pm–12am · Mon Closed',
      shortHours: 'Tue–Sun · until 12am',
      signature: 'Global natural & orange wines, sparkling teas & Istanbul mezze plates',
      summary: 'Set upstairs along Chow Kit\'s historic 1940s shophouse strip The Row (4.8★ across 200+ reviews), UP KL pairs an adventurous wall of global natural reds, skin-contact orange wines, and pét-nats with vibrant Turkish mezze.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 14-636 0401',
        whatsapp: '60146360401',
        note: 'WhatsApp +60 14-636 0401 to snag the coveted Jalan Doraisamy window seats.'
      },
      alcohol: {
        specialties: {
          wine: 'Organic, biodynamic & skin-contact orange wines, chillable natural reds & crisp whites from around the globe',
          champagne: 'Natural sparkling wines & artisanal pét-nats'
        },
        serves: {
          beer: 'Small-batch craft beers',
          amaro: 'Mediterranean aperitivo spritzes',
          mocktails: 'Non-alcoholic sparkling teas for zero-proof wine-style sipping'
        }
      }
    },
    {
      id: 'kl-dissolved-solids',
      country: 'my',
      name: 'Dissolved Solids',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Coffee & Vermouth Lab',
      area: 'Bangsar & Damansara',
      landmark: 'Damansara Kim',
      address: '43-1 Jalan SS 20/11, Damansara Kim, 47400 Petaling Jaya (Greater KL)',
      lat: 3.13459,
      lng: 101.62730,
      style: 'Experimental Coffee-Cocktail & Vermouth Lab',
      cats: ['toprated', 'sustainable'],
      photo: 'kl-dissolved-solids',
      googleRating: 4.8,
      reviewCount: 297,
      price: '$$$',
      avgDrink: 'RM46',
      hours: 'Tue–Thu 3pm–12am · Fri–Sun 3pm–1am · Mon Closed',
      shortHours: 'Tue–Sun · 3pm – 1am',
      signature: 'Clarified specialty-coffee cocktails, house-made vermouths & precision Martinis',
      summary: 'Honoured in Tatler Best 20 Malaysia 2026 (4.8★ across nearly 300 reviews), Dissolved Solids bridges specialty coffee science and cocktail alchemy — crafting crystal-clear coffee spirits, house vermouths, and sculptural Martinis.',
      reservation: {
        url: null,
        platform: null,
        website: 'https://dissolvedsolids.co/',
        note: 'Check dissolvedsolids.co for WhatsApp booking link and seasonal experimental tasting flights.'
      },
      alcohol: {
        specialties: {
          vodka: 'Clarified single-origin coffee Espresso Martinis & experimental cold-extraction spirits',
          amaro: 'House-infused artisanal vermouths, bitter aperitivos & coffee Negronis',
          gin: 'Silky botanical Martinis & clarified citrus-coffee gin signatures'
        },
        serves: {
          whisky: 'Coffee-washed & roasted-grain whisky signatures',
          rum: 'Cacao & cascara rum infusions',
          mocktails: 'Precision zero-proof specialty coffee & botanical mocktails'
        }
      }
    },
    {
      id: 'kl-basic-wine-store',
      country: 'my',
      name: 'Basic Wine Store',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Low-Intervention Wine',
      area: 'Bangsar & Damansara',
      landmark: 'Arcoris Mont Kiara',
      address: 'Lot 13A, Ground Floor, Arcoris, 10 Jalan Kiara, Mont Kiara, 50480 Kuala Lumpur',
      lat: 3.16785,
      lng: 101.65183,
      style: 'Boutique Low-Intervention Wine Bar & Bottle Shop',
      cats: ['toprated', 'sustainable'],
      photo: 'kl-basic-wine-store',
      googleRating: 4.7,
      reviewCount: 96,
      price: '$$$',
      avgDrink: 'RM44',
      hours: 'Wed–Thu 5:30–11pm · Fri 1pm–12am · Sat 11am–12am · Sun 11am–11pm · Mon–Tue Closed',
      shortHours: 'Wed–Sun · until 12am',
      signature: 'Small-batch natural wines, skin-contact pours, grower fizz & weekend wine tastings',
      summary: 'A warm timber-lined neighborhood wine sanctuary in Arcoris Mont Kiara (4.7★), featured in Tatler\'s hottest wine bars for its unintimidating staff, rotating small-batch Corevino bottles, and laid-back al-fresco tables.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@basicwinestore',
        instagramUrl: 'https://www.instagram.com/basicwinestore/',
        note: 'Walk-ins welcome indoors & outdoors; DM @basicwinestore on Instagram for group tables or tasting nights.'
      },
      alcohol: {
        specialties: {
          wine: 'Small-batch European & Australian low-intervention, biodynamic, orange & natural wines by glass or retail bottle',
          champagne: 'Grower Champagne, Crémant & lively pét-nats'
        },
        serves: {
          amaro: 'Small-batch vermouths & aperitivo spritzes',
          beer: 'Curated artisanal craft cans'
        }
      }
    },
    {
      id: 'kl-tap-room-bamboo-hills',
      country: 'my',
      name: 'Tap Room Bamboo Hills',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 4.2K Reviews · Craft Beer',
      area: 'Chow Kit & KL Sentral',
      landmark: 'Bamboo Hills · Segambut',
      address: 'Lot P10, Bamboo Hills, Off Lebuhraya DUKE, Taman Bamboo, 51200 Kuala Lumpur',
      lat: 3.19375,
      lng: 101.67426,
      style: 'Glasshouse Craft Beer Taproom & Microbrewery Bar',
      cats: ['toprated'],
      photo: 'kl-tap-room-bamboo-hills',
      googleRating: 4.7,
      reviewCount: 4206,
      price: '$$',
      avgDrink: 'RM34',
      hours: 'Sun–Thu 11am–12am · Fri–Sat 11am–1am',
      shortHours: 'Daily · 11am – 1am',
      signature: 'PaperKite Malaysian craft beers on tap, tasting flights & 72-hour sourdough pizza',
      summary: 'Set inside a soaring glasshouse surrounded by lush Bamboo Hills greenery (4.7★ across 4,200+ reviews), Tap Room is the flagship home of Malaysian craft brewer PaperKite with crisp fresh-pour taps and wood-fired Neapolitan pizza.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 12-942 8525',
        whatsapp: '60129428525',
        note: 'WhatsApp or call +60 12-942 8525 for weekend glasshouse tables; huge space welcomes walk-ins.'
      },
      alcohol: {
        specialties: {
          beer: 'Fresh-tapped Malaysian PaperKite craft beers (Copper Ale, Pale Ale, IPA, Hoppy Lager), guest microbrews & tasting paddles'
        },
        serves: {
          gin: 'Crisp G&Ts & botanical taproom highballs',
          wine: 'Approachable wines by the glass',
          whisky: 'Highballs & pub-classic pours',
          mocktails: 'House citrus coolers & zero-proof sodas'
        }
      }
    },
    {
      id: 'kl-ales-and-lagers',
      country: 'my',
      name: 'Ales & Lagers',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Hidden Beer Bar',
      area: 'Chow Kit & KL Sentral',
      landmark: 'Publika · Solaris Dutamas',
      address: 'D5-G4-3, Publika Shopping Gallery, 1 Jalan Dutamas 1, Solaris Dutamas, 50480 Kuala Lumpur',
      lat: 3.17119,
      lng: 101.66585,
      style: 'Hidden Craft Beer Bottle Shop & Taproom',
      cats: ['toprated', 'speakeasy'],
      photo: 'kl-ales-and-lagers',
      googleRating: 4.6,
      reviewCount: 198,
      price: '$$',
      avgDrink: 'RM26',
      hours: 'Daily 3pm–10pm',
      shortHours: 'Daily · 3pm – 10pm',
      signature: 'Rotating Modern Madness craft taps & 100+ global rare craft bottles (Garage Project, BrewDog)',
      summary: 'KL\'s best-kept craft beer secret hidden upstairs inside Publika\'s D5 block (4.6★) — stocked floor-to-ceiling with rare New Zealand, Belgian, American, and local Modern Madness IPAs, stouts, and sours at bottle-shop prices.',
      reservation: {
        url: null,
        platform: null,
        phone: '+60 3-6419 0328',
        website: 'https://alesnlagers.beepit.com/',
        note: 'Walk-ins welcome daily 3pm–10pm; call +60 3-6419 0328 to check today\'s rotating tap list.'
      },
      alcohol: {
        specialties: {
          beer: 'Rotating local Modern Madness draft taps & 100+ rare global craft IPAs, hazy ales, Belgian quads, stouts & fruit ciders'
        },
        serves: {}
      }
    }
  ],

  presets: {
    'tp-icons': {
      country: 'sg',
      title: 'Tanjong Pagar & Duxton',
      subtitle: '6 stops · Jigger & Pony to Sago House',
      stops: ['jigger-and-pony', 'bop', 'the-elephant-room', 'side-door', 'cat-bite-club', 'sago-house']
    },
    'amoy-river': {
      country: 'sg',
      title: 'Amoy St to Boat Quay',
      subtitle: '5 stops · Native, Fura & Offtrack',
      stops: ['native', 'stay-gold-flamingo', 'fura', 'offtrack', '28-hongkong-street']
    },
    'grand-hotels': {
      country: 'sg',
      title: 'Grand Hotels & Bugis',
      subtitle: '5 stops · ATLAS, Nutmeg & Clove, MO Bar',
      stops: ['atlas', 'nutmeg-and-clove', 'last-word', 'mo-bar', 'republic']
    },
    'champagne-whisky': {
      country: 'sg',
      title: 'Champagne & Whisky Trail',
      subtitle: '5 stops · Convivial, Emerald Room to ATLAS',
      stops: ['convivial', 'the-emerald-room', 'shako-ba', 'the-auld-alliance', 'atlas']
    },
    'kl-chinatown-icons': {
      country: 'my',
      title: 'Chinatown & Petaling St Icons',
      subtitle: '5 stops · Penrose, PS150, Cabinet 8 to Lavantha',
      stops: ['kl-penrose', 'kl-ps150', 'kl-poo-loong', 'kl-cabinet-8', 'kl-lavantha']
    },
    'kl-bangsar-damansara': {
      country: 'my',
      title: 'Bangsar & Damansara 50 Best',
      subtitle: '5 stops · Three X Co, Coley, Bar Gaya to Reka',
      stops: ['kl-three-x-co', 'kl-bar-gaya', 'kl-coley', 'kl-reka-bar', 'kl-junglebird']
    },
    'kl-klcc-trx-skyline': {
      country: 'my',
      title: 'KLCC & TRX Skyline Trail',
      subtitle: '5 stops · Bar Trigona, Fuego, SANTAI to Four Siblings',
      stops: ['kl-bar-trigona', 'kl-fuego-troika', 'kl-santai-ruma', 'kl-four-siblings', 'kl-cacao-mixology']
    },
    'kl-whisky-wine-vinyl': {
      country: 'my',
      title: 'Whisky, Champagne & Vinyl',
      subtitle: '5 stops · Luna, Whisky House, Frank\'s to Kiku',
      stops: ['kl-luna-champagne', 'kl-whisky-house', 'kl-the-whisky-bar', 'kl-franks-bar', 'kl-kiku']
    },
    'sh-ffc-icons': {
      country: 'sh',
      title: 'French Concession 50 Best',
      subtitle: '5 stops · Speak Low, COA, Bar Leone to Pony Up',
      stops: ['sh-speak-low', 'sh-coa', 'sh-bar-leone', 'sh-penicillin', 'sh-pony-up']
    },
    'sh-jingan-craft': {
      country: 'sh',
      title: "Jing'an Speakeasy & Malt",
      subtitle: '5 stops · Laizhou, J. Boroski, Barules to Oji',
      stops: ['sh-laizhou-bar', 'sh-j-boroski', 'sh-bar-blanc', 'sh-barules', 'sh-oji']
    },
    'sh-bund-skyline': {
      country: 'sh',
      title: 'The Bund Rooftop Trail',
      subtitle: '5 stops · Long Bar, Skyline Dome, Captain to Sir Elly\'s',
      stops: ['sh-long-bar', 'sh-skyline-dome', 'sh-the-captain', 'sh-roof-edition', 'sh-sir-ellys']
    },
    'sh-whisky-wine': {
      country: 'sh',
      title: 'Whisky, Wine & Vinyl Trail',
      subtitle: '5 stops · Just Grapes, Constellation, Root Down to Suzu',
      stops: ['sh-just-grapes', 'sh-constellation', 'sh-root-down', 'sh-laizhou-bar', 'sh-suzu-bar']
    }
  },

  areaCoords: {
    'Tanjong Pagar': [1.2775, 103.8438],
    'Amoy Street': [1.2808, 103.8473],
    'Duxton Hill': [1.2793, 103.8418],
    'Bugis & Purvis St': [1.2962, 103.8552],
    'Boat Quay': [1.2877, 103.8471],
    'Marina Bay': [1.2870, 103.8598],
    'Orchard': [1.3072, 103.8294],
    'River Valley': [1.2937, 103.8390],
    'Chinatown & Petaling St': [3.1425, 101.6980],
    'KLCC & TRX': [3.1530, 101.7160],
    'Bukit Bintang': [3.1470, 101.7095],
    'Bangsar & Damansara': [3.1410, 101.6660],
    'Chow Kit & KL Sentral': [3.1578, 101.7000],
    'Former French Concession': [31.2165, 121.4510],
    'Xintiandi & Fuxing Park': [31.2190, 121.4650],
    "Jing'an": [31.2255, 121.4480],
    'The Bund': [31.2375, 121.4855],
    'Lujiazui & West Bund': [31.2385, 121.4968]
  }
};
