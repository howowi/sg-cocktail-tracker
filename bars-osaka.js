// Curated Osaka Bars Directory (2026) — Modular extension for window.SG_BARS_DATA
// 50 active Central Osaka bars: 7 active the50.com bars (#70 Bar Nayuta, #72 Craftroom + 5 Discovery)
// + 43 Central Osaka 4.6★–5.0★ Google Maps bars across 7 areas & all 12 alcohol categories.
// Show Map uses OpenFreeMap (OpenStreetMap vector tiles); navigation & embeds use Google Maps.

(function () {
  const DATA = window.SG_BARS_DATA;
  if (!DATA) return;

  DATA.countries.osa = {
    id: 'osa',
    name: 'Osaka',
    dropdownTitle: 'Osaka, Japan',
    dropdownSub: 'Umeda, Kitashinchi & Minami',
    shortLabel: 'Osaka',
    brandText: 'osa50',
    city: 'Osaka',
    regionLabel: 'Central Osaka',
    searchPlaceholder: 'Anywhere in Osaka',
    crawlSearchPlaceholder: 'Search Osaka bars to add...',
    addressPlaceholder: 'Street address in Osaka',
    currency: '¥',
    defaultAvgDrink: '¥1,900',
    phonePlaceholder: 'Phone (optional, +81 6 ...)',
    defaultPhoto: 'osa-bar-nayuta',
    defaultCrawl: ['osa-craftroom', 'osa-bar-k', 'osa-bar-kadom', 'osa-bar-juniper'],
    presetIds: [
      'osa-kitashinchi-icons',
      'osa-minami-speakeasy',
      'osa-luxury-mixology',
      'osa-whisky-vinyl-namba'
    ],
    navProvider: 'google',
    navName: 'Google Maps',
    map: {
      engine: 'openfreemap',
      providerLabel: 'OpenFreeMap (OpenStreetMap)',
      providerDesc: 'Interactive Osaka map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, Light & Night styles, and live GPS. Walking directions and place links open natively in Google Maps.',
      center: [34.6855, 135.5005],
      zoom: 13,
      minZoom: 10,
      maxZoom: 18,
      bounds: [[34.58, 135.38], [34.77, 135.62]],
      focusViews: [
        { key: 'all', label: 'Central Osaka', view: [34.6855, 135.5005, 13] },
        { key: 'kita', label: 'Umeda & Kitashinchi', view: [34.6975, 135.4968, 16] },
        { key: 'kitahama', label: 'Kitahama & Honmachi', view: [34.6865, 135.5025, 15] },
        { key: 'shinsaibashi', label: 'Shinsaibashi & Amemura', view: [34.6725, 135.5015, 16] },
        { key: 'namba', label: 'Dotonbori & Namba', view: [34.6682, 135.5022, 16] }
      ]
    },
    areas: [
      'Kitashinchi & Dojima',
      'Umeda, Nakazakicho & Fukushima',
      'Kitahama & Honmachi',
      'Shinsaibashi',
      'Amerikamura & Horie',
      'Dotonbori & Namba',
      'Osaka Castle & Tennoji'
    ]
  };

  DATA.officialBars.push(
    // ==================== TIER 1 & TIER 2: ALL 7 ACTIVE THE50.COM OSAKA BARS ====================
    {
      id: 'osa-bar-nayuta',
      country: 'osa',
      name: 'Bar Nayuta',
      source: 'the50',
      worldRank: null,
      asiaRank: 70,
      ribbon: 'Best in Osaka · Asia #70',
      area: 'Amerikamura & Horie',
      landmark: 'Nishi-Shinsaibashi · Mario Bldg 5F/4F',
      address: 'Mario Bldg 5F/4F, 1-6-17 Nishi-Shinsaibashi, Chuo-ku, Osaka 542-0086, Japan (大阪府大阪市中央区西心斎橋1-6-17 マリオビル 5F/4F)',
      lat: 34.67197,
      lng: 135.49838,
      style: 'No-Menu Bespoke Speakeasy & Japanese Spirits Room',
      cats: ['top50', 'world', 'speakeasy', 'toprated'],
      photo: 'osa-bar-nayuta',
      googleRating: 4.6,
      reviewCount: 1532,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Daily 5:00 PM–3:00 AM (L.O. 2:30 AM)',
      shortHours: 'Daily · 5pm – 3am',
      signature: 'No-menu bespoke creations with house-infused botanical spirits, smoked teas, homemade bitters & 4F Japanese craft spirits pours',
      summary: 'Best Bar in Osaka on Asia\'s 50 Best Bars 2026 (#70), hidden behind an unmarked occult-symbol door on Mario Bldg 5F with Hiroyasu Nakayama\'s bespoke no-menu cocktails and an intimate 4F Japanese spirits room.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bar-Nayuta.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6210-3615',
        instagram: '@barnayuta',
        instagramUrl: 'https://www.instagram.com/barnayuta/',
        website: 'https://bar-nayuta.com/en/',
        note: 'Walk-in only (no reservations). Look for the occult symbol door on Mario Bldg 5F (plus 4F Japanese spirits room); smoking allowed; check IG @barnayuta for irregular holidays.'
      },
      alcohol: {
        specialties: {
          gin: 'House-infused botanical craft gins (Ki No Bi, Roku, Sakurao), bespoke martinis & aromatic gin sours',
          amaro: 'Small-batch house bitters, herbal liqueurs, Chartreuse & custom amaro digestif builds',
          sake: 'Dedicated 4F room pouring artisanal nihonshu, honkaku shochu, awamori & yuzu spirits',
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Chichibu), smoky Islay drams & bespoke whisky sours'
        },
        serves: {
          rum: 'Aged Caribbean & Japanese craft rums in bespoke stirred or tropical builds',
          tequila: 'Blanco & reposado agave spirits and smoky mezcal riffs',
          cognac: 'Fine VSOP/XO Cognac, Calvados & eau-de-vie classics',
          vodka: 'Crisp tea-infused vodka cocktails & espresso-martini riffs',
          mocktails: 'Custom no-menu zero-proof botanical infusions & fresh fruit mocktails'
        }
      }
    },
    {
      id: 'osa-craftroom',
      country: 'osa',
      name: 'Craftroom',
      source: 'the50',
      worldRank: null,
      asiaRank: 72,
      ribbon: 'Asia #72 · Counter Craft',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Umeda · Osaka Ekimae Daiichi Bldg B2F',
      address: 'Osaka Ekimae Daiichi Bldg B2-70, 1-3-1 Umeda, Kita-ku, Osaka 530-0001, Japan (大阪府大阪市北区梅田1-3-1 大阪駅前第1ビル B2-70)',
      lat: 34.69849,
      lng: 135.49704,
      style: 'Subterranean 10-Seat Craft Cocktail Counter',
      cats: ['top50', 'world', 'speakeasy', 'ginza'],
      photo: 'osa-craftroom',
      googleRating: 4.4,
      reviewCount: 226,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Daily 4:00 PM–12:00 AM (check IG for irregular holidays)',
      shortHours: 'Daily · 4pm – 12am',
      signature: 'Ryu Fujii\'s seasonal fruit signatures, ultra-clean Martini & Grasshopper, serious zero-proof serves & monthly savory pies',
      summary: 'Three-time Asia\'s 50 Best honoree (#72 in 2026) tucked into a retro Showa-era basement arcade in Umeda, where bartender Ryu Fujii crafts razor-balanced seasonal cocktails, mocktails, and flaky monthly pies.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Craftroom.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6341-8601',
        instagram: '@craftroom.jpn',
        instagramUrl: 'https://www.instagram.com/craftroom.jpn/',
        website: 'https://craft-room.jp/',
        note: 'Walk-in or phone enquiry (+81 6-6341-8601). Tiny 6-seat counter + 4-seat table in Osaka Ekimae Daiichi Bldg B2F; arrive near 4pm opening; smoking allowed; check IG for irregular holidays.'
      },
      alcohol: {
        specialties: {
          gin: 'Precision dry martinis, Japanese craft gin highballs & seasonal botanical signatures',
          whisky: 'Japanese & Scottish single malts, classic Old Fashioneds & high-clarity whisky highballs',
          mocktails: 'Thoughtfully layered seasonal zero-proof cocktails crafted with fresh herbs & fruit distillates'
        },
        serves: {
          rum: 'Crisp Daiquiris & aged rum digestifs',
          cognac: 'Sidecars, Brandy Alexanders & neat French brandies',
          amaro: 'Negronis, vermouth serves & bittersweet aperitivo cocktails',
          sake: 'Selected craft shochu, umeshu & sake-accented seasonal builds'
        }
      }
    },
    {
      id: 'osa-bar-shiki',
      country: 'osa',
      name: 'Bar Shiki (BAR 識)',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Infused Craft',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Marshal Bldg 2F',
      address: 'Marshal Bldg 2F, 1-17-4 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-17-4 マーシャルビル 2F)',
      lat: 34.67327,
      lng: 135.50336,
      style: '50 Best Discovery Botanical Infusion Cocktail Bar',
      cats: ['top50', 'ginza', 'speakeasy', 'toprated'],
      photo: 'osa-bar-shiki',
      googleRating: 4.7,
      reviewCount: 311,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon–Sat 7:00 PM–3:30 AM · Sun 7:00 PM–11:30 PM',
      shortHours: 'Daily · 7pm – 3:30am',
      signature: 'Mellow Gin & Tonic, wall of house-steeped tea/herb/spice infusions & bespoke seasonal fruit cocktails',
      summary: '50 Best Discovery craft cocktail bar (BAR 識) by Keisuke Nakaichi on Marshal Bldg 2F — distinct from the nearby sake-only SAKE BAR SHIKI — renowned for its backlit wall of botanical infusions and signature Mellow Gin & Tonic.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bar-Shiki.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6125-5015',
        instagram: '@bar_shiki',
        instagramUrl: 'https://www.instagram.com/bar_shiki/',
        note: 'Phone reservation (+81 6-6125-5015) or early walk-in. 50 Best Discovery craft cocktail bar (BAR 識) on Marshal Bldg 2F directly above BEER BAK STOP — distinct from sake-only SAKE BAR SHIKI on Suo-machi. Cards accepted; smoking allowed; check IG for irregular holidays.'
      },
      alcohol: {
        specialties: {
          gin: 'Signature Mellow Gin & Tonic, house-steeped botanical gins & precision martinis',
          amaro: 'Custom herbal/spice spirit infusions, Negroni variations & Italian amaro serves',
          whisky: 'Japanese single malts (Yamazaki, Hakushu), Scotch & smoked whisky cocktails'
        },
        serves: {
          sake: 'Aromatic craft shochu & tea-infused Japanese spirits',
          rum: 'Spiced & aged rum infusions and classic daiquiris',
          cognac: 'Fine Cognac, Calvados & fruit-brandy digestifs',
          tequila: 'Botanical-infused agave & smoky mezcal serves',
          vodka: 'Tea- and citrus-infused vodka martinis & espresso cocktails',
          mocktails: 'Bespoke non-alcoholic botanical tea & fresh-fruit infusions'
        }
      }
    },
    {
      id: 'osa-bible-club-osaka',
      country: 'osa',
      name: 'Bible Club Osaka',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Prohibition Cellar',
      area: 'Shinsaibashi',
      landmark: 'Shinsaibashi · Beyondcool Bldg B1F',
      address: 'Beyondcool Bldg B1F, 2-1-11 Shinsaibashisuji, Chuo-ku, Osaka 542-0085, Japan (大阪府大阪市中央区心斎橋筋2-1-11 Beyondcoolビル B1F)',
      lat: 34.67114,
      lng: 135.50200,
      style: '1920s Prohibition Speakeasy & Antique Spirits Salon',
      cats: ['top50', 'speakeasy', 'heritage', 'toprated'],
      photo: 'osa-bible-club-osaka',
      googleRating: 4.6,
      reviewCount: 797,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 6:00 PM–1:00 AM (L.O. 12:30 AM; check IG for Wed/irregular holidays)',
      shortHours: 'Daily · 6pm – 1am',
      signature: 'Pre-Prohibition classics in authentic 1900s cut crystal, rare vintage bourbon/rye & antique Old Fashioneds',
      summary: 'A 50 Best Discovery Prohibition-era basement hideaway — sister to Portland\'s famed Bible Club — pouring golden-age cocktails in century-old glassware alongside rare American bourbons, ryes, and vintage spirits.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bible-Club-Osaka.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-4708-1238',
        instagram: '@bibleclubosaka',
        instagramUrl: 'https://www.instagram.com/bibleclubosaka/',
        website: 'https://bibleclubosaka.jp/en/',
        note: 'Walk-in or phone reservation (+81 6-4708-1238). 38 seats in basement speakeasy; ¥800 cover charge (no service charge); smoking & cigars allowed; check IG for Wed/irregular holidays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare vintage bourbon, high-rye American whiskey, Japanese malts, Old Fashioneds & Sazeracs',
          cognac: 'Pre-Prohibition Brandy Crusta, Vieux Carré & aged Cognac and Armagnac pours',
          rum: 'Aged dark Caribbean rums, El Presidente & Prohibition-era daiquiris'
        },
        serves: {
          gin: 'Classic Bee\'s Knees, Last Word, Aviation & vintage dry gin martinis',
          amaro: 'Negronis, Boulevardiers, absinthe rinses & heritage herbal bitters',
          tequila: 'Small-batch reposado & añejo agave classics',
          champagne: 'Classic Champagne cocktails & celebratory brut pours'
        }
      }
    },
    {
      id: 'osa-bar-hiramatsu',
      country: 'osa',
      name: 'Bar Hiramatsu',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Umeda Classic',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Umeda · HERBIS PLAZA 2F',
      address: 'HERBIS PLAZA 2F, 2-5-25 Umeda, Kita-ku, Osaka 530-0001, Japan (大阪府大阪市北区梅田2-5-25 ハービスPLAZA 2F)',
      lat: 34.69818,
      lng: 135.49176,
      style: '50 Best Discovery Classic Japanese Cocktail Salon',
      cats: ['top50', 'ginza', 'heritage', 'toprated'],
      photo: 'osa-bar-hiramatsu',
      googleRating: 4.6,
      reviewCount: 171,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 4:00 PM–11:30 PM (L.O. 11:00 PM)',
      shortHours: 'Daily · 4pm – 11:30pm',
      signature: 'Seasonal fresh-fruit champagne cocktails, Gimlet, Sidecar & impeccably stirred Ginza-school classics',
      summary: 'A serene 50 Best Discovery bastion of formal Japanese bartending tucked inside HERBIS PLAZA 2F, celebrated for white-jacket precision, afternoon 4pm openings, seasonal Japanese fruit cocktails, and timeless single malts.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bar-Hiramatsu.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6456-4774',
        note: 'Phone reservations accepted (+81 6-6456-4774); walk-ins welcome. 20 seats inside HERBIS PLAZA 2F; ¥800 cover charge; non-smoking; adults only.'
      },
      alcohol: {
        specialties: {
          gin: 'Silky dry martinis, fresh-pressed Gimlets & classic white-jacket gin serves',
          whisky: 'Curated Japanese single malts (Yamazaki, Hakushu, Hibiki) & classic Speyside Scotch',
          cognac: 'Immaculate Sidecars, fine XO Cognac, Calvados & aged fruit eaux-de-vie'
        },
        serves: {
          champagne: 'Fresh Japanese seasonal fruit Bellinis, Peach & Strawberry Champagne cocktails',
          wine: 'Refined French & European wines by the glass',
          rum: 'Crisp Daiquiris & aged rum nightcaps',
          amaro: 'Classic Negronis, vermouth aperitifs & digestifs',
          vodka: 'Chilled vodka martinis, Salty Dogs & seasonal citrus vodka cocktails',
          mocktails: 'Fresh seasonal fruit virgin cocktails crafted to order'
        }
      }
    },
    {
      id: 'osa-bar-k',
      country: 'osa',
      name: 'Bar K',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Est. 1988 Legend',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Koyo Bldg B1F',
      address: 'Koyo Bldg B1F, 1-3-3 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-3-3 好陽ビル B1F)',
      lat: 34.69720,
      lng: 135.49682,
      style: 'Historic 1988 Kitashinchi Counter & Vinyl Jazz Legend',
      cats: ['top50', 'ginza', 'heritage', 'listening'],
      photo: 'osa-bar-k',
      googleRating: 4.5,
      reviewCount: 264,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Mon–Sat 6:00 PM–12:00 AM · Sun & Public Holidays Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Cuban Grand Prix Mojito, homemade lime-cordial Gimlet, Irish Coffee & rare Islay single malts over vacuum-tube vinyl jazz',
      summary: 'A revered 50 Best Discovery and Tabelog Top 100 Kitashinchi institution founded in 1988, where veteran craftsmen pour historic Mojitos, homemade-cordial Gimlets, and Islay malts to warm vacuum-tube jazz records.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bar-K.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6343-1167',
        website: 'https://bar-k.jp/',
        note: 'Walk-in or call ahead to check seats (+81 6-6343-1167). Intimate historic Kitashinchi basement counter (Koyo Bldg B1F, directly below Bar KADOM); closed Sundays & public holidays; smoking allowed.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep Islay & Speyside single malt Scotch library, Japanese malts & signature Irish Coffee',
          rum: 'Legendary Cuban Grand Prix Mojito & aged Havana/Caribbean rum classics',
          gin: 'House-made lime-cordial Gimlet & razor-crisp classic martinis'
        },
        serves: {
          cognac: 'Vintage Cognac, Armagnac & Sidecars',
          amaro: 'Classic vermouth martinis, Negronis & European herbal digestifs',
          champagne: 'Classic Champagne pours & celebratory aperitifs',
          wine: 'Select cellar red & white pours',
          vodka: 'Classic Moscow Mules, Bloody Marys & crisp vodka martinis'
        }
      }
    },
    {
      id: 'osa-bar-juniper',
      country: 'osa',
      name: 'Bar Juniper',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Craft Gin Pioneer',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · NJ Bldg 1F',
      address: 'NJ Bldg 1F, 1-4-4 Dojima, Kita-ku, Osaka 530-0003, Japan (大阪府大阪市北区堂島1-4-4 NJビル 1F)',
      lat: 34.69603,
      lng: 135.49815,
      style: '50 Best Discovery Craft Gin Apothecary',
      cats: ['top50', 'ginza', 'speakeasy'],
      photo: 'osa-bar-juniper',
      googleRating: 4.4,
      reviewCount: 288,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Thu & Sat 5:00 PM–2:00 AM · Fri 5:00 PM–3:00 AM · Sun 5:00 PM–1:00 AM (1st Tue Closed)',
      shortHours: 'Daily · 5pm – 2am',
      signature: '100+ Japanese & global craft gins, bespoke tonic & botanical pairings, and custom Gin Martinis',
      summary: 'Osaka\'s pioneering 50 Best Discovery craft gin sanctuary in Dojima — a cozy 13-seat no-menu apothecary pairing over 100 Japanese and small-batch global gins with tailored tonics, fresh citrus, and mountain botanicals.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Osaka/Bar-Juniper.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 80-4829-8876',
        instagram: '@bar_juniper_',
        instagramUrl: 'https://www.instagram.com/bar_juniper_/',
        note: 'Walk-in only (call +81 80-4829-8876 for day-of availability). 13-seat no-menu craft gin apothecary; smoking allowed; closed 1st Tuesday & check IG for irregular holidays.'
      },
      alcohol: {
        specialties: {
          gin: '100+ Japanese craft gins (Ki No Bi, Sakurao, Komasa, Roku, Tatsumi) & global botanical G&T pairings',
          amaro: 'Botanical Negronis, herbal vermouths & aromatic tonic modifiers'
        },
        serves: {
          whisky: 'Curated Japanese & Scottish single malts',
          vodka: 'Clean botanical vodka serves & seasonal citrus martinis',
          sake: 'Japanese botanical shochu & gin-adjacent craft distillates',
          mocktails: 'Zero-proof botanical distillates & craft tonic infusions'
        }
      }
    },

    // ==================== TIER 3: CENTRAL OSAKA 4.6★–5.0★ GOOGLE MAPS BARS (43 BARS) ====================
    // --- A. KITASHINCHI & DOJIMA (10 google_top; 12 total with Bar K & Bar Juniper) ---
    {
      id: 'osa-bar-kadom',
      country: 'osa',
      name: 'Bar KADOM',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · No-Menu Counter',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Koyo Bldg 3F',
      address: 'Koyo Bldg 3F, 1-3-3 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-3-3 好陽ビル 3F)',
      lat: 34.69736,
      lng: 135.49698,
      style: 'No-Menu Bespoke Kitashinchi Counter & Terrace',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-bar-kadom',
      googleRating: 5.0,
      reviewCount: 211,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon 5:00 PM–2:00 AM · Tue & Fri 6:00 PM–3:00 AM · Wed–Thu 5:00 PM–3:00 AM · Sat 8:00 PM–2:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · until 3am',
      signature: 'No-menu bespoke cocktails, roasted hojicha gin, green herbal amaro builds & house-baked Basque cheesecake',
      summary: 'A flawless 5.0★ hideaway perched on Koyo Bldg 3F directly above Bar K, earning cult devotion for warm hospitality, no-menu seasonal tea-and-fruit cocktails, and melt-in-your-mouth artisan cheesecake.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6459-7882',
        instagram: '@barkadom',
        instagramUrl: 'https://www.instagram.com/barkadom/',
        note: 'Phone reservation (+81 6-6459-7882) or walk-in; check Instagram @barkadom for updates. Koyo Bldg 3F (above Bar K); ¥1,100 counter/terrace cover (¥2,000 box); smoking allowed; closed Sundays.'
      },
      alcohol: {
        specialties: {
          gin: 'Hojicha-infused craft gin serves, fresh seasonal fruit gin sours & bespoke martinis',
          amaro: 'Green herbal amaro builds, botanical vermouths & creative Negroni variations',
          whisky: 'Japanese single malts (Yamazaki, Hakushu), Islay Scotch & spirit-forward stirred pours'
        },
        serves: {
          sake: 'Artisanal shochu & tea-forward Japanese spirit cocktails',
          rum: 'Aged rum nightcaps & espresso-accented rum cocktails',
          cognac: 'Fine Cognac, Calvados & dessert-pairing brandies',
          mocktails: 'Tailored zero-proof tea & seasonal fruit mocktails'
        }
      }
    },
    {
      id: 'osa-bar-craftman',
      country: 'osa',
      name: 'Bar Craftman',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 8-Seat Gastro Lab',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · Kocho Bldg 1F',
      address: 'Kocho Bldg 1F, 1-5-39 Dojima, Kita-ku, Osaka 530-0003, Japan (大阪府大阪市北区堂島1-5-39 小蝶ビル 1F)',
      lat: 34.69611,
      lng: 135.49713,
      style: '8-Seat Market-to-Glass Gastronomic Cocktail Counter',
      cats: ['toprated', 'ginza'],
      photo: 'osa-bar-craftman',
      googleRating: 4.9,
      reviewCount: 171,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Sat 6:00 PM–3:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 3am',
      signature: 'Tiramisu Martini, Lavender Sour, fresh herb & seasonal produce gastronomic cocktails',
      summary: 'An intimate 8-seat Dojima counter (4.9★) treating the bar like a chef\'s kitchen — blending market herbs, roasted coffee, mascarpone, and peak Japanese produce into playful, ultra-refined signatures.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270101/27103637/',
        platform: 'Tabelog',
        phone: '+81 6-6347-8838',
        note: 'Online reservation via Tabelog or phone (+81 6-6347-8838). Intimate 8-seat counter; ¥500 + tax cover charge; smoking allowed; closed Sundays.'
      },
      alcohol: {
        specialties: {
          vodka: 'Signature Tiramisu Martini, espresso-martini riffs & culinary herb-infused vodka cocktails',
          gin: 'Lavender Sour, botanical garden gin serves & market-fruit martinis',
          amaro: 'Aromatic vermouths, herbal liqueurs & bittersweet culinary digestifs'
        },
        serves: {
          whisky: 'Japanese & Scotch single malts plus smoky seasonal whisky cocktails',
          rum: 'Spiced & aged rum dessert-pairing creations',
          champagne: 'Fresh seasonal fruit Champagne cocktails',
          mocktails: 'Culinary zero-proof herb & seasonal fruit creations'
        }
      }
    },
    {
      id: 'osa-bar-augusta-lux',
      country: 'osa',
      name: 'BAR AUGUSTA LUX',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Non-Smoking Lux',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Shin-Nihon Shinchi Bldg 3F',
      address: 'Shin-Nihon Shinchi Bldg Main 3F #39, 1-7-8 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-7-8 新日本新地ビル本館 3F 39号)',
      lat: 34.69696,
      lng: 135.50006,
      style: 'Non-Smoking Fresh-Fruit & Rare Whisky Counter',
      cats: ['toprated', 'ginza'],
      photo: 'osa-bar-augusta-lux',
      googleRating: 4.9,
      reviewCount: 83,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Sat 6:00 PM–2:30 AM · Sun & Public Holidays Closed',
      shortHours: 'Mon–Sat · 6pm – 2:30am',
      signature: 'Fresh Japanese seasonal fruit cocktails, rare Yamazaki & Hibiki pours & vintage Champagne by the glass',
      summary: 'A rare fully non-smoking sanctuary in Kitashinchi (4.9★, Osaka Cocktail Party 2026), pairing jewel-like seasonal Japanese fruit cocktails with an enviable wall of rare Japanese whiskies and grower Champagne.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270101/27137786/',
        platform: 'Tabelog',
        phone: '+81 6-6344-6339',
        instagram: '@bar_augusta_lux',
        instagramUrl: 'https://www.instagram.com/bar_augusta_lux/',
        website: 'https://www.baraugustalux.com/en/',
        note: 'Online reservation via Tabelog or phone (+81 6-6344-6339). 15 seats (10 counter, 5 box); fully non-smoking; closed Sundays & public holidays.'
      },
      alcohol: {
        specialties: {
          gin: 'Bespoke seasonal fresh-fruit gin cocktails, Japanese craft gins & crystal-clear martinis',
          whisky: 'Rare Japanese whiskies (Yamazaki, Hakushu, Hibiki, Ichiro\'s Malt) & old Scotch malts',
          champagne: 'Chilled prestige Champagne by the glass & seasonal fruit Champagne Bellinis'
        },
        serves: {
          cognac: 'Fine XO Cognac, Calvados & aged Armagnac',
          rum: 'Aged dark rum & fresh-fruit daiquiris',
          wine: 'Curated French & Italian cellar pours',
          mocktails: 'Freshly pressed seasonal Japanese fruit zero-proof cocktails'
        }
      }
    },
    {
      id: 'osa-beso',
      country: 'osa',
      name: 'Beso',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 5× Japan Champion',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · Shinyo Dai-2 Bldg B1F',
      address: 'Shinyo Dai-2 Bldg B1F, 1-3-35 Dojima, Kita-ku, Osaka 530-0003, Japan (大阪府大阪市北区堂島1-3-35 新陽第二ビル B1F)',
      lat: 34.69665,
      lng: 135.49788,
      style: 'Grand-Champion Authentic Kitashinchi Bar',
      cats: ['toprated', 'ginza', 'heritage'],
      photo: 'osa-beso',
      googleRating: 4.9,
      reviewCount: 50,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Mon–Fri 6:00 PM–2:00 AM · Sat 6:00 PM–11:30 PM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 2am',
      signature: 'Competition-winning signature cocktails by 5-time Japan Champion Akiyoshi Sato, crisp classics & hand-carved ice malts',
      summary: 'The Dojima flagship of legendary 5-time Japan Champion and Suntory Cocktail of the Year Grand Prix winner Akiyoshi Sato (4.9★), offering master-level hard shaking, poised classics, and deep cellar spirits.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-4256-6232',
        note: 'Phone reservation (+81 6-4256-6232) or walk-in. 16 seats (8 counter) in Shinyo Dai-2 Bldg B1F, Kitashinchi/Dojima; smoking allowed; closed Sundays.'
      },
      alcohol: {
        specialties: {
          gin: 'Championship-caliber dry martinis, Gimlets & botanical original creations',
          cognac: 'Velvety Sidecars, aged Cognac, Calvados & competition-style brandy builds',
          whisky: 'Japanese & Scottish single malts poured over hand-carved crystal ice'
        },
        serves: {
          rum: 'Refined Daiquiris & aged dark rum classics',
          champagne: 'Classic Champagne & seasonal sparkling cocktails',
          amaro: 'Balanced Negronis, vermouth cocktails & herbal digestifs'
        }
      }
    },
    {
      id: 'osa-bar-sanee',
      country: 'osa',
      name: 'BAR SANÉE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Tatler #1 Vinyl',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · Dojima Grand Bldg South B1F',
      address: 'Dojima Grand Bldg South B1F, 1-5-8 Dojima, Kita-ku, Osaka 530-0003, Japan (大阪府大阪市北区堂島1-5-8 堂島グランドビル南館 B1F)',
      lat: 34.69585,
      lng: 135.49631,
      style: 'Audiophile Vintage Vinyl & Classic Cocktail Lounge',
      cats: ['toprated', 'listening', 'ginza'],
      photo: 'osa-bar-sanee',
      googleRating: 4.8,
      reviewCount: 93,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Sat 6:00 PM–2:00 AM · Sun & Public Holidays Closed',
      shortHours: 'Mon–Sat · 6pm – 2am',
      signature: 'Vintage 1950s–60s JBL vinyl listening sessions paired with Scotch single malts, French Cognac & classic martinis',
      summary: 'Crowned Tatler Asia\'s top Osaka listening bar (4.8★), BAR SANÉE pairs museum-grade vintage JBL speakers and curated soul/jazz vinyl with impeccably balanced classic cocktails and old-school Kitashinchi hospitality.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6344-7808',
        instagram: '@bar.sanee',
        instagramUrl: 'https://www.instagram.com/bar.sanee/',
        website: 'https://www.shinpudo.com/sanee',
        note: 'Phone reservation (+81 6-6344-7808) or walk-in. 30-seat audiophile vinyl lounge in Dojima Grand Bldg South B1F; smoking allowed; closed Sundays & public holidays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare Scotch single malts, Japanese whiskies & smoky highballs built for long vinyl sets',
          gin: 'Crisp classic martinis, Gin Tonics & refined botanical serves',
          cognac: 'Fine French Cognac, Armagnac & Sidecars'
        },
        serves: {
          wine: 'Selected cellar reds & whites by the glass',
          champagne: 'Chilled brut Champagne pours',
          rum: 'Aged dark rum & classic rum cocktails',
          amaro: 'Negronis, vermouth aperitifs & bittersweet digestifs'
        }
      }
    },
    {
      id: 'osa-tom-and-jerry-bar',
      country: 'osa',
      name: 'Tom & Jerry Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Historic British Bar',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Kitashinchi NORTH Bldg B1F',
      address: 'Kitashinchi NORTH Bldg B1F, 1-8-9 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-8-9 北新地NORTHビル B1F)',
      lat: 34.69750,
      lng: 135.49986,
      style: 'London-Trained Historic Cocktail & Copper-Pot Gin Bar',
      cats: ['toprated', 'heritage', 'ginza'],
      photo: 'osa-tom-and-jerry-bar',
      googleRating: 4.7,
      reviewCount: 165,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon–Fri 5:00 PM–2:00 AM · Sat 5:00 PM–12:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 5pm – 2am',
      signature: 'Warm whipped Tom & Jerry, 40+ British historic cocktails, house copper-pot distilled gin & vintage rum punches',
      summary: 'Helmed by a Bar K and London cocktail-scene alumnus (4.7★), this cozy 13-seat Kitashinchi basement resurrects 19th-century British classics — led by its velvety namesake Tom & Jerry — alongside house copper-pot gin.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6344-0565',
        website: 'https://tom-and-jerry-bar.com/eigo.html',
        note: 'Phone reservation (+81 6-6344-0565) or walk-in. 13-seat basement counter in Kitashinchi NORTH Bldg B1F; smoking allowed; closed Sundays.'
      },
      alcohol: {
        specialties: {
          cognac: 'Signature hot spiced Tom & Jerry, Brandy Crusta, Sidecar & antique Cognac pours',
          rum: 'Historic British navy rums, Jamaican rum punches & spiced dark rum builds',
          whisky: 'Scotch single malts, bourbon classics & Old Fashioneds',
          gin: 'House copper-pot botanical gin, Hanky Panky & 19th-century London gin classics'
        },
        serves: {
          amaro: 'Fernet-Branca, classic sweet vermouths & vintage Italian bitters',
          champagne: 'Classic Champagne punches & French 75s',
          sake: 'Selected Japanese shochu & botanical infusions'
        }
      }
    },
    {
      id: 'osa-bar-bota',
      country: 'osa',
      name: 'Bar Bota (Four Seasons Hotel Osaka)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Four Seasons 37F',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · Four Seasons Hotel Osaka 37F',
      address: 'Four Seasons Hotel Osaka 37F, 2-4-32 Dojima, Kita-ku, Osaka 530-0003, Japan (大阪府大阪市北区堂島2-4-32 フォーシーズンズホテル大阪 37F)',
      lat: 34.69628,
      lng: 135.49364,
      style: '37F Luxury Grand Hotel Skyline Cocktail Bar',
      cats: ['toprated', 'hotel', 'rooftop'],
      photo: 'osa-bar-bota',
      googleRating: 4.7,
      reviewCount: 144,
      price: '$$$$',
      avgDrink: '¥2,800',
      hours: 'Sun–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Osaka botanical skyline signatures, rare Japanese whiskies, grower Champagne & Kansai sake-infused martinis',
      summary: 'Crowning the 37th floor of Four Seasons Hotel Osaka (4.7★), Bar Bota frames sweeping sunset and neon skyline panoramas behind an amber-lit oval bar pouring Osaka-inspired botanical cocktails and rare malts.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/bar-bota-fourseasons-osaka/reserve',
        platform: 'TableCheck',
        phone: '+81 6-6676-8591',
        note: 'Online reservation via TableCheck (Four Seasons Hotel Osaka 37F). Smart casual dress code; 15% service charge; non-smoking (hotel smoking room on 2F).'
      },
      alcohol: {
        specialties: {
          gin: 'Osaka botanical signature martinis, Ki No Bi & Japanese craft gin builds',
          champagne: 'Prestige cuvées & grower Champagne by the glass overlooking the skyline',
          whisky: 'Rare Yamazaki, Hakushu, Hibiki & luxury single malt flights',
          sake: 'Kansai junmai daiginjo & sake-infused hotel signature cocktails'
        },
        serves: {
          wine: 'Grand hotel sommelier-curated fine wines by the glass',
          tequila: 'Ultra-premium añejo tequila & smoky mezcal signatures',
          rum: 'Aged Caribbean & Japanese craft rum cocktails',
          amaro: 'Refined aperitivo spritzes & Italian amaro Negronis',
          vodka: 'Ultra-chilled hotel vodka martinis & espresso cocktails',
          beer: 'Japanese craft draft beer & premium hotel pilsners',
          mocktails: 'Artisanal zero-proof Japanese tea & botanical mocktails'
        }
      }
    },
    {
      id: 'osa-pendulum-clock',
      country: 'osa',
      name: 'Pendulum Clock',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Until 5am Craft',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Yamadai Bldg 4F',
      address: 'Yamadai Bldg 4F, 1-11-4 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-11-4 山大ビル 4F)',
      lat: 34.69787,
      lng: 135.49901,
      style: 'Late-Night 10-Seat Kitashinchi Craft Hideaway',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-pendulum-clock',
      googleRating: 4.7,
      reviewCount: 70,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon–Sat 6:00 PM–5:00 AM · Sun 6:00 PM–2:00 AM',
      shortHours: 'Daily · 6pm – 5am',
      signature: 'Seasonal fresh-fruit craft cocktails, vintage spirits, espresso martinis & unhurried 5am Kitashinchi nightcaps',
      summary: 'Co-organizer of Osaka Cocktail Party 2026 (4.7★), this moody 10-seat fourth-floor Kitashinchi sanctuary keeps the shakers going until 5am with vibrant seasonal fruit cocktails and vintage spirits.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/pendulum-clock/reserve',
        platform: 'TableCheck',
        phone: '+81 6-6442-7138',
        instagram: '@pendulum.clock',
        instagramUrl: 'https://www.instagram.com/pendulum.clock/',
        note: 'Online reservation via TableCheck or phone (+81 6-6442-7138). 10-seat hideaway on Yamadai Bldg 4F; ¥800 cover charge; 15-min late-cancel policy; smoking allowed.'
      },
      alcohol: {
        specialties: {
          gin: 'Crisp seasonal fruit gin cocktails, Japanese craft gins & precision martinis',
          vodka: 'Velvety espresso martinis, fresh Japanese citrus Salty Dogs & seasonal fruit vodka serves',
          whisky: 'Vintage Scotch single malts, rare Japanese whiskies & late-night Old Fashioneds'
        },
        serves: {
          champagne: 'Fresh-fruit Champagne cocktails & late-night brut pours',
          rum: 'Aged rum classics & fresh-fruit daiquiris',
          cognac: 'Fine Cognac, Calvados & fruit eaux-de-vie',
          amaro: 'Negronis, vermouth cocktails & herbal nightcaps'
        }
      }
    },
    {
      id: 'osa-la-champagne',
      country: 'osa',
      name: 'La Champagne',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Dojima Champagne',
      area: 'Kitashinchi & Dojima',
      landmark: 'Dojima · Build. Dojima Town 2F',
      address: 'Build. Dojima Town 2F, 1-3-22 Dojimahama, Kita-ku, Osaka 530-0004, Japan (大阪府大阪市北区堂島浜1-3-22 ビル・堂島タウン 2F)',
      lat: 34.69590,
      lng: 135.49750,
      style: 'Intimate 10-Seat Grower Champagne Counter',
      cats: ['toprated', 'ginza'],
      photo: 'osa-la-champagne',
      googleRating: 4.7,
      reviewCount: 41,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Mon–Fri 6:00 PM–2:00 AM · Sat 6:00 PM–12:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 2am',
      signature: 'Prestige cuvées, grower blanc de blancs & vintage Champagne poured by the glass in hand-blown crystal',
      summary: 'A refined 10-seat Dojimahama jewel box (4.7★) devoted to fine grower Champagne, vintage blanc de blancs, and rare Burgundy wines, poured with encyclopedic sommelier care.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6345-1968',
        instagram: '@lachampagne.osaka',
        instagramUrl: 'https://www.instagram.com/lachampagne.osaka/',
        website: 'https://lachampagne.jp/',
        note: 'Walk-in or phone enquiry (+81 6-6345-1968). Intimate 10-seat Champagne counter on Build. Dojima Town 2F; smoking allowed; closed Sundays.'
      },
      alcohol: {
        specialties: {
          champagne: 'Grower Champagne, blanc de blancs, rosé & vintage prestige cuvées by the glass or bottle',
          wine: 'Cellar-selected Burgundy Pinot Noir, Chardonnay & classic French fine wines'
        },
        serves: {
          cognac: 'Fine Champagne Cognac, Marc de Champagne & digestifs',
          amaro: 'French aperitif wines, vermouths & herbal liqueurs'
        }
      }
    },
    {
      id: 'osa-cabrones',
      country: 'osa',
      name: 'Cabrones',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Agave & Mezcal',
      area: 'Kitashinchi & Dojima',
      landmark: 'Kitashinchi · Date Bldg 1F',
      address: 'Date Bldg 1F, 1-8-5 Sonezaki-Shinchi, Kita-ku, Osaka 530-0002, Japan (大阪府大阪市北区曾根崎新地1-8-5 だてビル 1F)',
      lat: 34.69736,
      lng: 135.50018,
      style: 'Artisanal Tequila, Mezcal & Herbal Liqueur Bar',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-cabrones',
      googleRating: 4.7,
      reviewCount: 23,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Fri 5:00 PM–3:00 AM · Sat 5:00 PM–2:00 AM · Sun 6:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm – 3am',
      signature: 'Rare artisanal mezcal & 100% agave tequila flights (Clase Azul partner), botanical liqueur cocktails & smoky Palomas',
      summary: 'Sho Ohira\'s dedicated Kitashinchi agave sanctuary (4.7★, Osaka Cocktail Party 2026 & Clase Azul partner), celebrating small-batch artisanal mezcal, highland tequila, and esoteric botanical liqueurs.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 90-3637-8486',
        instagram: '@cabrones_kitashinchi',
        instagramUrl: 'https://www.instagram.com/cabrones_kitashinchi/',
        note: 'Walk-in or phone (+81 90-3637-8486). Dedicated Kitashinchi tequila, mezcal & botanical liqueur counter; check IG @cabrones_kitashinchi for irregular holidays.'
      },
      alcohol: {
        specialties: {
          tequila: '100% agave blanco, reposado, añejo tequilas, rare artisanal mezcal, raicilla & sotol',
          amaro: 'Esoteric European herbal & botanical liqueurs, Chartreuse & agave Negronis',
          rum: 'Artisanal sugarcane rums, rhum agricole & spiced tropical classics'
        },
        serves: {
          gin: 'Botanical craft gins & crisp herbal G&Ts',
          whisky: 'Selected Japanese & Scotch malts and bourbon classics'
        }
      }
    },

    // --- B. UMEDA, NAKAZAKICHO & FUKUSHIMA (5 google_top; 7 total with Craftroom & Bar Hiramatsu) ---
    {
      id: 'osa-kafka-listening-bar',
      country: 'osa',
      name: 'Kafka the Listening & BAR',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Nakazakicho Vinyl',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Nakazakicho · Nakazaki-Nishi Bldg B-1F',
      address: 'Nakazaki-Nishi Bldg B-1F, 3-3-4 Nakazaki-Nishi, Kita-ku, Osaka 530-0015, Japan (大阪府大阪市北区中崎西3-3-4 中崎西ビル B棟 1F)',
      lat: 34.70707,
      lng: 135.50203,
      style: 'Audiophile Vinyl Listening & Craft Cocktail Bar',
      cats: ['toprated', 'listening', 'speakeasy'],
      photo: 'osa-kafka-listening-bar',
      googleRating: 4.9,
      reviewCount: 151,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Mon, Wed–Thu 4:30 PM–1:00 AM · Fri 6:30 PM–1:00 AM · Sat–Sun 4:30 PM–12:00 AM · Tue Closed',
      shortHours: 'Wed–Mon · until 1am',
      signature: 'Seasonal botanical cocktails & Japanese whisky highballs served beside warm analog vinyl acoustics',
      summary: 'A soulful 4.9★ audiophile listening bar nestled in bohemian Nakazakicho (Osaka Cocktail Party 2026), pairing custom hi-fi vinyl soundscapes with finely calibrated craft cocktails and afternoon weekend pours.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@kafka_osaka.jpn',
        instagramUrl: 'https://www.instagram.com/kafka_osaka.jpn/',
        note: 'Walk-in or enquire via Instagram @kafka_osaka.jpn. Nakazakicho vinyl listening & craft cocktail bar; closed Tuesdays.'
      },
      alcohol: {
        specialties: {
          gin: 'Craft botanical gin cocktails, aromatic G&Ts & seasonal herb signatures',
          whisky: 'Japanese single malts, smoky Islay drams & crisp highballs',
          amaro: 'Herbal Negroni riffs, vermouth aperitifs & bittersweet digestifs'
        },
        serves: {
          rum: 'Aged rum classics & mellow Daiquiris',
          wine: 'Natural & low-intervention wines by the glass',
          sake: 'Selected craft shochu & Japanese aromatic spirits',
          mocktails: 'Thoughtful zero-proof botanical sodas & tea mocktails'
        }
      }
    },
    {
      id: 'osa-canes-and-tales',
      country: 'osa',
      name: 'Canes & Tales (Waldorf Astoria Osaka)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Waldorf Astoria 28F',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Umeda · Waldorf Astoria Osaka 28F',
      address: 'Waldorf Astoria Osaka 28F, Grand Green Osaka South Bldg, 5-54 Ofukacho, Kita-ku, Osaka 530-0011, Japan (大阪府大阪市北区大深町5-54 グラングリーン大阪 南館 ウォルドーフ・アストリア大阪 28F)',
      lat: 34.70278,
      lng: 135.49149,
      style: 'Jazz-Age Literary Grand Hotel Cocktail Bar',
      cats: ['toprated', 'hotel', 'rooftop'],
      photo: 'osa-canes-and-tales',
      googleRating: 4.8,
      reviewCount: 112,
      price: '$$$$',
      avgDrink: '¥2,800',
      hours: 'Sun–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Literary storytelling cocktail menus (Great Railway Bazaar), rare Japanese whiskies, prestige Champagne & Art Deco martinis',
      summary: 'Waldorf Astoria Osaka\'s velvet-draped 28th-floor cocktail jewel (4.8★, Osaka Cocktail Party 2026), channeling Jazz-Age glamour with globe-trotting literary menus, crystal glassware, and sweeping Umeda skyline views.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/waldorf-astoria-osaka-canesandtales/reserve',
        platform: 'TableCheck',
        phone: '+81 6-7655-7111',
        note: 'Online reservation via TableCheck (Waldorf Astoria Osaka 28F). Smart casual dress code; 15% service charge; non-smoking; 47 seats.'
      },
      alcohol: {
        specialties: {
          gin: 'Storytelling signature gin martinis, Ki No Bi & bespoke Jazz-Age gin classics',
          whisky: 'Collector Japanese whiskies (Yamazaki, Hakushu, Chichibu), rare Scotch & Manhattan riffs',
          champagne: 'Prestige Champagne cuvées & celebratory sparkling cocktails',
          cognac: 'Vintage XO Cognac, Armagnac & Sidecar variations'
        },
        serves: {
          rum: 'Aged Caribbean & spiced rum storytelling builds',
          tequila: 'Small-batch añejo tequila & artisanal mezcal cocktails',
          amaro: 'Italian amaro Negronis & vintage vermouth aperitifs',
          wine: 'Sommelier-curated fine wines by the glass',
          vodka: 'Ultra-crisp luxury vodka martinis & espresso cocktails',
          beer: 'Japanese craft draft beers & premium hotel lagers',
          mocktails: 'Complex culinary zero-proof cocktails matching the narrative menu'
        }
      }
    },
    {
      id: 'osa-lea-craft',
      country: 'osa',
      name: "le'a craft ROOFTOP BAR",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Open-Air Rooftop',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Fukushima · PINEBROOKLYN 3F',
      address: 'PINEBROOKLYN 3F, 1-2-35 Fukushima, Fukushima-ku, Osaka 553-0003, Japan (大阪府大阪市福島区福島1-2-35 PINEBROOKLYN 3F)',
      lat: 34.69509,
      lng: 135.48881,
      style: 'Fukushima Open-Air Rooftop Terrace & Craft Bar',
      cats: ['toprated', 'rooftop'],
      photo: 'osa-lea-craft',
      googleRating: 4.8,
      reviewCount: 568,
      price: '$$',
      avgDrink: '¥1,400',
      hours: 'Mon–Thu 11:30 AM–11:00 PM · Fri–Sat 11:30 AM–12:00 AM · Sun Closed (Bar service from 6:00 PM)',
      shortHours: 'Mon–Sat · Bar from 6pm',
      signature: 'Open-air rooftop botanical craft cocktails, Japanese craft beers on tap & natural wines under string lights',
      summary: 'A breezy 4.8★ Fukushima rooftop oasis perched atop PINEBROOKLYN 3F, drawing glowing reviews for its lantern-lit wooden terrace, refreshing botanical craft cocktails, local craft beer taps, and relaxed dinner pairings.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270108/27134274/',
        platform: 'Tabelog',
        phone: '+81 6-6867-9188',
        note: 'Online reservation via Tabelog or phone (+81 6-6867-9188). 45 seats (rooftop terrace + indoor); adults 20+ only; heated tobacco designated area; closed Sundays.'
      },
      alcohol: {
        specialties: {
          gin: 'Crisp rooftop craft gin-tonics, seasonal citrus & herb-garden gin cocktails',
          beer: 'Rotating Japanese craft beer taps, hazy IPAs & crisp lagers',
          wine: 'Approachable natural wines, chilled whites & rosés for terrace evenings'
        },
        serves: {
          champagne: 'Sparkling wines, prosecco & celebratory rooftop bubbles',
          whisky: 'Japanese whisky highballs & smooth single malts',
          rum: 'Fresh mint Mojitos & tropical rooftop rum cocktails',
          mocktails: 'Fresh fruit sodas & botanical zero-proof terrace coolers'
        }
      }
    },
    {
      id: 'osa-craft-beer-base-mother-tree',
      country: 'osa',
      name: 'CRAFT BEER BASE MOTHER TREE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 3-Story Brewpub',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Umeda Sky Bldg · Oyodonaka',
      address: '1-13-13 Oyodonaka, Kita-ku, Osaka 531-0076, Japan (大阪府大阪市北区大淀中1-13-13)',
      lat: 34.70509,
      lng: 135.48795,
      style: '3-Story Independent Microbrewery, Taproom & Bottle Shop',
      cats: ['toprated', 'sustainable'],
      photo: 'osa-craft-beer-base-mother-tree',
      googleRating: 4.7,
      reviewCount: 222,
      price: '$$',
      avgDrink: '¥1,100',
      hours: 'Mon, Wed–Fri 3:00 PM–11:00 PM · Sat–Sun 12:00 PM–11:00 PM · Tue Closed',
      shortHours: 'Wed–Mon · until 11pm',
      signature: 'House-brewed Osaka microbrews (Lavender & Chamomile, hazy IPAs, barrel-aged stouts) & 100+ bottle shop',
      summary: 'Osaka\'s flagship three-story independent craft brewery and bottle shop near Umeda Sky Building (4.7★), championing small-batch local brewing, botanical seasonal ales, and sustainable zero-waste taproom culture.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270101/27125128/',
        platform: 'Tabelog',
        phone: '+81 6-7503-9795',
        website: 'https://craftbeerbase.com/shops/mothertree',
        note: 'Online reservation via Tabelog or walk-in. 29-seat 3-story brewpub & bottle shop near Umeda Sky Bldg; non-smoking; cards & IC/QR accepted; closed Tuesdays.'
      },
      alcohol: {
        specialties: {
          beer: 'House-brewed Osaka craft taps (IPAs, botanical wheat ales, pilsners, stouts, sours) & 100+ indie Japanese & import bottles'
        },
        serves: {
          gin: 'Japanese craft gin highballs & botanical gin pours',
          whisky: 'Selected Japanese whisky & craft malt drams',
          mocktails: 'Non-alcoholic craft beers & house botanical sodas'
        }
      }
    },
    {
      id: 'osa-gucci-giardino',
      country: 'osa',
      name: 'Gucci Giardino Osaka',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · World\'s 2nd Gucci Bar',
      area: 'Umeda, Nakazakicho & Fukushima',
      landmark: 'Umeda · HERBIS PLAZA ENT 2F',
      address: 'HERBIS PLAZA ENT 2F, 2-2-22 Umeda, Kita-ku, Osaka 530-0001, Japan (大阪府大阪市北区梅田2-2-22 ハービスPLAZA ENT 2F)',
      lat: 34.70042,
      lng: 135.49521,
      style: 'Florentine-Japanese Haute Aperitivo Bar & Laboratory',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'osa-gucci-giardino',
      googleRating: 4.7,
      reviewCount: 67,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'Mémoire di Negroni, Italian-Japanese botanical aperitivi, Franciacorta & 4-seat Laboratory tasting course',
      summary: 'Only the second Gucci Giardino in the world after Florence (4.7★), fusing Tuscan aperitivo elegance with Japanese seasonal craft inside emerald-and-brass salons plus an ultra-exclusive 4-seat mixology Laboratory.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/gucci-giardino/reserve',
        platform: 'TableCheck',
        phone: '+81 6-6343-0080',
        instagram: '@gucciosteria',
        instagramUrl: 'https://www.instagram.com/gucciosteria/',
        website: 'https://www.gucciosteria.com/en/osaka-garden/homepage/',
        note: 'Online reservation via TableCheck (required for 4-seat Laboratory course at 6pm/8:30pm; bar walk-ins subject to availability). No cover or service charge; non-smoking; drinks only Mon–Tue.'
      },
      alcohol: {
        specialties: {
          amaro: 'Mémoire di Negroni, rare Italian amari, Tuscan vermouths & sculptural spritzes',
          gin: 'Italian-Japanese botanical gin signatures & bespoke martinis',
          champagne: 'Vintage Champagne, Franciacorta & sparkling Italian aperitivi',
          mocktails: 'Haute Italian-Japanese botanical zero-proof cocktails & tea infusions'
        },
        serves: {
          wine: 'Curated Tuscan & Italian fine wines by the glass',
          whisky: 'Luxury Japanese & Scotch single malts',
          cognac: 'Aged grappa, Cognac & Italian brandy digestifs',
          vodka: 'Silky Italian-inspired vodka martinis & espresso cocktails',
          beer: 'Crisp Italian & Japanese artisanal draft beers'
        }
      }
    },

    // --- C. KITAHAMA & HONMACHI (6 google_top) ---
    {
      id: 'osa-kirip-truman',
      country: 'osa',
      name: 'KIRIP TRUMAN',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Farm-to-Glass Lab',
      area: 'Kitahama & Honmachi',
      landmark: 'Kitahama Riverside · K&F Kitahama 3F',
      address: 'K&F Kitahama 3F, 1-1-29 Kitahama, Chuo-ku, Osaka 541-0041, Japan (大阪府大阪市中央区北浜1-1-29 ケイアンドエフ北浜 3F)',
      lat: 34.69178,
      lng: 135.50713,
      style: 'Riverside Farm-to-Glass Aroma Science Cocktail Lab',
      cats: ['toprated', 'speakeasy', 'sustainable', 'listening'],
      photo: 'osa-kirip-truman',
      googleRating: 4.9,
      reviewCount: 225,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm – 2am',
      signature: 'Gas-chromatography aroma pairings using Osaka-grown citrus, herbs & seasonal produce alongside rare Japanese malts',
      summary: 'Toru Kiriyama\'s luminous 4.9★ Kitahama riverside hideaway (Osaka Cocktail Party 2026), applying gas-chromatography aroma science to hyper-local Osaka produce in a warm vinyl-scored sanctuary.',
      reservation: {
        url: 'https://kirip-truman.com/en',
        platform: 'Official Site',
        phone: '+81 6-4707-7879',
        instagram: '@kiriptruman',
        instagramUrl: 'https://www.instagram.com/kiriptruman/',
        website: 'https://kirip-truman.com/en',
        note: 'Reserve via Official Site or phone (+81 6-4707-7879); walk-ins welcome. 16 seats; ¥500 cover charge; heated tobacco only.'
      },
      alcohol: {
        specialties: {
          gin: 'Aroma-mapped Osaka botanical gin cocktails, rotary-distilled herbs & crisp G&Ts',
          whisky: 'Japanese single malts, Scotch & culinary-paired whisky signatures',
          sake: 'Osaka craft sake, shochu & umeshu elevated via modernist infusions'
        },
        serves: {
          amaro: 'Botanical vermouths, herbal bitters & creative Negroni riffs',
          rum: 'Aged rum & seasonal fruit clarify builds',
          tequila: 'Clean agave & herbal mezcal signatures',
          mocktails: 'Aroma-distilled zero-proof botanical cocktails using local Osaka produce'
        }
      }
    },
    {
      id: 'osa-ista-coffee-elements',
      country: 'osa',
      name: 'Ista Coffee Elements',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 2026 Award Coffee Lab',
      area: 'Kitahama & Honmachi',
      landmark: 'Honmachi · Adorable Bldg 1F',
      address: 'Adorable Bldg 1F, 2-6-1 Kitakyuhojimachi, Chuo-ku, Osaka 541-0057, Japan (大阪府大阪市中央区北久宝寺町2-6-1 アドーラブルビルディング 1F)',
      lat: 34.67961,
      lng: 135.50354,
      style: 'Whole-Coffee-Tree Mixology Lab & Roastery Counter',
      cats: ['toprated', 'sustainable', 'ginza'],
      photo: 'osa-ista-coffee-elements',
      googleRating: 4.9,
      reviewCount: 161,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Tue–Sat 5:00 PM–11:00 PM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 5pm – 11pm',
      signature: '2026 Suntory Award winner AKATSUKI Martini, cascara/coffee-blossom distillates & house-roasted espresso cocktails',
      summary: 'Fumiaki Nozato\'s minimalist 8-seat coffee-mixology sanctuary (4.9★, Time Out & Tatler Asia featured) celebrating every part of the coffee tree — bean, cascara cherry, blossom, and leaf — in zero-waste cocktails and mocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6241-0707',
        email: 'istaosaka@gmail.com',
        note: 'Walk-in only (no advance reservations; phone +81 6-6241-0707 or email istaosaka@gmail.com for inquiries). 8 counter seats; ¥300 night cover charge; non-smoking; closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          vodka: 'House-roasted single-origin Espresso Martinis & clean coffee-distillate cocktails',
          gin: '2026 Suntory Award AKATSUKI Martini, coffee-leaf & cascara craft gin creations',
          sake: 'Coffee-infused honkaku shochu & Japanese rice-spirit signatures',
          mocktails: 'Specialty cold-brew, cascara tea & zero-proof coffee-botanical elixirs'
        },
        serves: {
          whisky: 'Coffee-cask & roasted-bean Irish Coffee and Japanese whisky builds',
          rum: 'Dark rum & single-origin coffee nightcaps',
          amaro: 'Coffee-infused vermouths, amaro & espresso Negronis'
        }
      }
    },
    {
      id: 'osa-bar-lit-honmachi',
      country: 'osa',
      name: 'Bar Lit Honmachi',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Honmachi Malt Gem',
      area: 'Kitahama & Honmachi',
      landmark: 'Honmachi · Mido Urban Life 102',
      address: 'Mido Urban Life 102, 4-3-14 Kawaramachi, Chuo-ku, Osaka 541-0048, Japan (大阪府大阪市中央区瓦町4-3-14 御堂アーバンライフ 102)',
      lat: 34.68571,
      lng: 135.49982,
      style: '9-Seat Authentic Counter for Malts, Wine & Classics',
      cats: ['toprated', 'ginza'],
      photo: 'osa-bar-lit-honmachi',
      googleRating: 4.9,
      reviewCount: 156,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Tue–Sun 5:00 PM–2:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 5pm – 2am',
      signature: 'Rare Scotch single malts, precision seasonal fruit cocktails, fine wines by the glass & artisan European cheeses',
      summary: 'A quietly beloved 9-seat Honmachi counter (4.9★) prized by discerning locals for independent-bottling Scotch malts, spotless classic cocktails, thoughtfully paired wines, and ripe artisan cheeses.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6208-6682',
        instagram: '@bar_lit_honmachi',
        instagramUrl: 'https://www.instagram.com/bar_lit_honmachi/',
        note: 'Phone reservation (+81 6-6208-6682) or walk-in. 9-seat counter; ¥500 cover charge; smoking allowed; closed Mondays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Independent-bottling Scotch single malts, Islay & Speyside drams & Japanese whiskies',
          gin: 'Seasonal fresh-fruit gin cocktails & tailored classic martinis',
          wine: 'Carefully curated European red & white wines paired with artisan cheeses'
        },
        serves: {
          rum: 'Aged Caribbean rums & classic rum nightcaps',
          cognac: 'XO Cognac, Calvados & aged Armagnac',
          amaro: 'Negronis, vermouths & digestif bitters'
        }
      }
    },
    {
      id: 'osa-w-station',
      country: 'osa',
      name: 'W Station',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Utsubo Park Craft',
      area: 'Kitahama & Honmachi',
      landmark: 'Utsubo Park · Fructus Bldg 2F',
      address: 'Fructus Bldg 2F, 1-17-1 Utsubohonmachi, Nishi-ku, Osaka 550-0004, Japan (大阪府大阪市西区靭本町1-17-1 フルクタスビル 2F)',
      lat: 34.68451,
      lng: 135.49507,
      style: 'Creative Utsubo Park Craft Cocktail Hideaway',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-w-station',
      googleRating: 4.9,
      reviewCount: 77,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Daily 4:00 PM–1:00 AM',
      shortHours: 'Daily · 4pm – 1am',
      signature: 'Singani & shochu Negroni Week creations, expressive agave signatures & afternoon-friendly craft cocktails',
      summary: 'A rising 4.9★ Utsubo Park standout (Osaka Cocktail Party 2026 & Negroni Week 2026), opening at 4pm daily for inventive cocktails spanning Bolivian Singani, agave, Japanese shochu, and artisanal amari.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6690-8603',
        note: 'Phone reservation (+81 6-6690-8603) or walk-in. Utsubo Park 2F craft cocktail bar (Fructus Bldg 2F); opens early at 4pm daily.'
      },
      alcohol: {
        specialties: {
          gin: 'Expressive craft gin signatures, botanical sours & crisp dry martinis',
          amaro: 'Negroni Week 2026 original amaro & vermouth variations',
          tequila: 'Small-batch blanco/reposado tequila & smoky mezcal creations',
          cognac: 'Bolivian Singani, pisco, fine Cognac & aromatic grape eaux-de-vie'
        },
        serves: {
          whisky: 'Japanese & Scotch single malts and classic stirred builds',
          rum: 'Aged rum classics & tropical-spiced signatures',
          sake: 'Creative honkaku shochu & yuzu cocktail builds',
          mocktails: 'Craft botanical zero-proof cocktails available from 4pm'
        }
      }
    },
    {
      id: 'osa-juniper-trinity',
      country: 'osa',
      name: 'BAR JUNIPER Trinity',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Japanese Gin Temple',
      area: 'Kitahama & Honmachi',
      landmark: 'Tenmabashi · Paraiso Hayashi 1F',
      address: 'Paraiso Hayashi 1F, 1-4-10 Tenmabashi, Kita-ku, Osaka 530-0042, Japan (大阪府大阪市北区天満橋1-4-10 パライッソはやし 1F)',
      lat: 34.69874,
      lng: 135.51837,
      style: 'Japanese Craft Gin & Botanical Infusion Specialist',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-juniper-trinity',
      googleRating: 4.9,
      reviewCount: 56,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon, Wed–Sun 6:00 PM–2:00 AM · Tue Closed',
      shortHours: 'Wed–Mon · 6pm – 2am',
      signature: 'Rare micro-distilled Japanese craft gins, Kyoto/Osaka botanical infusions & bespoke juniper flights',
      summary: 'The Tenmabashi sister bar to 50 Best Discovery Bar Juniper (4.9★), spotlighting rare Japanese micro-distillery craft gins, house-macerated forest botanicals, and meditative bespoke gin flights.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 80-4340-8987',
        instagram: '@osamu__takahashi',
        instagramUrl: 'https://www.instagram.com/osamu__takahashi/',
        website: 'https://barjuniper-trinity.com/english-page/',
        note: 'Phone reservation (+81 80-4340-8987) or walk-in. Sister craft-gin bar to Bar Juniper; smoking allowed; closed Tuesdays; check IG @osamu__takahashi for irregular holidays.'
      },
      alcohol: {
        specialties: {
          gin: 'Rare Japanese craft gins (Ki No Bi, Tatsumi, Komasa, Sakurao) & custom botanical G&T flights',
          sake: 'Japanese botanical shochu, rice distillates & aromatic yuzushu infusions'
        },
        serves: {
          whisky: 'Selected Japanese single malts & craft drams',
          amaro: 'Herbal vermouths & botanical Negronis',
          mocktails: 'Aromatic zero-proof botanical distillates & tonic pairings'
        }
      }
    },
    {
      id: 'osa-bar-and-so-on',
      country: 'osa',
      name: 'BAR &-So-On.',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Yodoyabashi Craft',
      area: 'Kitahama & Honmachi',
      landmark: 'Yodoyabashi · Hiranomachi 2F',
      address: '3-2-2 Hiranomachi 2F, Chuo-ku, Osaka 541-0046, Japan (大阪府大阪市中央区平野町3-2-2 2F)',
      lat: 34.68745,
      lng: 135.50270,
      style: 'Modern Osaka-Produce & Shochu Cocktail Hideaway',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-bar-and-so-on',
      googleRating: 4.8,
      reviewCount: 39,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Mon–Sat 6:00 PM–2:00 AM · Sun 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Yuzu-osmanthus craft cocktails, clarified Osaka Mix Juice shochu builds & inventive Negronis',
      summary: 'Co-organizer of Osaka Cocktail Party 2026 and a Negroni Week standout (4.8★), this stylish 16-seat Yodoyabashi hideaway reimagines Osaka nostalgic flavors — like Mix Juice and yuzu-osmanthus — through shochu and botanical craft.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-4400-4264',
        instagram: '@and_so_on_bar',
        instagramUrl: 'https://www.instagram.com/and_so_on_bar/',
        note: 'Phone reservation (+81 6-4400-4264) or walk-in. 16 seats (10 counter, 6 table) in Yodoyabashi; smoking allowed; check IG @and_so_on_bar for irregular holidays.'
      },
      alcohol: {
        specialties: {
          sake: 'Clarified Osaka Mix Juice shochu cocktails, aromatic honkaku shochu & yuzu sake builds',
          amaro: 'Negroni Week originals, osmanthus-vermouth serves & herbal aperitifs',
          gin: 'Seasonal yuzu & floral Japanese craft gin creations'
        },
        serves: {
          whisky: 'Japanese & Scotch single malts and crisp highballs',
          rum: 'Aged rum classics & seasonal fruit daiquiris',
          tequila: 'Clean agave & botanical mezcal signatures'
        }
      }
    },

    // --- D. SHINSAIBASHI (11 google_top; 13 total with Bar Shiki & Bible Club Osaka) ---
    {
      id: 'osa-bar-proust',
      country: 'osa',
      name: 'Live Jazz & Bar Proust Osaka',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Intimate Live Jazz',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Higashiyama Bldg 1F',
      address: 'Higashiyama Bldg 1F, 1-19-6 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-19-6 東山ビル 1F)',
      lat: 34.67436,
      lng: 135.50314,
      style: 'Intimate Live Jazz Club & Classic Cocktail Salon',
      cats: ['toprated', 'listening'],
      photo: 'osa-bar-proust',
      googleRating: 4.8,
      reviewCount: 282,
      price: '$$$',
      avgDrink: '¥1,500',
      hours: 'Tue–Sun 7:00 PM–11:30 PM (Live jazz sets Wed–Sun 8:00 PM & 9:30 PM) · Mon Closed',
      shortHours: 'Tue–Sun · 7pm – 11:30pm',
      signature: 'Acoustic live jazz quartet sets paired with Japanese whisky highballs, classic gin cocktails, wine & house bar bites',
      summary: 'Shinsaibashi\'s beloved 25-seat live jazz sanctuary (4.8★), putting rising Kansai acoustic jazz musicians arms-length from the bar over classic cocktails, single malts, and crisp craft pours with zero service fee.',
      reservation: {
        url: 'https://www.proust-jazz.jp/reservation/reservation-en/',
        platform: 'Official Site',
        phone: '+81 6-4708-8777',
        instagram: '@proust_jazz',
        instagramUrl: 'https://www.instagram.com/proust_jazz/',
        website: 'https://www.proust-jazz.jp/',
        note: 'Online reservation via Official Site (recommended for Wed–Sun 8pm/9:30pm live sets) or phone (+81 6-4708-8777). Live music charge ¥2,100–¥2,700 (free under age 25 w/ photo ID), 1 drink + 1 food min, no service fee; cards & QR accepted; closed Mondays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese whiskies, Bourbon & Scotch single malts crafted for late-evening jazz sets',
          gin: 'Classic Gin & Tonics, Negronis & stirred dry martinis'
        },
        serves: {
          wine: 'Red, white & sparkling wines by the glass',
          beer: 'Crisp Japanese draft beer & craft bottles',
          rum: 'Mojitos, Daiquiris & dark rum highballs',
          amaro: 'Campari sodas, spritzes & classic aperitifs',
          vodka: 'Moscow Mules, Bloody Marys & crisp vodka serves',
          mocktails: 'House non-alcoholic ginger & citrus jazz-night mocktails'
        }
      }
    },
    {
      id: 'osa-sake-bar-shiki',
      country: 'osa',
      name: 'SAKE BAR SHIKI',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Artisanal Sake Bar',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Ox Suocho Bldg 2F',
      address: 'Ox Suocho Bldg 2F, 2-5-30 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋2-5-30 オックス周防町ビル 2F)',
      lat: 34.67189,
      lng: 135.50383,
      style: 'Artisanal Nihonshu & Seasonal Tasting Flight Bar',
      cats: ['toprated'],
      photo: 'osa-sake-bar-shiki',
      googleRating: 4.9,
      reviewCount: 358,
      price: '$$',
      avgDrink: '¥1,200',
      hours: 'Mon–Sat 6:00 PM–12:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Curated seasonal nihonshu & junmai daiginjo tasting flights paired with market-fresh sashimi and Japanese izakaya plates',
      summary: 'Dedicated artisanal nihonshu (sake) tasting bar (日本酒BAR 四季, 4.9★) on Ox Suocho Bldg 2F — distinct from the 50 Best Discovery cocktail bar Bar Shiki (BAR 識) — offering rare small-brewery flights and warm counter hospitality.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270201/27089103/',
        platform: 'Tabelog',
        phone: '+81 6-6213-4511',
        instagram: '@shiki_higemegane',
        instagramUrl: 'https://www.instagram.com/shiki_higemegane/',
        note: 'Online reservation via Tabelog or phone (+81 6-6213-4511). Dedicated artisanal sake bar (日本酒BAR 四季) on Ox Suocho Bldg 2F — distinct from 50 Best Discovery cocktail bar Bar Shiki (BAR 識). 10 seats, non-smoking, ¥300 cover; pre-order sashimi platter ≥1 day ahead.'
      },
      alcohol: {
        specialties: {
          sake: 'Rotating artisanal nihonshu, unpasteurized nama-zake, junmai daiginjo flights, honkaku shochu & umeshu'
        },
        serves: {
          beer: 'Crisp Japanese draft beer & local craft bottles',
          mocktails: 'Japanese craft sodas, green tea & non-alcoholic citrus drinks'
        }
      }
    },
    {
      id: 'osa-beer-bak-stop',
      country: 'osa',
      name: 'BEER BAK STOP Shinsaibashi',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Hidden Craft Taps',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Marshal Bldg 1F',
      address: 'Marshal Bldg 1F, 1-17-4 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-17-4 マーシャルビル 1F)',
      lat: 34.67311,
      lng: 135.50320,
      style: 'Hidden Red-Door Craft Beer & Agave Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-beer-bak-stop',
      googleRating: 4.9,
      reviewCount: 246,
      price: '$$',
      avgDrink: '¥1,100',
      hours: 'Tue–Sun 5:00 PM–2:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 5pm – 2am',
      signature: '8 house-brewed BAK Osaka craft beer taps (Gorilla Weizen, IPAs), artisanal tacos & premium blanco/reposado tequila',
      summary: 'Slip through a concealed red door directly beneath Bar Shiki (4.9★) for 8 hyper-fresh taps brewed by Osaka\'s own BAK microbrewery alongside killer street-style tacos, premium tequila, and zero cover charge.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270201/27147645/',
        platform: 'Tabelog',
        phone: '+81 6-4708-7640',
        instagram: '@bak_beer',
        instagramUrl: 'https://www.instagram.com/bak_beer/',
        website: 'https://b-a-k.jp/shop/',
        note: 'Online reservation via Tabelog or walk-in. 22 seats directly below Bar Shiki (Marshal Bldg 1F); no cover charge; non-smoking (outdoor smoking area); closed Mondays.'
      },
      alcohol: {
        specialties: {
          beer: '8 house-brewed BAK Osaka craft beer taps (Gorilla Weizen, juicy IPAs, crisp pilsners & seasonal sours)',
          tequila: 'Premium 100% agave tequila pours, spicy Margaritas & smoky mezcal paired with tacos'
        },
        serves: {
          gin: 'Crisp botanical gin-tonics & citrus sours',
          rum: 'Mexican-accented dark rum highballs & mojitos',
          mocktails: 'House craft citrus sodas & zero-proof refreshers'
        }
      }
    },
    {
      id: 'osa-whisky-bar-common',
      country: 'osa',
      name: 'Japanese Craft Whisky Bar Common',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Craft Malt Flights',
      area: 'Shinsaibashi',
      landmark: 'Shinsaibashi · Shinsaibashi PARCO B2F',
      address: 'Shinsaibashi PARCO B2F, 1-8-3 Shinsaibashisuji, Chuo-ku, Osaka 542-0085, Japan (大阪府大阪市中央区心斎橋筋1-8-3 心斎橋パルコ B2F)',
      lat: 34.67404,
      lng: 135.50131,
      style: 'Japanese Craft Micro-Distillery Whisky Tasting Counter',
      cats: ['toprated'],
      photo: 'osa-whisky-bar-common',
      googleRating: 4.9,
      reviewCount: 152,
      price: '$$$',
      avgDrink: '¥1,600',
      hours: 'Mon–Fri 2:30 PM–11:00 PM · Sat–Sun 2:00 PM–11:00 PM',
      shortHours: 'Daily · 2pm – 11pm',
      signature: 'Tasting flights spanning boutique Japanese craft distilleries (Chichibu, Akkeshi, Kanosuke, Shizuoka, Mars) from 2pm',
      summary: 'An approachable 4.9★ afternoon-to-evening tasting counter inside Shinsaibashi PARCO B2F dedicated to Japan\'s booming craft whisky movement — pouring rare micro-distillery releases by the half-shot or guided flight.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6786-8787',
        instagram: '@parcobarcommon',
        instagramUrl: 'https://www.instagram.com/parcobarcommon/',
        note: 'Walk-in only (no reservations; Shinsaibashi PARCO B2F). Opens early at 2pm–2:30pm; non-smoking; cards, IC & QR payments accepted.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese craft whisky flights: Chichibu, Ichiro\'s Malt, Akkeshi, Kanosuke, Shizuoka, Mars, Yamazaki & Hakushu'
        },
        serves: {
          gin: 'Boutique Japanese craft gins from sister distilleries',
          sake: 'Cask-aged Japanese shochu & craft spirits'
        }
      }
    },
    {
      id: 'osa-bar-agreable',
      country: 'osa',
      name: 'Bar Agréable',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · SMWS Partner · Est. 1996',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Yoshida Bldg 1F',
      address: 'Yoshida Bldg 1F, 1-12-6 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-12-6 吉田ビル 1F)',
      lat: 34.67436,
      lng: 135.50413,
      style: 'SMWS Partner Bar & 1,000-Bottle Heritage Counter',
      cats: ['toprated', 'heritage', 'ginza'],
      photo: 'osa-bar-agreable',
      googleRating: 4.8,
      reviewCount: 338,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Sat 6:00 PM–3:00 AM · Sun 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm – 3am',
      signature: '1,000+ bottles including SMWS single-cask Scotch, Strawberry-Champagne Leonardo & Clase Azul agave pours',
      summary: 'Founded in 1996 by master bartender Tatsuya Sanada (4.8★, official SMWS Partner Bar & Osaka Cocktail Party 2026), Bar Agréable pairs over 1,000 rare whiskies and tequilas with timeless Champagne fruit cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6244-7867',
        instagram: '@bar_agreable',
        instagramUrl: 'https://www.instagram.com/bar_agreable/',
        website: 'https://blog.smwsjapan.com/blog/9631/',
        note: 'Phone reservation (+81 6-6244-7867) or walk-in. 30-seat SMWS Partner Bar in Higashi-Shinsaibashi; designated smoking area; open daily.'
      },
      alcohol: {
        specialties: {
          whisky: 'Official Scotch Malt Whisky Society (SMWS) single-cask bottlings, 1,000+ Scotch & Japanese malts',
          champagne: 'Signature fresh Strawberry-Champagne Leonardo & prestige brut pours',
          gin: 'Crisp classic martinis & fresh seasonal fruit gin builds',
          tequila: 'Clase Azul partner agave lineup & small-batch aged tequilas'
        },
        serves: {
          cognac: 'Vintage Cognac, Calvados & Armagnac pours',
          rum: 'Aged single-cask Caribbean rums & classic daiquiris',
          amaro: 'Negronis, vermouths & European herbal bitters'
        }
      }
    },
    {
      id: 'osa-whisky-bar-aiba',
      country: 'osa',
      name: 'Whisky Bar Aiba',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 550+ Whisky Slab',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Nippo Starlight Bldg 1F',
      address: 'Nippo Starlight Bldg 1F #1, 2-3-13 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋2-3-13 日宝スターライトビル 1F 1号)',
      lat: 34.67034,
      lng: 135.50472,
      style: 'Pure Single-Slab 550-Bottle Whisky Sanctuary',
      cats: ['toprated', 'ginza'],
      photo: 'osa-whisky-bar-aiba',
      googleRating: 4.8,
      reviewCount: 129,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Sat 6:00 PM–3:00 AM · Sun 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm – 3am',
      signature: '550+ whisky-only library (vintage Scotch independent bottlings, rare Yamazaki/Karuizawa/Ichiro\'s Malt) & cigar pairings',
      summary: 'A reverent 12-seat whisky purist\'s temple (4.8★, Osaka Cocktail Party 2026) built around a dramatic 6.5-meter single-slab wood counter lined with over 550 rare Scottish, Japanese, and American whiskies.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6213-0120',
        note: 'Walk-in only (no reservations; call +81 6-6213-0120 for day-of seats). 12-seat whisky-only single-slab counter; cigar-friendly; AMEX & PayPay accepted; check Google/IG for rare off-days.'
      },
      alcohol: {
        specialties: {
          whisky: '550+ whisky-only collection: rare vintage Scotch independent bottlings, Islay malts, Yamazaki, Hakushu, Chichibu & old bourbon'
        },
        serves: {}
      }
    },
    {
      id: 'osa-le-chat-noir',
      country: 'osa',
      name: 'Bar Français Le Chat Noir',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · French Wine & Cognac',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Nippo Promenade 4F',
      address: 'Nippo Promenade Shinsaibashi 4F, 1-19-8 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-19-8 日宝プロムナード心斎橋ビル 4F)',
      lat: 34.67435,
      lng: 135.50293,
      style: 'Parisian Velvet Wine, Calvados & Cognac Salon',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-le-chat-noir',
      googleRating: 4.8,
      reviewCount: 89,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Tue & Thu–Sat 4:00 PM–2:00 AM · Wed & Sun Closed',
      shortHours: 'Mon–Tue, Thu–Sat · 4pm – 2am',
      signature: 'Vintage French wines by the glass, rare Normandy Calvados, XO Cognac, Armagnac & grower Champagne',
      summary: 'A hush-toned, velvet-draped Parisian hideaway on a 4th floor in Higashi-Shinsaibashi (4.8★), pouring expressive French wines, rare old-vintage Calvados, Cognac, and Champagne with no cover charge before 6pm.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6226-7622',
        instagram: '@chatnoir01',
        instagramUrl: 'https://www.instagram.com/chatnoir01/',
        website: 'https://www.le-chatnoir.jp/',
        note: 'Phone reservation (+81 6-6226-7622) or walk-in. 19 seats (7 counter, 12 table); ¥550 cover charge after 6pm (no charge 4pm–6pm); non-smoking; closed Wed & Sun.'
      },
      alcohol: {
        specialties: {
          wine: 'Sommelier-selected Burgundy, Bordeaux, Rhône & biodynamic French wines by the glass',
          cognac: 'Deep French digestif library: aged Cognac, vintage Armagnac, Normandy Calvados & fruit eaux-de-vie',
          champagne: 'Grower Champagne, Crémant & celebratory French sparkling pours'
        },
        serves: {
          amaro: 'French aperitif wines (Lillet, Byrrh, Suze), vermouths & herbal liqueurs',
          gin: 'Classic French-accented martinis & botanical gin serves'
        }
      }
    },
    {
      id: 'osa-akashic-records',
      country: 'osa',
      name: 'Osaka Cocktail Library Akashic Records',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Theatrical Mixology',
      area: 'Shinsaibashi',
      landmark: 'Shinsaibashi · Is Bldg 3F',
      address: 'Is Bldg 3F, 2-1-32 Shinsaibashisuji, Chuo-ku, Osaka 542-0085, Japan (大阪府大阪市中央区心斎橋筋2-1-32 Isビル 3F)',
      lat: 34.67187,
      lng: 135.50221,
      style: 'Library-Aesthetic Theatrical & Molecular Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-akashic-records',
      googleRating: 4.7,
      reviewCount: 886,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Daily 6:00 PM–3:00 AM',
      shortHours: 'Daily · 6pm – 3am',
      signature: 'Flaming smoked cocktails, matcha-infused tequila, molecular foams & book-themed bespoke signatures',
      summary: 'A spellbinding dark-wood library bar in the heart of Shinsaibashi (4.7★ across 880+ reviews), known for theatrical table-side fire and smoke presentations, playful matcha-agave cocktails, and late 3am service.',
      reservation: {
        url: 'https://savorjapan.com/0004037970',
        platform: 'SAVOR JAPAN',
        phone: '+81 6-6224-0870',
        instagram: '@akashic_records_0601',
        instagramUrl: 'https://www.instagram.com/akashic_records_0601/',
        website: 'https://universalsakejapan.com/',
        note: 'Online reservation via SAVOR JAPAN or phone (+81 6-6224-0870). 67 seats on Is Bldg 3F; ¥990 counter charge or 10% table service charge; smoking allowed; open daily until 3am.'
      },
      alcohol: {
        specialties: {
          tequila: 'Signature Uji matcha tequila, smoked agave builds & theatrical Margaritas',
          gin: 'Aromatic bubble-smoked gin creations & Japanese craft gin signatures',
          vodka: 'Flaming molecular fruit martinis & espresso-foam vodka cocktails'
        },
        serves: {
          whisky: 'Smoked Japanese whisky Old Fashioneds & Scotch single malts',
          rum: 'Flaming tiki-inspired rum shows & aged rum pours',
          sake: 'Creative yuzu-sake & Japanese liqueur cocktails',
          mocktails: 'Theatrical zero-proof smoked & seasonal fruit mocktails'
        }
      }
    },
    {
      id: 'osa-bar-masuda',
      country: 'osa',
      name: 'Bar Masuda',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Est. 1958 Master',
      area: 'Shinsaibashi',
      landmark: 'Shinsaibashi · 3-Story Landmark',
      address: '2-3-11 Shinsaibashisuji, Chuo-ku, Osaka 542-0085, Japan (大阪府大阪市中央区心斎橋筋2-3-11)',
      lat: 34.66949,
      lng: 135.50211,
      style: 'Historic 1958 3-Story Master Cocktail Institution',
      cats: ['toprated', 'heritage', 'ginza'],
      photo: 'osa-bar-masuda',
      googleRating: 4.7,
      reviewCount: 394,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Daily 5:00 PM–11:00 PM (L.O. 10:30 PM)',
      shortHours: 'Daily · 5pm – 11pm',
      signature: 'Flaming Blue Blazer, liquid-nitrogen seasonal fruit cocktails, vintage single malts & classic Sidecars',
      summary: 'Founded in 1958 and honored on Tabelog\'s Bar Top 100 (4.7★), this three-story Shinsaibashi treasure led by Osaka Master Craftsman Takafumi Masuda dazzles with historic flaming Blue Blazers and liquid-nitrogen fruit sorbet cocktails.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270202/27064091/',
        platform: 'Tabelog',
        phone: '+81 6-6211-0690',
        note: 'Online reservation via Tabelog or phone (+81 6-6211-0690). Historic 1958 3-story Shinsaibashi landmark (40 seats); non-smoking; ¥1,100 cover (1F/2F) or ¥2,200 (3F); cards/IC/QR accepted.'
      },
      alcohol: {
        specialties: {
          whisky: 'Signature flaming Blue Blazer, rare Japanese whiskies & classic old Scotch malts',
          cognac: 'Immaculate Sidecars, vintage XO Cognac & Calvados pours',
          gin: 'Liquid-nitrogen seasonal fruit gin cocktails & textbook white-jacket martinis'
        },
        serves: {
          rum: 'Aged Caribbean rum & classic shaken Daiquiris',
          champagne: 'Fresh seasonal fruit Champagne cocktails',
          amaro: 'Heritage Negronis, vermouth aperitifs & digestifs',
          vodka: 'Chilled liquid-nitrogen citrus vodka cocktails & classic martinis'
        }
      }
    },
    {
      id: 'osa-milk-bar',
      country: 'osa',
      name: 'Milk Bar Record Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 5,000 Vinyl Wall',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · 4F Record Hideaway',
      address: '1-6-23 Higashi-Shinsaibashi 4F, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-6-23 4F)',
      lat: 34.67260,
      lng: 135.50436,
      style: '5,000-Record Audiophile Listening & Cocktail Bar',
      cats: ['toprated', 'listening', 'speakeasy'],
      photo: 'osa-milk-bar',
      googleRating: 4.7,
      reviewCount: 223,
      price: '$$',
      avgDrink: '¥1,500',
      hours: 'Daily 7:00 PM–12:00 AM',
      shortHours: 'Daily · 7pm – 12am',
      signature: '5,000 vinyl LPs spanning soul, jazz & funk paired with Japanese single malts, classic Negronis & craft highballs',
      summary: 'A cult 12-seat fourth-floor listening sanctuary acclaimed by Time Out and Tatler Asia (4.7★), walled floor-to-ceiling with 5,000 vinyl records spun through warm hi-fi speakers alongside rare Japanese malts and crisp classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6210-4469',
        instagram: '@record_bar_milkbar',
        instagramUrl: 'https://www.instagram.com/record_bar_milkbar/',
        note: 'Walk-in or phone enquiry (+81 6-6210-4469). Intimate 12-seat vinyl listening bar on 4F; ¥500 cover charge; check IG @record_bar_milkbar for irregular holidays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Nikka), Scotch & crisp vinyl-night highballs',
          gin: 'Classic Gin & Tonics, Negronis & dry martinis',
          rum: 'Aged dark rums & mellow Daiquiris'
        },
        serves: {
          beer: 'Chilled Japanese craft & classic draft beers',
          wine: 'Easy-drinking reds & whites by the glass',
          sake: 'Selected craft shochu & umeshu pours'
        }
      }
    },
    {
      id: 'osa-wine-bar-noam',
      country: 'osa',
      name: 'Wine Bar NOAM',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Natural & Fine Wine',
      area: 'Shinsaibashi',
      landmark: 'Higashi-Shinsaibashi · Nippo New Columbus Bldg 2F',
      address: 'Nippo New Columbus Bldg 2F, 1-17-27 Higashi-Shinsaibashi, Chuo-ku, Osaka 542-0083, Japan (大阪府大阪市中央区東心斎橋1-17-27 日宝ニューコロンブスビル 2F)',
      lat: 34.67350,
      lng: 135.50267,
      style: 'Sommelier-Curated Fine & Natural Wine Bar',
      cats: ['toprated'],
      photo: 'osa-wine-bar-noam',
      googleRating: 4.7,
      reviewCount: 72,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Sat 6:00 PM–2:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 2am',
      signature: 'Rotating glass-pour natural, French & Old World fine wines, grower Champagne & seasonal bistro pairings',
      summary: 'A sleek 20-seat non-smoking wine counter in Higashi-Shinsaibashi (4.7★), pouring an ever-changing flight of French, Italian, and low-intervention natural wines alongside late-night gourmet small plates.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270201/27110361/',
        platform: 'Tabelog',
        phone: '+81 6-6226-7484',
        instagram: '@noam20190407',
        instagramUrl: 'https://www.instagram.com/noam20190407/',
        website: 'https://www.winebar-noam.com/',
        note: 'Online reservation via Tabelog or phone (+81 6-6226-7484). 20 seats (Nippo New Columbus Bldg 2F); ¥880 cover charge; non-smoking; closed Sundays.'
      },
      alcohol: {
        specialties: {
          wine: 'Sommelier-curated Burgundy, natural wine, orange wine & Old World fine wines by the glass or bottle',
          champagne: 'Grower Champagne, blanc de blancs & artisanal pét-nat sparklers'
        },
        serves: {
          amaro: 'Italian & French vermouths, digestif amari & aperitivo spritzes',
          cognac: 'Aged Marc, grappa & fine Cognac digestifs'
        }
      }
    },

    // --- E. AMERIKAMURA & HORIE (3 google_top; 4 total with Bar Nayuta) ---
    {
      id: 'osa-hollow-bar',
      country: 'osa',
      name: 'Hollow Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 3pm Alleyway Gem',
      area: 'Amerikamura & Horie',
      landmark: 'Amerikamura · Shinsaibashi Roji Bldg 2F',
      address: 'Shinsaibashi Roji Bldg 2F, 1-10-17 Nishi-Shinsaibashi, Chuo-ku, Osaka 542-0086, Japan (大阪府大阪市中央区西心斎橋1-10-17 心斎橋ロヂビル 2F)',
      lat: 34.67355,
      lng: 135.49841,
      style: '12-Seat Alleyway Bespoke No-Menu Counter',
      cats: ['toprated', 'speakeasy', 'ginza'],
      photo: 'osa-hollow-bar',
      googleRating: 4.9,
      reviewCount: 372,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Tue–Sun 3:00 PM–12:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 3pm – 12am',
      signature: 'Yujiro Fukuzawa\'s bespoke no-menu infusions, seasonal botanical gin serves, shochu-mixology & smoky whisky builds',
      summary: 'Tucked up a narrow Amerikamura alley (4.9★ across 370+ reviews, Osaka Cocktail Party 2026), Yujiro Fukuzawa\'s 12-seat counter opens at 3pm for soulful, intuitive no-menu cocktails crafted from house botanical infusions.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@hollow_bar',
        instagramUrl: 'https://www.instagram.com/hollow_bar/',
        note: 'Walk-in only (no published phone; check Instagram @hollow_bar). Intimate 12-seat no-menu Amemura counter; 3pm afternoon opening makes early walk-ins easy; closed Mondays.'
      },
      alcohol: {
        specialties: {
          gin: 'House-infused botanical gins, bespoke citrus G&Ts & crisp afternoon martinis',
          whisky: 'Japanese single malts, smoky Islay drams & spirit-forward stirred builds',
          amaro: 'Herbal liqueurs, custom bitters & balanced Negroni riffs'
        },
        serves: {
          rum: 'Aged Caribbean rums & spiced seasonal daiquiris',
          tequila: 'Botanical agave & smoky mezcal creations',
          sake: 'Creative honkaku shochu & Japanese aromatic infusions',
          mocktails: 'Tailored zero-proof herbal & seasonal fruit mocktails'
        }
      }
    },
    {
      id: 'osa-karuda',
      country: 'osa',
      name: 'KARUDA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Coffee × Cocktail Theater',
      area: 'Amerikamura & Horie',
      landmark: 'Amerikamura · Nanei Shinsaibashi Bldg 4F',
      address: 'Nanei Shinsaibashi Bldg 4F, 1-10-16 Nishi-Shinsaibashi, Chuo-ku, Osaka 542-0086, Japan (大阪府大阪市中央区西心斎橋1-10-16 Nanei心斎橋ビル 4F)',
      lat: 34.67355,
      lng: 135.49852,
      style: 'Brutalist High-Ceiling Specialty Coffee & Cocktail Theater',
      cats: ['toprated', 'speakeasy', 'listening'],
      photo: 'osa-karuda',
      googleRating: 4.8,
      reviewCount: 179,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Thu–Tue 6:00 PM–3:00 AM · Wed Closed',
      shortHours: 'Thu–Tue · 6pm – 3am',
      signature: 'Specialty coffee cocktails, clarified Espresso Martinis, Japanese botanical gin creations & serious zero-proof coffee elixirs',
      summary: 'A dramatic 80-seat concrete theater in Amerikamura (4.8★, Osaka Cocktail Party 2026) co-created by Bar Nayuta\'s Hiroyasu Nakayama, Bar Shiki\'s Keisuke Nakaichi, and Asyu Yamamoto, fusing specialty coffee with modernist cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6732-8122',
        instagram: '@karuda_osk',
        instagramUrl: 'https://www.instagram.com/karuda_osk/',
        note: 'Phone reservation (+81 6-6732-8122) or walk-in (~80 seats so walk-ins often accommodated). Cashless payment only; closed Wednesdays.'
      },
      alcohol: {
        specialties: {
          vodka: 'Signature specialty-coffee Espresso Martinis & cold-brew clarified vodka builds',
          gin: 'Botanical Japanese craft gin creations & crisp tea-infused sours',
          whisky: 'Coffee-accented Japanese whisky cocktails, Irish Coffee & single malt highballs',
          mocktails: 'Artisanal zero-proof specialty coffee, tea & fruit mixology'
        },
        serves: {
          rum: 'Dark rum & roasted-coffee nightcaps',
          amaro: 'Espresso Negronis & bittersweet herbal digestifs',
          sake: 'Modernist shochu & Japanese aromatic spirit serves',
          tequila: 'Smoky mezcal & coffee-spiced agave cocktails',
          beer: 'Selected Japanese craft beers & crisp lagers'
        }
      }
    },
    {
      id: 'osa-sake-republic',
      country: 'osa',
      name: 'SAKE REPUBLIC',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Rare Aramasa & Juyondai',
      area: 'Amerikamura & Horie',
      landmark: 'Nishi-Shinsaibashi · Ookini HOPETREE Bldg 5F',
      address: 'Ookini HOPETREE Shinsaibashi Bldg 5F, 1-13-1 Nishi-Shinsaibashi, Chuo-ku, Osaka 542-0086, Japan (大阪府大阪市中央区西心斎橋1-13-1 おおきにHOPETREE心斎橋ビル 5F)',
      lat: 34.67484,
      lng: 135.49936,
      style: 'Art-Filled Rare Japanese Sake Tasting Hideaway',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-sake-republic',
      googleRating: 4.8,
      reviewCount: 228,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Thu–Tue 6:00 PM–1:00 AM (L.O. 12:00 AM) · Wed Closed',
      shortHours: 'Thu–Tue · 6pm – 1am',
      signature: 'Ultra-rare Aramasa, Juyondai & Takeno Brewery sake flights (3-glass / 8-glass Signature & Premium) with curated food pairings',
      summary: 'An art-lined 14-seat Nishi-Shinsaibashi hideaway (4.8★) pouring unicorn Japanese sakes — including Aramasa, Juyondai, and Takeno Brewery — in curated tasting flights with trilingual Japanese, English, and Chinese hospitality.',
      reservation: {
        url: 'https://tabelog.com/en/osaka/A2701/A270201/27145684/',
        platform: 'Tabelog',
        phone: '+81 70-8471-3099',
        instagram: '@sakerepublic_bar',
        instagramUrl: 'https://www.instagram.com/sakerepublic_bar/',
        website: 'https://sakerepublic.foodre.jp/',
        note: 'Online reservation via Tabelog or phone (+81 70-8471-3099). 14-seat counter; ¥800 cover charge; heated tobacco only; cards & PayPay accepted; Japanese/English/Chinese service; closed Wednesdays & check IG for irregular holidays.'
      },
      alcohol: {
        specialties: {
          sake: 'Rare collector nihonshu flights: Aramasa (新政), Juyondai (十四代), Takeno Brewery, junmai daiginjo & seasonal limited releases'
        },
        serves: {
          beer: 'Crisp Japanese craft beer & starter pilsner pours',
          mocktails: 'Japanese artisanal teas & non-alcoholic pairing drinks'
        }
      }
    },

    // --- F. DOTONBORI & NAMBA (5 google_top) ---
    {
      id: 'osa-bar-simon',
      country: 'osa',
      name: 'BAR SIMON',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · 9-Seat Dotonbori Gem',
      area: 'Dotonbori & Namba',
      landmark: 'Dotonbori · By-Street Yokocho Bldg 2F',
      address: 'By-Street Yokocho Bldg 2F, 1-7-10 Dotonbori, Chuo-ku, Osaka 542-0071, Japan (大阪府大阪市中央区道頓堀1-7-10 バイストリート横丁ビル 2F)',
      lat: 34.66821,
      lng: 135.50264,
      style: 'Hidden 9-Seat Dotonbori Bespoke Cocktail Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-bar-simon',
      googleRating: 5.0,
      reviewCount: 435,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Mon–Sat 7:00 PM–1:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 7pm – 1am',
      signature: 'No-menu bespoke seasonal fruit cocktails, Japanese single malts & warmly hospitable late-night classics',
      summary: 'A glowing 5.0★ (435+ reviews) pocket-sized escape hidden one floor above Dotonbori\'s neon rush, beloved by locals and travelers alike for intimate bespoke no-menu cocktails and rare Japanese whisky pours.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 90-8204-9562',
        instagram: '@bar_simon_osaka_dotonbori',
        instagramUrl: 'https://www.instagram.com/bar_simon_osaka_dotonbori/',
        note: 'Walk-in or phone/IG enquiry (+81 90-8204-9562). Hidden By-Street Yokocho Bldg 2F Dotonbori counter; small seating — arrive early; smoking allowed; check IG for irregular hours.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Hibiki, Nikka), Scotch & bespoke Old Fashioneds',
          gin: 'Tailored botanical gin sours, fresh Japanese citrus G&Ts & crisp martinis',
          rum: 'Aged Caribbean & spiced rum classics and custom daiquiris'
        },
        serves: {
          cognac: 'Fine Cognac & classic Sidecars',
          amaro: 'Negronis, vermouths & digestif bitters',
          sake: 'Selected craft shochu & yuzu/umeshu infusions',
          mocktails: 'Bespoke zero-proof fresh fruit & citrus mocktails'
        }
      }
    },
    {
      id: 'osa-bar-around-the-world',
      country: 'osa',
      name: 'Bar Around the World Osaka',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 3pm Namba Authentic',
      area: 'Dotonbori & Namba',
      landmark: 'Namba · Wakamatsu Chisan Bldg 1F',
      address: 'Wakamatsu Chisan Bldg 1F, 3-7-3 Namba, Chuo-ku, Osaka 542-0076, Japan (大阪府大阪市中央区難波3-7-3 若松治産ビル 1F)',
      lat: 34.66608,
      lng: 135.50139,
      style: 'Halo-Lit Namba Back-Alley Authentic Cocktail Bar',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'osa-bar-around-the-world',
      googleRating: 4.6,
      reviewCount: 160,
      price: '$$$',
      avgDrink: '¥1,700',
      hours: 'Mon–Sat 3:00 PM–12:00 AM · Sun 6:00 PM–12:00 AM',
      shortHours: 'Daily · 3pm/6pm – 12am',
      signature: 'Hand-carved crystal-ice classics, pre-dinner aperitifs, Japanese malts & dedicated artisanal zero-proof mocktails',
      summary: 'Sister to Hozenji\'s MAINBAR SPIRITS tucked into a sleek black-and-mirror Namba back alley (4.6★, Osaka Cocktail Party 2026), famous for its rare 3pm afternoon opening, halo-lit backbar, hand-carved ice, and serious mocktail craft.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6632-5777',
        website: 'https://bararoundtheworld.studio.site/',
        note: 'Walk-in or phone (+81 6-6632-5777). Sleek Namba back-alley authentic bar behind OIOI (Wakamatsu Chisan Bldg 1F); opens early at 3pm Mon–Sat for afternoon cocktails & pre-dinner aperitifs.'
      },
      alcohol: {
        specialties: {
          gin: 'Classic dry martinis, Japanese craft gins & aperitivo gin serves over hand-carved ice',
          whisky: 'Japanese & Scotch single malts, bourbon classics & highballs over hand-carved ice balls',
          mocktails: 'Dedicated artisanal zero-proof mocktail menu crafted with fresh citrus & botanicals'
        },
        serves: {
          amaro: 'Pre-dinner European aperitifs, Negronis & vermouth spritzes',
          rum: 'Aged dark rum & crisp shaken Daiquiris',
          champagne: 'Classic Champagne aperitifs & seasonal fruit sparklers',
          cognac: 'Fine Cognac, Calvados & Sidecars',
          vodka: 'Chilled vodka martinis, Salty Dogs & espresso builds'
        }
      }
    },
    {
      id: 'osa-bar-freedom',
      country: 'osa',
      name: 'Bar Freedom - Just Japanese Whisky',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 300+ JP Whiskies',
      area: 'Dotonbori & Namba',
      landmark: 'Sennichimae · Senju Bldg Annex 2F',
      address: 'Senju Bldg Annex 2F, 1-6-14 Sennichimae, Chuo-ku, Osaka 542-0074, Japan (大阪府大阪市中央区千日前1-6-14 千寿ビル別館 2F)',
      lat: 34.66827,
      lng: 135.50429,
      style: 'Boutique 100% Japanese Whisky Tasting Room',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-bar-freedom',
      googleRating: 4.9,
      reviewCount: 457,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Sat 7:30 PM–10:00 PM last entry (check official site for off-days)',
      shortHours: 'Mon–Sat · 7:30pm – 10pm',
      signature: '300+ Japanese-only whiskies (Yamazaki, Hakushu, Chichibu, Nikka, Mars, Akkeshi) & English-guided tasting flights',
      summary: 'A passionate 12-seat Sennichimae sanctuary (4.9★ across 450+ reviews) pouring exclusively Japanese whisky — over 300 bottles from heritage giants and tiny craft distilleries with zero table charge and warm English guidance.',
      reservation: {
        url: null,
        platform: null,
        website: 'https://www.barfreedom.com/',
        note: 'Walk-in preferred (first-come, 12 seats; no table charge; non-smoking). Strictly 7:30pm–10:00pm last entry; check official website barfreedom.com for off-days.'
      },
      alcohol: {
        specialties: {
          whisky: '300+ Japanese whiskies only: Yamazaki, Hakushu, Hibiki, Nikka Yoichi & Miyagikyo, Chichibu, Ichiro\'s Malt, Mars, Akkeshi & Japanese whisky cocktails'
        },
        serves: {}
      }
    },
    {
      id: 'osa-desperate-prayer',
      country: 'osa',
      name: 'Desperate Prayer',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Rum & Tiki Temple',
      area: 'Dotonbori & Namba',
      landmark: 'Soemoncho · NIPPO Belsoir Tamayacho 7F',
      address: 'NIPPO Belsoir Tamayacho 7F, 5-3 Soemoncho, Chuo-ku, Osaka 542-0084, Japan (大阪府大阪市中央区宗右衛門町5-3 NIPPO ベルソワール玉屋町 7F)',
      lat: 34.67004,
      lng: 135.50426,
      style: '7F Craft Tiki, Aged Rum & Cocktail Omakase Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'osa-desperate-prayer',
      googleRating: 4.9,
      reviewCount: 140,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon–Tue, Thu–Sun 8:00 PM–3:00 AM · Wed Closed',
      shortHours: 'Thu–Tue · 8pm – 3am',
      signature: 'Rare aged Caribbean & agricole rums, elevated craft Mai Tais & Jungle Birds, artisanal mezcal & 6pm–8pm cocktail omakase',
      summary: 'Hidden on the 7th floor of Soemoncho (4.9★), Desperate Prayer is Osaka\'s premier non-smoking rum and elevated-tiki temple — pouring ultra-layered tropical classics, rare Jamaican/agricole rums, and intimate pre-booked cocktail omakase.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6226-7739',
        instagram: '@desperateprayer.jp',
        instagramUrl: 'https://www.instagram.com/desperateprayer.jp/',
        website: 'https://desperateprayer.com/',
        email: 'Desperateprayerjp@gmail.com',
        note: 'General bar & counter seating is walk-in only (first-come, 24 seats, non-smoking). Pre-booking via website contact form or email (Desperateprayerjp@gmail.com) is for 6pm–8pm Omakase (max 4/day) & 5–8 guest VIP room only.'
      },
      alcohol: {
        specialties: {
          rum: 'Deep library of Jamaican, Demerara, Caroni & rhum agricole rums, craft Mai Tais, Daiquiris & Jungle Birds',
          tequila: 'Artisanal smoky mezcal, blanco/reposado tequila & tropical agave builds',
          amaro: 'Bitter tropical amaro pairings, spiced herbal liqueurs & tiki bitters'
        },
        serves: {
          gin: 'Botanical craft gins & tropical-leaning gin classics',
          whisky: 'Bourbon, rye & Japanese single malt pours',
          mocktails: 'Complex house-made tropical zero-proof tiki elixirs'
        }
      }
    },
    {
      id: 'osa-bird-56',
      country: 'osa',
      name: 'bird/56',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Tatler #2 Jazz Bar',
      area: 'Dotonbori & Namba',
      landmark: 'Namba · Chuwa Dixie Bldg 3F',
      address: 'Chuwa Dixie Bldg 3F, 1-6-18 Namba, Chuo-ku, Osaka 542-0076, Japan (大阪府大阪市中央区難波1-6-18 中和ディキシービル 3F)',
      lat: 34.66814,
      lng: 135.50172,
      style: 'Vinyl Jazz & Single Malt Listening Sanctuary',
      cats: ['toprated', 'listening', 'speakeasy'],
      photo: 'osa-bird-56',
      googleRating: 4.8,
      reviewCount: 271,
      price: '$$$',
      avgDrink: '¥1,600',
      hours: 'Mon–Tue, Thu–Sat 7:00 PM–2:00 AM · Sun 7:00 PM–1:00 AM · Wed Closed',
      shortHours: 'Thu–Tue · 7pm – 2am',
      signature: 'Rare Japanese & Scottish single malts, classic cocktails & deep-cut vinyl jazz over custom speakers',
      summary: 'Honored by Tatler Asia (#2 Osaka listening bar) and SilverKris (4.8★), this dimly lit 21-seat third-floor Namba sanctuary lets vintage jazz vinyl breathe while pouring refined single malts, aged rums, and classic cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6211-8856',
        note: 'Walk-in or phone (+81 6-6211-8856). 21-seat vinyl jazz & whisky listening bar (Chuwa Dixie Bldg 3F); cards/IC/QR accepted; closed Wednesdays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Nikka), Islay Scotch & classic Bourbon Old Fashioneds',
          gin: 'Crisp classic martinis, Gin Tonics & jazz-bar gin classics',
          rum: 'Aged Caribbean dark rums & smooth rum nightcaps'
        },
        serves: {
          wine: 'Selected cellar wines by the glass',
          beer: 'Chilled Japanese craft & draft beers',
          amaro: 'Negronis, vermouths & bittersweet herbal digestifs'
        }
      }
    },

    // --- G. OSAKA CASTLE & TENNOJI (3 google_top) ---
    {
      id: 'osa-alcobareno',
      country: 'osa',
      name: 'Alcobareno',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 2026 Suntory Champ',
      area: 'Osaka Castle & Tennoji',
      landmark: 'Tennoji · SS North 2F',
      address: 'SS North 2F, 2-3-59 Matsuzakicho, Abeno-ku, Osaka 545-0053, Japan (大阪府大阪市阿倍野区松崎町2-3-59 SSノース 2F)',
      lat: 34.64527,
      lng: 135.51468,
      style: 'Championship Italian-Japanese Cocktail & Wine Bar',
      cats: ['toprated', 'ginza'],
      photo: 'osa-alcobareno',
      googleRating: 4.7,
      reviewCount: 106,
      price: '$$$',
      avgDrink: '¥1,600',
      hours: 'Mon–Fri 4:00 PM–12:00 AM · Sat–Sun 2:00 PM–12:00 AM',
      shortHours: 'Daily · 2pm/4pm – 12am',
      signature: '2026 Suntory The Bartender Award winning cocktails by Kasho Ishii, Italian amaro & vermouth builds, fine wines & craft sake',
      summary: 'Home of Kasho Ishii — winner of Suntory The Bartender Award 2026 — just one minute from Tennoji Station (4.7★), offering championship Italian-accented cocktails, fine wines, and welcoming 2pm weekend openings.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 6-6690-7757',
        instagram: '@alcobareno.bar7th',
        instagramUrl: 'https://www.instagram.com/alcobareno.bar7th/',
        website: 'https://www.bar7th.com/alcobareno',
        note: 'Phone reservation (+81 6-6690-7757) or walk-in. 18 seats 1 min from Tennoji Stn; ¥500 cover charge; non-smoking; daytime weekend opening (2pm Sat–Sun); check IG for irregular closing days.'
      },
      alcohol: {
        specialties: {
          amaro: 'Deep Italian amaro, vermouth & aperitivo collection plus championship Negroni riffs',
          wine: 'Sommelier-selected Italian & European wines by the glass',
          gin: 'Award-winning botanical gin cocktails & seasonal fresh-fruit classics',
          sake: 'Artisanal Japanese spirits, craft shochu & sake-accented originals'
        },
        serves: {
          champagne: 'Franciacorta, prosecco & celebratory Champagne pours',
          whisky: 'Japanese & Scotch single malts and refined highballs',
          cognac: 'Italian grappa, Cognac & aged brandy digestifs',
          mocktails: 'Artisanal zero-proof Italian-botanical & fruit cocktails'
        }
      }
    },
    {
      id: 'osa-sonata-patina',
      country: 'osa',
      name: 'Sonata Bar & Lounge (Patina Osaka)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Patina Castle 20F',
      area: 'Osaka Castle & Tennoji',
      landmark: 'Osaka Castle · Patina Osaka 20F',
      address: 'Patina Osaka 20F, 3-91 Banbacho, Chuo-ku, Osaka 540-0007, Japan (大阪府大阪市中央区馬場町3-91 パティーナ大阪 20F)',
      lat: 34.68210,
      lng: 135.52447,
      style: 'Sustainable Luxury Castle-View Lounge & Audiophile Bar',
      cats: ['toprated', 'hotel', 'rooftop', 'listening', 'sustainable'],
      photo: 'osa-sonata-patina',
      googleRating: 4.6,
      reviewCount: 35,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Mon–Fri 2:00 PM–11:00 PM · Sat–Sun 12:00 PM–11:00 PM',
      shortHours: 'Daily · 12pm/2pm – 11pm',
      signature: 'Zero-waste botanical cocktails, bespoke Japanese tea mocktails, grower Champagne & Osaka Castle terrace sunset views',
      summary: 'Capella Group\'s sustainability-led Patina Osaka flagship lounge (4.6★) soaring 20 floors above Osaka Castle Park, pairing custom-engineered audiophile soundscapes and live DJ sets with botanical cocktails and fine wines.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/patinahotels-osaka-sonata-lounge-bar/reserve',
        platform: 'TableCheck',
        phone: '+81 6-6949-9193',
        website: 'https://patinahotels.com/osaka/drink-and-dine/sonata-bar-lounge',
        note: 'Online reservation via TableCheck (Patina Osaka 20F overlooking Osaka Castle). 126 seats (90 indoor + 36 terrace); 15% service charge; non-smoking.'
      },
      alcohol: {
        specialties: {
          champagne: 'Grower & prestige Champagne poured on the 20F Osaka Castle terrace',
          gin: 'Sustainable zero-waste Japanese craft gin signatures & botanical martinis',
          mocktails: 'Signature Japanese tea, yuzu & zero-waste botanical zero-proof elixirs',
          wine: 'Biodynamic, organic & fine global cellar wines by the glass'
        },
        serves: {
          whisky: 'Rare Japanese single malts & smooth Scotch drams',
          sake: 'Kansai craft junmai daiginjo & seasonal sake pours',
          amaro: 'Botanical aperitivo spritzes & modern Negronis',
          beer: 'Local Osaka & Japanese artisanal craft beers'
        }
      }
    },
    {
      id: 'osa-ponshutagram',
      country: 'osa',
      name: 'Ponshutagram The Bar Tanimachi 6-chome',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Modern Sake Counter',
      area: 'Osaka Castle & Tennoji',
      landmark: 'Tanimachi 6-chome · Tanimachi Morioka Bldg 1F',
      address: 'Tanimachi Morioka Bldg 1F, 1-3-13 Andojicho, Chuo-ku, Osaka 542-0061, Japan (大阪府大阪市中央区安堂寺町1-3-13 谷町もりおかビル 1F)',
      lat: 34.67614,
      lng: 135.51837,
      style: 'Sleek Modern Craft Nihonshu & Shochu Tasting Counter',
      cats: ['toprated'],
      photo: 'osa-ponshutagram',
      googleRating: 4.6,
      reviewCount: 132,
      price: '$$',
      avgDrink: '¥1,100',
      hours: 'Daily 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm – 12am',
      signature: 'Rare small-batch nihonshu from boutique breweries across Japan, sake flights & inventive seasonal bar bites',
      summary: 'A stylish, welcoming 14-seat modern sake counter in leafy Tanimachi 6-chome (4.6★), demystifying Japan\'s most exciting micro-breweries through curated chilled and warmed nihonshu flights and refined otsumami.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/ponshutagram/reserve',
        platform: 'TableCheck',
        phone: '+81 6-7505-4637',
        instagram: '@ponshutagram_bar',
        instagramUrl: 'https://www.instagram.com/ponshutagram_bar/',
        note: 'Online reservation via TableCheck (web booking preferred). 14 counter seats; ¥1,000 cover includes 1 drink + 1 appetizer; non-smoking (outdoor ashtrays); 120-min seating during peak hours.'
      },
      alcohol: {
        specialties: {
          sake: 'Rare small-batch craft nihonshu from across Japan (junmai daiginjo, nama-zake, aged koshu), honkaku shochu & yuzushu'
        },
        serves: {
          beer: 'Selected Japanese craft beers & crisp lagers',
          mocktails: 'Artisanal Japanese teas & zero-proof citrus sodas'
        }
      }
    }
  );

  Object.assign(DATA.presets, {
    'osa-kitashinchi-icons': {
      country: 'osa',
      title: 'Kitashinchi & Umeda 50 Best',
      subtitle: '5 stops · Craftroom, Bar K, Bar KADOM, Bar Juniper & BAR SANÉE',
      stops: ['osa-craftroom', 'osa-bar-k', 'osa-bar-kadom', 'osa-bar-juniper', 'osa-bar-sanee']
    },
    'osa-minami-speakeasy': {
      country: 'osa',
      title: 'Shinsaibashi & Amemura Speakeasy',
      subtitle: '5 stops · Bar Nayuta, Hollow Bar, KARUDA, Bar Shiki & Bible Club',
      stops: ['osa-bar-nayuta', 'osa-hollow-bar', 'osa-karuda', 'osa-bar-shiki', 'osa-bible-club-osaka']
    },
    'osa-luxury-mixology': {
      country: 'osa',
      title: 'Umeda & Dojima Grand Hotels',
      subtitle: '5 stops · Canes & Tales, Gucci Giardino, Hiramatsu, Bar Bota & Craftman',
      stops: ['osa-canes-and-tales', 'osa-gucci-giardino', 'osa-bar-hiramatsu', 'osa-bar-bota', 'osa-bar-craftman']
    },
    'osa-whisky-vinyl-namba': {
      country: 'osa',
      title: 'Dotonbori Whisky, Tiki & Vinyl',
      subtitle: '5 stops · Bar Masuda, Desperate Prayer, BAR SIMON, bird/56 & Bar Freedom',
      stops: ['osa-bar-masuda', 'osa-desperate-prayer', 'osa-bar-simon', 'osa-bird-56', 'osa-bar-freedom']
    }
  });

  Object.assign(DATA.areaCoords, {
    'Kitashinchi & Dojima': [34.6969, 135.4978],
    'Umeda, Nakazakicho & Fukushima': [34.7008, 135.4955],
    'Kitahama & Honmachi': [34.6865, 135.5025],
    'Shinsaibashi': [34.6723, 135.5029],
    'Amerikamura & Horie': [34.6731, 135.4974],
    'Dotonbori & Namba': [34.6684, 135.5027],
    'Osaka Castle & Tennoji': [34.6745, 135.5190]
  });
})();
