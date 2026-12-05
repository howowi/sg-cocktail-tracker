// Tokyo Bar Catalog — Self-contained modular extension for window.SG_BARS_DATA
// 68 verified open Tokyo bars: 32 active the50.com (8 ranked 2026 + 24 Discovery) + 36 Central Tokyo 4.6★–5.0★
(function () {
  const DATA = window.SG_BARS_DATA;
  if (!DATA || !DATA.countries || DATA.countries.tyo) return;

  DATA.countries.tyo = {
    id: 'tyo',
    name: 'Tokyo',
    dropdownTitle: 'Tokyo, Japan',
    dropdownSub: 'Ginza, Shinjuku & Shibuya',
    shortLabel: 'Tokyo',
    brandText: 'tyo50',
    city: 'Tokyo',
    regionLabel: 'Central Tokyo',
    searchPlaceholder: 'Anywhere in Tokyo',
    crawlSearchPlaceholder: 'Search Tokyo bars to add...',
    addressPlaceholder: 'Street address in Tokyo',
    currency: '¥',
    defaultAvgDrink: '¥2,200',
    phonePlaceholder: 'Phone (optional, +81 3-...)',
    defaultPhoto: 'tyo-punch-room-tokyo',
    defaultCrawl: ['tyo-punch-room-tokyo', 'tyo-high-five', 'tyo-folklore', 'tyo-campbelltoun-loch'],
    presetIds: [
      'tyo-ginza-hibiya-classics',
      'tyo-shibuya-okushibuya-vanguard',
      'tyo-ebisu-daikanyama-apothecary',
      'tyo-shinjuku-apothecary-whisky',
      'tyo-azabu-toranomon-omakase'
    ],
    navProvider: 'google',
    navName: 'Google Maps',
    map: {
      engine: 'openfreemap',
      providerLabel: 'OpenFreeMap (OpenStreetMap)',
      providerDesc: 'Interactive Tokyo map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, Light & Night styles, and live GPS. Walking directions and place links open natively in Google Maps.',
      center: [35.6684, 139.7280],
      zoom: 12,
      minZoom: 10,
      maxZoom: 18,
      bounds: [[35.524, 139.610], [35.772, 139.930]],
      focusViews: [
        { key: 'all', label: 'Central Tokyo', view: [35.6684, 139.7280, 12] },
        { key: 'ginza', label: 'Ginza & Hibiya', view: [35.6725, 139.7620, 15] },
        { key: 'shinjuku', label: 'Shinjuku & Ikebukuro', view: [35.7020, 139.7080, 13] },
        { key: 'shibuya', label: 'Shibuya & Ebisu', view: [35.6540, 139.7020, 14] },
        { key: 'roppongi', label: 'Roppongi & Azabu', view: [35.6650, 139.7365, 14] }
      ]
    },
    areas: [
      'Ginza & Yurakucho',
      'Marunouchi, Hibiya & Shimbashi',
      'Shinjuku & Kagurazaka',
      'Shibuya & Oku-Shibuya',
      'Ebisu, Daikanyama & Nakameguro',
      'Roppongi, Azabu & Toranomon',
      'Akasaka & Aoyama',
      'Ikebukuro & Greater Tokyo'
    ]
  };

  Object.assign(DATA.areaCoords, {
    'Ginza & Yurakucho': [35.67118, 139.76259],
    'Marunouchi, Hibiya & Shimbashi': [35.67631, 139.76105],
    'Shinjuku & Kagurazaka': [35.69270, 139.71010],
    'Shibuya & Oku-Shibuya': [35.66210, 139.69842],
    'Ebisu, Daikanyama & Nakameguro': [35.64634, 139.70572],
    'Roppongi, Azabu & Toranomon': [35.66170, 139.73729],
    'Akasaka & Aoyama': [35.67218, 139.72765],
    'Ikebukuro & Greater Tokyo': [35.72550, 139.70676]
  });

  DATA.officialBars.push(
    // ==================== PART A1: 2026 WORLD'S & ASIA'S 50 BEST TOKYO (8 RANKED BARS) ====================
    {
      id: 'tyo-punch-room-tokyo',
      country: 'tyo',
      name: 'Punch Room Tokyo',
      source: 'the50',
      worldRank: null,
      asiaRank: 23,
      ribbon: 'Best in Japan · #23',
      area: 'Ginza & Yurakucho',
      landmark: 'The Tokyo EDITION, Ginza 2F',
      address: 'The Tokyo EDITION, Ginza 2F, 2-8-13 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67259,
      lng: 139.76747,
      style: 'Luxury Hotel Clarified Punch Salon',
      cats: ['top50', 'world', 'toprated', 'hotel', 'ginza'],
      photo: 'tyo-punch-room-tokyo',
      googleRating: 4.7,
      reviewCount: 168,
      price: '$$$$',
      avgDrink: '¥2,800',
      hours: 'Tue–Thu 6pm–12am · Fri–Sat 6pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · until 2am',
      signature: 'Korsh Punch, Ginza Milk Punch, Tea-Infused Shochu & Rum Punch Bowls',
      summary: 'Crowned Best Bar in Japan at #23 on Asia\'s 50 Best Bars 2026, this velvet-and-walnut Ginza salon reimagines 17th-century London punch culture through crystal-clear Japanese teas, sake, Okinawan rum, and refined ceremonial service.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Punch-Room-Tokyo.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/editionhotels-ginza-punchroom/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6228-7400',
        website: 'https://www.editionhotels.com/tokyo-ginza/restaurants-and-bars/punch-room/',
        note: 'Reserve via TableCheck for The Tokyo EDITION, Ginza 2F; closed Sun–Mon, smart casual attire, and hotel service charge applies.'
      },
      alcohol: {
        specialties: {
          gin: 'Clarified botanical gin punches layered with Japanese citrus, sencha, and precision Martini riffs',
          rum: 'Aged Jamaican, Demerara, and Okinawan rum punch bowls spiced with Okinawa kokuto and black tea',
          sake: 'Junmai sake, honkaku shochu, and awamori folded into silky milk-clarified signature punches'
        },
        serves: {
          whisky: 'Japanese single malts and classic Scotch pours alongside spirit-forward punch twists',
          champagne: 'Prestige cuvée Champagne by the glass and bottle plus sparkling punch toppers',
          cognac: 'Fine VSOP and XO Cognac anchoring classic colonial punch recipes',
          mocktails: 'Zero-proof botanical tea and verjus punches served with full salon presentation'
        }
      }
    },
    {
      id: 'tyo-virtu',
      country: 'tyo',
      name: 'Virtù',
      source: 'the50',
      worldRank: 48,
      asiaRank: 26,
      ribbon: 'World #48 · Asia #26',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'Four Seasons Otemachi 39F',
      address: 'Four Seasons Hotel Tokyo at Otemachi 39F, 1-2-1 Otemachi, Chiyoda-ku, Tokyo 100-0004, Japan',
      lat: 35.68775,
      lng: 139.76330,
      style: 'Paris-Meets-Tokyo 39F Sky Bar',
      cats: ['top50', 'world', 'toprated', 'hotel', 'rooftop'],
      photo: 'tyo-virtu',
      googleRating: 4.7,
      reviewCount: 519,
      price: '$$$$',
      avgDrink: '¥3,200',
      hours: 'Sun–Wed 5pm–12am · Thu–Sat 5pm–12:30am',
      shortHours: 'Daily · 5pm – 12:30am',
      signature: 'Smoked Cognac Highball, Seven Virtues Menu, Vintage Calvados & Champagne',
      summary: 'Soaring 39 floors above the Imperial Palace Gardens at Four Seasons Otemachi, World #48 and Asia #26 Virtù bridges Parisian Art Deco elegance with Japanese seasonal craft and a museum-grade vault of rare French eaux-de-vie.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Virt%C3%B9.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/four-seasons-hotel-tokyo-otemachi-virtu/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6810-0655',
        website: 'https://www.fourseasons.com/otemachi/dining/restaurants/virtu/',
        note: 'Reserve skyline window seats via TableCheck; smart casual dress code and Four Seasons hotel service charge apply.'
      },
      alcohol: {
        specialties: {
          cognac: 'Rare vintage Cognac, Bas-Armagnac, and Normandy Calvados anchoring Paris-meets-Tokyo signatures',
          champagne: 'Grower and prestige cuvée Champagne poured by the glass and bottle overlooking the Imperial Palace',
          whisky: 'Japanese single malts and French-cask finishes featured in ultra-clarified highballs and flights'
        },
        serves: {
          gin: 'French and Japanese botanical gin signatures with orchard fruits and herbal distillates',
          wine: 'Curated Burgundy, Bordeaux, and Japanese cellar pours',
          amaro: 'French aperitifs, chartreuse, and artisanal vermouth cocktails',
          mocktails: 'Complex non-alcoholic French-Japanese tea and botanical zero-proof creations'
        }
      }
    },
    {
      id: 'tyo-bar-libre',
      country: 'tyo',
      name: 'Bar Libre',
      source: 'the50',
      worldRank: null,
      asiaRank: 39,
      ribbon: 'Asia #39 · Ikebukuro',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Nishi-Ikebukuro · Somaya Bldg B1F',
      address: 'Somaya Bldg B1F, 3-25-8 Nishi-Ikebukuro, Toshima-ku, Tokyo 171-0021, Japan',
      lat: 35.73027,
      lng: 139.70743,
      style: 'Subterranean Culinary Mixology Sanctuary',
      cats: ['top50', 'world', 'speakeasy'],
      photo: 'tyo-bar-libre',
      googleRating: 4.5,
      reviewCount: 293,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Truffle & Foie Gras Inspired Signatures, Wasabi Bloody Mary, Seasonal Fruit Classics',
      summary: 'Master bartender Takuya Kiyosaki\'s Asia #39 subterranean Ikebukuro flagship pairs playful gastronomic ingenuity and smoky theatrical serves with classic Japanese counter warmth (plus sister Bar LIBRE GINZA in Chuo-ku).',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bar-Libre.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-5956-6406',
        website: 'https://www.bar-libre.jp/',
        note: 'Walk-in or phone (+81 3-5956-6406) for the Asia #39 Ikebukuro flagship; open daily 5pm–1am with classic Japanese table charge.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese whisky, peated Scotch, and smoked culinary Old Fashioned riffs',
          gin: 'Japanese craft gin paired with fresh market herbs, yuzu, and house infusions',
          vodka: 'Savory umami-driven signatures including Kiyosaki\'s celebrated Wasabi Bloody Mary and seasonal fruit twists'
        },
        serves: {
          rum: 'Aged rum and cacao-accented dessert cocktails',
          cognac: 'Sidecars and digestif brandy pours',
          amaro: 'Bitter-sweet herbal aperitifs and vermouth classics',
          mocktails: 'Custom seasonal fresh-fruit zero-proof creations on request'
        }
      }
    },
    {
      id: 'tyo-bar-benfiddich',
      country: 'tyo',
      name: 'Bar Benfiddich',
      source: 'the50',
      worldRank: 44,
      asiaRank: 62,
      ribbon: 'World #44 · Asia #62',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Nishi-Shinjuku · Yamatoya Bldg 9F',
      address: 'Yamatoya Bldg 9F, 1-13-7 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023, Japan',
      lat: 35.68945,
      lng: 139.69648,
      style: 'Farm-to-Glass Herbal Apothecary',
      cats: ['top50', 'world', 'speakeasy', 'sustainable'],
      photo: 'tyo-bar-benfiddich',
      googleRating: 4.4,
      reviewCount: 960,
      price: '$$$',
      avgDrink: '¥2,400',
      hours: 'Daily 7pm–1am (3 fixed seatings; irregular travel closures on website)',
      shortHours: 'Daily · 7pm – 1am',
      signature: 'Mortar-Ground Saitama Wormwood Absinthe, Fresh Juniper Gin & Tonic, Homemade Campari',
      summary: 'Hiroyasu Kayama\'s World #44 and Asia #62 ninth-floor apothecary is a global pilgrimage site: herbs, roots, juniper, and wormwood grown on his Saitama family farm are hand-ground in stone mortars and distilled into bespoke no-menu elixirs.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bar-Benfiddich.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/benfiddich-tokyo/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6258-0309',
        website: 'https://benfiddich.tokyo/',
        note: 'TableCheck reservations open on the 20th of the prior month for 3 fixed seatings (19:00, 21:00, 23:00; 15 seats, max 4–5 guests, canceled if >15 min late). Check benfiddich.tokyo for monthly travel closures.'
      },
      alcohol: {
        specialties: {
          amaro: 'House-macerated Saitama wormwood absinthe, homemade Campari, Suze riffs, and vintage Italian amari',
          gin: 'Fresh Saitama-foraged juniper berries crushed to order in spice-driven farm-to-glass gin serves',
          whisky: 'Dusty vintage Scotch, bourbon, and herbal-infused single malt pours'
        },
        serves: {
          cognac: 'Rare historical brandies, Calvados, and alpine herbal eaux-de-vie',
          rum: 'Spiced botanical and vintage rhum agricole pours',
          sake: 'Botanical infusions incorporating Japanese shochu and wild mountain citrus'
        }
      }
    },
    {
      id: 'tyo-bar-trench',
      country: 'tyo',
      name: 'Bar Trench',
      source: 'the50',
      worldRank: 74,
      asiaRank: 53,
      ribbon: 'World #74 · Asia #53',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Ebisu-Nishi · #102',
      address: '1-5-8 Ebisu-Nishi #102, Shibuya-ku, Tokyo 150-0021, Japan',
      lat: 35.64836,
      lng: 139.70775,
      style: 'Botanical Apothecary & Absinthe Classic',
      cats: ['top50', 'world', 'toprated', 'heritage'],
      photo: 'tyo-bar-trench',
      googleRating: 4.7,
      reviewCount: 959,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Daily 6pm–2am',
      shortHours: 'Daily · 6pm – 2am',
      signature: 'Trench 75, Japanese-Botanical Negronis, Artisanal Absinthe Drip & House Bitters',
      summary: 'A dark-wood Ebisu icon ranked World #74 and Asia #53, Rogerio Igarashi Vaz and Small Axe\'s Bar Trench blends pre-Prohibition rigor with Japanese herbs, house-compounded tinctures, and Tokyo\'s warmest neighborhood counter hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bar-Trench.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3780-5291',
        instagram: '@bar_trench',
        instagramUrl: 'https://www.instagram.com/bar_trench/',
        website: 'https://small-axe.net/bar-trench/',
        note: 'Walk-ins only (no reservations). Arrive right at 6pm opening for the intimate mahogany counter; sister Bar TRENCH Annex sits 1 minute away.'
      },
      alcohol: {
        specialties: {
          amaro: 'Small-batch Swiss & French absinthes, house herbal bitters, artisanal vermouths, and bitter Negroni variations',
          gin: 'Botanical classics led by the signature Trench 75 and Japanese craft gin dry Martinis',
          whisky: 'Japanese whisky, rye Manhattans, and smoky Islay-accented modern classics'
        },
        serves: {
          rum: 'Bespoke Daiquiris and herbal aged rum signatures',
          sake: 'Shochu, sansho, and yuzu-inflected Japanese craft cocktails',
          cognac: 'Sazeracs and classic brandy crustas',
          champagne: 'Champagne-topped Trench 75 and crisp sparkling serves'
        }
      }
    },
    {
      id: 'tyo-the-bar-at-the-ritz-carlton-tokyo',
      country: 'tyo',
      name: 'The Bar at the Ritz-Carlton Tokyo',
      source: 'the50',
      worldRank: null,
      asiaRank: 75,
      ribbon: 'Asia #75 · 45F Skyline',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Tokyo Midtown 45F',
      address: 'The Ritz-Carlton, Tokyo 45F, Tokyo Midtown, 9-7-1 Akasaka, Minato-ku, Tokyo 107-6245, Japan',
      lat: 35.66633,
      lng: 139.73136,
      style: '45F Grand Luxury Hotel Skyline Bar',
      cats: ['top50', 'world', 'hotel', 'rooftop'],
      photo: 'tyo-the-bar-at-the-ritz-carlton-tokyo',
      googleRating: 4.4,
      reviewCount: 90,
      price: '$$$$',
      avgDrink: '¥3,400',
      hours: 'Mon–Thu 3pm–11:30pm · Fri 3pm–12am · Sat 12pm–12am · Sun 12pm–11:30pm',
      shortHours: 'Daily · until 12am',
      signature: 'Diamonds Are Forever Martini, Japanese Artisanal Tea & Whisky Signatures, Live Jazz',
      summary: 'A 2026 New Entry at Asia #75 suspended 200 meters above Roppongi in Tokyo Midtown, featuring soaring live-music acoustics, panoramic Tokyo Tower views, gleaming marble counters, and impeccably executed hotel classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/The-Bar-at-the-Ritz-Carlton-Tokyo.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6434-8711',
        instagram: '@ritzcarltontokyo',
        instagramUrl: 'https://www.instagram.com/ritzcarltontokyo/',
        website: 'https://bar.ritzcarltontokyo.com/en',
        note: 'Walk-ins only for Tokyo Midtown 45F (call +81 3-6434-8711 for inquiries); smart casual dress code, evening live-music cover, and hotel service charge apply.'
      },
      alcohol: {
        specialties: {
          champagne: 'Prestige cuvée Champagne by the glass and bottle paired with 45F panoramic skyline views',
          whisky: 'Rare aged Japanese whiskies, Mizunara cask expressions, and luxury Scotch single malts',
          cognac: 'Ultra-prestige Grande Champagne Cognac and vintage Armagnac pours'
        },
        serves: {
          gin: 'Bespoke hotel Martinis crafted with Japanese botanical gins and crystal-clear ice',
          wine: 'Sommelier-selected Grand Cru Burgundy, Bordeaux, and fine Japanese wines',
          vodka: 'Iconic chilled luxury vodka Martinis',
          mocktails: 'Refined zero-proof seasonal fruit and tea mocktails'
        }
      }
    },
    {
      id: 'tyo-the-bellwood',
      country: 'tyo',
      name: 'The Bellwood',
      source: 'the50',
      worldRank: 100,
      asiaRank: 79,
      ribbon: 'World #100 · Asia #79',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'Oku-Shibuya · Udagawacho',
      address: '41-31 Udagawacho, Shibuya-ku, Tokyo 150-0042, Japan',
      lat: 35.66307,
      lng: 139.69502,
      style: 'Taisho-Era Kissaten & Kaiseki Cocktail Bar',
      cats: ['top50', 'world', 'toprated', 'heritage'],
      photo: 'tyo-the-bellwood',
      googleRating: 4.6,
      reviewCount: 678,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Daily 6pm–1am',
      shortHours: 'Daily · 6pm – 1am',
      signature: 'Kaiseki-Structured Cocktails, Matcha & Genmaicha Signatures, 4-Seat Bell Sushi Pairing',
      summary: 'Atsushi Suzuki\'s World #100 and Asia #79 Oku-Shibuya gem channels 1920s Taisho kissaten charm through a menu organized like traditional Japanese kaiseki courses — complete with a hidden four-seat sushi counter in the back.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/The-Bellwood.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/thebellwood/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6452-5077',
        instagram: '@the_bellwood',
        instagramUrl: 'https://www.instagram.com/the_bellwood/',
        note: 'Reserve bar seating or the 4-seat Bell Sushi omakase counter via TableCheck; open daily 6pm–1am with table charge.'
      },
      alcohol: {
        specialties: {
          sake: 'Inventive honkaku shochu, junmai sake, and dashi-accented Japanese culinary cocktails',
          gin: 'Kissaten coffee, hojicha, and Japanese botanical gin signatures across four seasonal chapters',
          whisky: 'Japanese whisky highballs and spirit-forward umami-layered nightcaps'
        },
        serves: {
          amaro: 'Bitter-sweet herbal aperitifs inspired by Taisho cafe liqueurs',
          rum: 'Clarified fruit and black-sugar aged rum creations',
          tequila: 'Savory citrus and green-chili agave serves',
          mocktails: 'Artisanal zero-proof tea, spice, and kissaten coffee mocktails'
        }
      }
    },
    {
      id: 'tyo-the-sg-club',
      country: 'tyo',
      name: 'The SG Club',
      source: 'the50',
      worldRank: 88,
      asiaRank: null,
      ribbon: 'World #88 · Shibuya Icon',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'Shibuya Jinnan · Guzzle & Sip',
      address: '1-7-8 Jinnan, Shibuya-ku, Tokyo 150-0041, Japan',
      lat: 35.66428,
      lng: 139.69917,
      style: 'Multi-Floor Shochu & Global Craft Flagship',
      cats: ['top50', 'world', 'speakeasy'],
      photo: 'tyo-the-sg-club',
      googleRating: 4.5,
      reviewCount: 1604,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Daily 6pm–1am',
      shortHours: 'Daily · 6pm – 1am',
      signature: 'The SG Shochu Series, Matcha Lemon Sour, New York-Meets-Edo Sip Classics',
      summary: 'Shingo Gokan\'s World #88 Shibuya powerhouse celebrates the 1860 samurai voyage to New York across distinct floors: lively walk-in Guzzle at street level, candlelit cocktail theater Sip below, and members-only Savor above.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/The-SG-Club.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/the-sg-club/reserve',
        platform: 'TableCheck',
        phone: '+81 50-3138-2618',
        instagram: '@the_sg_club',
        instagramUrl: 'https://www.instagram.com/the_sg_club/',
        website: 'https://sg-management.jp/en/establishments/sgclub/',
        note: 'Reserve Sip (B1F, 18:00/19:30 slots) via TableCheck; Guzzle (1F) is walk-in only. Open daily 6pm–1am.'
      },
      alcohol: {
        specialties: {
          sake: 'Proprietary The SG Shochu (Kome, Imo, Mugi) and artisanal Japanese spirit cocktails',
          rum: 'Speak Low heritage Caribbean and Japanese aged rum serves in Sip',
          whisky: 'High-energy Japanese whisky sours upstairs and complex bourbon/Scotch cocktails in Sip'
        },
        serves: {
          tequila: 'Bright agave and yuzu-kosho highballs and margarita riffs',
          gin: 'Botanical dry Martinis and playful clarified gin punches',
          amaro: 'Espresso, coffee-infused vermouth, and bitter-sweet nightcaps',
          mocktails: 'Thoughtful zero-proof versions of signature Guzzle & Sip serves'
        }
      }
    },

    // ==================== PART A2: ACTIVE 50 BEST DISCOVERY TOKYO (24 BARS) ====================
    {
      id: 'tyo-tokyo-confidential',
      country: 'tyo',
      name: 'Tokyo Confidential',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Tokyo Tower View',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Azabu-Juban · 9F Rooftop Terrace',
      address: 'THE V-CITY Azabu-Juban Place 9F, 1-6-1 Azabujuban, Minato-ku, Tokyo 106-0045, Japan',
      lat: 35.65659,
      lng: 139.73424,
      style: 'High-Energy Rooftop Craft Cocktail Lounge',
      cats: ['top50', 'rooftop'],
      photo: 'tyo-tokyo-confidential',
      googleRating: 4.5,
      reviewCount: 472,
      price: '$$$',
      avgDrink: '¥2,300',
      hours: 'Mon–Sat 6pm–1am · Sun 6pm–12am',
      shortHours: 'Daily · until 1am',
      signature: 'Tokyo Tower Negroni, Konbini-Inspired Signatures, Miso & Agave Cocktails',
      summary: 'Founded by Holly Graham (formerly Asia #53 & #70), this 9th-floor Azabu-Juban hotspot flips hushed Japanese bar formality on its head with irreverent local-ingredient cocktails, glowing Tokyo Tower terrace views, and infectious hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Tokyo-Confidential.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/tokyoconfidentialbar/reserve',
        platform: 'TableCheck',
        instagram: '@tokyoconfidentialbar',
        instagramUrl: 'https://www.instagram.com/tokyoconfidentialbar/',
        website: 'https://www.tokyoconfidential.com/',
        note: 'Reserve terrace or lounge tables via TableCheck (walk-ins welcome at the lively bar counter when space allows).'
      },
      alcohol: {
        specialties: {
          tequila: 'Bold agave, mezcal, and Japanese-pantry chili-citrus signatures',
          whisky: 'Playful fat-washed bourbon and Japanese whisky house creations',
          gin: 'Crisp savory gin cocktails infused with konbini and Tokyo street-food flavors'
        },
        serves: {
          rum: 'Clarified tropical and aged rum party serves',
          sake: 'Shochu and umeshu-laced highballs',
          champagne: 'Champagne and celebratory sparkling pours for the Tokyo Tower terrace',
          mocktails: 'Creative zero-proof riffs on the signature house menu'
        }
      }
    },
    {
      id: 'tyo-gold-bar-at-edition',
      country: 'tyo',
      name: 'Gold Bar at Edition',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Toranomon Hotel',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'The Tokyo EDITION, Toranomon 1F',
      address: 'The Tokyo EDITION, Toranomon 1F, 4-1-1 Toranomon, Minato-ku, Tokyo 105-0001, Japan',
      lat: 35.66471,
      lng: 139.74545,
      style: 'Golden-Age Glamour Luxury Hotel Bar',
      cats: ['top50', 'hotel'],
      photo: 'tyo-gold-bar-at-edition',
      googleRating: 4.2,
      reviewCount: 267,
      price: '$$$$',
      avgDrink: '¥2,700',
      hours: 'Tue–Thu 6pm–1am · Fri–Sat 6pm–2am · Sun–Mon Closed',
      shortHours: 'Tue–Sat · until 2am',
      signature: 'Golden Age Punch, Barrel-Aged Rum & Whisky Classics, Japanese Botanical Martinis',
      summary: 'Anchored by a dramatic black-marble fireplace and soaring gold-leaf ceiling at The Tokyo EDITION, Toranomon, Gold Bar pairs roaring pre-Prohibition cocktail heritage with rare Japanese spirits and late-night DJ energy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Gold-Bar-at-Edition.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/editionhotels-tokyo-goldbar/reserve',
        platform: 'TableCheck',
        phone: '+81 3-5422-1630',
        instagram: '@goldbaratedition',
        instagramUrl: 'https://www.instagram.com/goldbaratedition/',
        website: 'https://www.goldbaratedition.com/',
        note: 'Reserve via TableCheck (The Tokyo EDITION, Toranomon 1F); closed Sun–Mon, smart casual attire, and hotel service charge applies.'
      },
      alcohol: {
        specialties: {
          rum: 'Vintage Caribbean and Japanese aged rum punches and spirit-forward hotel signatures',
          whisky: 'Rare Japanese single malts, rye Manhattans, and golden-age Scotch pours',
          gin: 'Chilled artisanal Japanese botanical gin Martinis and bright fizz classics'
        },
        serves: {
          cognac: 'Aged Cognac and Calvados sidecars and digestifs',
          champagne: 'Luxury Champagne cuvées by the glass and bottle',
          amaro: 'House-aged Negronis and vintage Italian bitter liqueurs',
          mocktails: 'Zero-proof botanical cocktails crafted to hotel bar standards'
        }
      }
    },
    {
      id: 'tyo-high-five',
      country: 'tyo',
      name: 'High Five',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Ginza Legend',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 5-chome · Efflore Bldg B1F',
      address: 'Efflore Ginza5 Bldg B1F, 5-4-15 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67164,
      lng: 139.76292,
      style: 'No-Menu Bespoke Ginza Master Counter',
      cats: ['top50', 'ginza', 'heritage'],
      photo: 'tyo-high-five',
      googleRating: 4.2,
      reviewCount: 836,
      price: '$$$',
      avgDrink: '¥2,500',
      hours: 'Mon–Sat 5pm–12am · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · 5pm – 12am',
      signature: 'White Lady, Ceremony, Hand-Carved Diamond Ice & Tailor-Made Bespoke Cocktails',
      summary: 'Legendary master Hidetsugu Ueno\'s subterranean Ginza temple operates with zero printed menu: bartenders interview your palate and sculpt crystal-clear diamond ice by hand into razor-sharp Japanese classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/High-Five.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3571-5815',
        instagram: '@barhighfive',
        instagramUrl: 'https://www.instagram.com/barhighfive/',
        website: 'https://www.barhighfive.com/',
        note: 'Walk-ins only (no reservations; call +81 3-3571-5815 for inquiries). Closed Sun & public holidays; small groups preferred, Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          gin: 'Textbook Japanese hard-shaken White Lady, Ceremony, and tailored dry Martinis',
          whisky: 'Rare Japanese single malts and vintage Scotch served over hand-carved diamond ice',
          cognac: 'Immaculate Sidecars and rare French eau-de-vie digestifs'
        },
        serves: {
          rum: 'Crisp classic Daiquiris and bespoke aged rum serves',
          amaro: 'Precision Negronis and vintage Chartreuse pours',
          vodka: 'Silky Balalaikas and fresh seasonal citrus twists'
        }
      }
    },
    {
      id: 'tyo-star-bar',
      country: 'tyo',
      name: 'Star Bar Ginza',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Ninja Ice Master',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 1-chome · Moderns B1F',
      address: 'Moderns Ginza B1F, 1-5-13 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67480,
      lng: 139.76691,
      style: 'Grandmaster Ginza Basement Sanctuary',
      cats: ['top50', 'ginza', 'heritage'],
      photo: 'tyo-star-bar',
      googleRating: 4.3,
      reviewCount: 492,
      price: '$$$',
      avgDrink: '¥2,400',
      hours: 'Daily 5pm–11:30pm',
      shortHours: 'Daily · 5pm – 11:30pm',
      signature: 'Ninja Ice Highball, Sidecar, Seasonal Japanese Fruit Classics',
      summary: 'IBA World Champion Hisashi Kishi\'s iconic Ginza 1-chome basement is celebrated worldwide for crystal-invisible "Ninja Ice" carved from natural Kuramoto blocks and meditative, split-second classic technique.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Star-Bar.html',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1301/A130101/13002270/',
        platform: 'Tabelog',
        phone: '+81 3-3535-8005',
        instagram: '@star__bar',
        instagramUrl: 'https://www.instagram.com/star__bar/',
        website: 'https://www.starbar.jp/en',
        note: 'Online booking via Tabelog (strict 15-min late hold policy) or walk-in daily 5pm–11:30pm; classic Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Signature Ninja Ice Japanese whisky highballs and rare vintage Scotch single malts',
          gin: 'World-championship Gin Tonics, Gimlets, and classic dry Martinis',
          cognac: 'Hisashi Kishi\'s renowned silky Sidecars and rare Cognac vintages'
        },
        serves: {
          rum: 'Fresh-pressed Japanese fruit Daiquiris',
          amaro: 'Balanced vintage vermouth and classic aperitivo serves',
          champagne: 'Classic Champagne cocktails and celebratory sparkling pours'
        }
      }
    },
    {
      id: 'tyo-bar-orchard-ginza',
      country: 'tyo',
      name: 'Bar Orchard Ginza',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Fruit Mixology',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 6-chome · Sanraku Bldg 7F',
      address: 'Sanraku Bldg 7F, 6-5-16 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67125,
      lng: 139.76202,
      style: 'Theatrical Fresh-Fruit Craft Cocktail Bar',
      cats: ['top50', 'ginza'],
      photo: 'tyo-bar-orchard-ginza',
      googleRating: 4.0,
      reviewCount: 498,
      price: '$$$',
      avgDrink: '¥2,400',
      hours: 'Mon–Sat 6pm–12am · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · 6pm – 12am',
      signature: 'Liquid-Nitrogen Fruit Sorbet Cocktails, Miyazaki Mango & Crown Melon Creations',
      summary: 'Husband-and-wife duo Takuo and Sumire Miyanohara transform Japan\'s prized luxury fruits — white strawberries, Shine Muscat, Miyazaki mango — into whimsical, liquid-nitrogen-kissed cocktails on the 7th floor of Ginza\'s Sanraku Building.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bar-Orchard-Ginza.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3575-0333',
        instagram: '@barorchardginza',
        instagramUrl: 'https://www.instagram.com/barorchardginza/',
        note: 'Walk-in or phone (+81 3-3575-0333); closed Sun & holidays. Ginza table charge applies (two floors below Tender in Sanraku Bldg).'
      },
      alcohol: {
        specialties: {
          vodka: 'Ultra-fresh seasonal Japanese fruit martinis, liquid-nitrogen fruit clouds, and clarified infusions',
          gin: 'Botanical citrus and orchard-fruit signatures highlighting peak-season Japanese produce'
        },
        serves: {
          champagne: 'Fresh peach, melon, and strawberry Bellini riffs topped with Champagne',
          rum: 'Tropical Japanese citrus and mango frozen Daiquiris',
          whisky: 'Classic Scotch and Japanese whisky pours alongside the fruit basket',
          mocktails: 'Custom seasonal luxury Japanese fruit zero-proof creations'
        }
      }
    },
    {
      id: 'tyo-bulgari-ginza-bar',
      country: 'tyo',
      name: 'Bulgari Ginza Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Italian Luxury 10F',
      area: 'Ginza & Yurakucho',
      landmark: 'Bvlgari Ginza Tower 10F',
      address: 'Bvlgari Ginza Tower 10F, 2-7-12 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67281,
      lng: 139.76717,
      style: 'Roman Aperitivo & Luxury Tower Lounge',
      cats: ['top50', 'hotel', 'ginza'],
      photo: 'tyo-bulgari-ginza-bar',
      googleRating: 4.4,
      reviewCount: 325,
      price: '$$$$',
      avgDrink: '¥2,800',
      hours: 'Sun–Wed 5pm–11pm (LO 10:30pm) · Thu–Sat 5pm–1am (LO 12:30am)',
      shortHours: 'Daily · until 1am',
      signature: 'Bvlgari Cocktail, Roman Aperitivo Flights, Franciacorta & Vintage Amari',
      summary: 'A soaring double-height temple of Roman glamour atop Bvlgari Ginza Tower, pairing contemporary Italian aperitivo cocktails, vintage amari, and prestige bubbly with curated seasonal bites.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bulgari-Ginza-Bar.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/bvlgari-ginza/reserve/message',
        platform: 'TableCheck',
        phone: '+81 3-6362-0510',
        website: 'https://www.bulgarihotels.com/en_US/bvlgari-tokyo-ginza-bar-cafe/Ginza-Bar',
        note: 'Reserve 10F Bvlgari Ginza Bar seats via TableCheck or phone (+81 3-6362-0510); smart casual dress code and luxury service charge apply.'
      },
      alcohol: {
        specialties: {
          amaro: 'Rare Italian amari, artisanal vermouths, and elevated Negroni & Spritz aperitivo rituals',
          champagne: 'Prestigious Champagne and Franciacorta cuvées poured by the glass and bottle',
          wine: 'Iconic Italian Barolo, Brunello, and Super Tuscan selections from the tower cellar'
        },
        serves: {
          gin: 'Italian-botanical and Mediterranean citrus gin signatures',
          whisky: 'Fine Scotch and Japanese whisky digestif pours',
          cognac: 'Grappa, aged Cognac, and refined after-dinner spirits',
          mocktails: 'Sophisticated bitter-citrus zero-proof Italian aperitivos'
        }
      }
    },
    {
      id: 'tyo-folklore',
      country: 'tyo',
      name: 'Folklore',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.7★ Sake Craft',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'Hibiya OKUROJI · Arch G27',
      address: 'Hibiya OKUROJI G27, 1-7-1 Uchisaiwaicho, Chiyoda-ku, Tokyo 100-0011, Japan',
      lat: 35.66967,
      lng: 139.75896,
      style: 'Japanese Indigenous Spirits Mixology Bar',
      cats: ['top50', 'toprated', 'sustainable', 'heritage'],
      photo: 'tyo-folklore',
      googleRating: 4.7,
      reviewCount: 234,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Fri 4pm–11pm · Sat–Sun 2pm–11pm',
      shortHours: 'Daily · until 11pm',
      signature: 'Koji & Craft Sake Signatures, Botanical Shochu Cocktails, Regional Japanese Ferments',
      summary: 'Tucked beneath the 1910 red-brick railway arches of Hibiya OKUROJI (formerly Asia #74), Spirits & Sharing\'s Folklore celebrates Japan\'s indigenous brewing heritage — spotlighting small-batch sake, honkaku shochu, awamori, and local botanicals.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Folklore.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/folklore/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6770-8785',
        instagram: '@folklore_okuroji',
        instagramUrl: 'https://www.instagram.com/folklore_okuroji/',
        website: 'http://spirits-sharing.com/free/folklore',
        note: 'Reserve via TableCheck (Hibiya OKUROJI G27, steps from Mixology Heritage); afternoon seating opens 2pm on weekends.'
      },
      alcohol: {
        specialties: {
          sake: 'Small-producer craft sake, aged koshu, sweet-potato & barley shochu, and Okinawan awamori cocktails',
          tequila: 'Cross-cultural agave-meets-koji and Japanese citrus-salted mezcal twists'
        },
        serves: {
          whisky: 'Japanese craft distillery whiskies and grain highballs',
          gin: 'Regional Japanese craft gins infused with cedar, sansho, and tea',
          rum: 'Japanese sugarcane rums from Okinawa and Amami',
          mocktails: 'Fermented botanical, amazake, and tea zero-proof drinks'
        }
      }
    },
    {
      id: 'tyo-memento-mori',
      country: 'tyo',
      name: 'Memento Mori',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.6★ Cacao Lab',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Toranomon Hills Business Tower 3F',
      address: 'Toranomon Hills Business Tower 3F, 1-17-1 Toranomon, Minato-ku, Tokyo 105-6403, Japan',
      lat: 35.66780,
      lng: 139.74993,
      style: 'Cacao & Botanical Gastronomy Cocktail Bar',
      cats: ['top50', 'toprated', 'sustainable'],
      photo: 'tyo-memento-mori',
      googleRating: 4.6,
      reviewCount: 260,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Mon–Fri 4pm–11pm · Sat–Sun 2pm–11pm',
      shortHours: 'Daily · until 11pm',
      signature: 'Cacao Negroni, Chocolate-Husk Fizz, Single-Origin Cacao & Botanical Distillates',
      summary: 'A lush, foliage-draped Toranomon sanctuary (formerly Asia #41) dedicated to the entire cacao tree — from fruity cacao pulp and roasted nib distillates to velvety zero-waste chocolate-bark riffs on timeless classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Memento-Mori.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/memento-mori/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6206-6625',
        website: 'https://www.memento-mixology.com/',
        note: 'Reserve via TableCheck (Toranomon Hills Business Tower 3F); opens at 2pm on weekends for afternoon cacao-cocktail flights.'
      },
      alcohol: {
        specialties: {
          vodka: 'Rotary-evaporated single-origin cacao nib and pulp distillates anchoring crisp aromatic signatures',
          cognac: 'Velvety cacao-washed Cognac and dark-chocolate Alexander reinterpretations',
          gin: 'Botanical cacao-husk and forest-herb gin cocktails'
        },
        serves: {
          rum: 'Aged Caribbean rum paired with tropical cacao pulp and spice',
          whisky: 'Smoky Scotch and bourbon cacao-infused Old Fashioneds',
          amaro: 'Cacao Negronis and bitter-chocolate vermouth pours',
          mocktails: 'Zero-proof single-origin cacao tea and botanical elixirs'
        }
      }
    },
    {
      id: 'tyo-mixology-salon',
      country: 'tyo',
      name: 'Mixology Salon',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Tea Tailoring',
      area: 'Ginza & Yurakucho',
      landmark: 'GINZA SIX 13F',
      address: 'GINZA SIX 13F, 6-10-1 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.66945,
      lng: 139.76335,
      style: 'Japanese Tea-Tailored Cocktail Omakase',
      cats: ['top50', 'ginza'],
      photo: 'tyo-mixology-salon',
      googleRating: 4.5,
      reviewCount: 629,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Daily 1pm–11pm',
      shortHours: 'Daily · 1pm – 11pm',
      signature: 'Gyokuro Martini, Hojicha Old Fashioned, Oolong Milk Punch & Tea-Tasting Courses',
      summary: 'Shuzo Nagumo\'s serene cypress-counter salon on the 13th floor of GINZA SIX pioneers "Tea Tailoring," pairing ceremonial gyokuro, roasted hojicha, and smoked bancha with ultra-clean spirits in multi-course tasting flights.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Mixology-Salon.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/mixology-salon/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6280-6622',
        instagram: '@mixology_salon',
        instagramUrl: 'https://www.instagram.com/mixology_salon/',
        website: 'https://www.mixologysalon.net/',
        note: 'Reserve via TableCheck (GINZA SIX 13F); open daily from 1pm for daytime tea-cocktail omakase courses and evening pours.'
      },
      alcohol: {
        specialties: {
          gin: 'Signature Gyokuro and Sencha-infused Japanese botanical gin Martinis',
          whisky: 'Hojicha-roasted Japanese whisky Old Fashioneds and oolong highballs',
          mocktails: 'Multi-course zero-proof Japanese single-cultivar tea cocktail tastings'
        },
        serves: {
          vodka: 'Clarified green-tea and citrus-leaf vodka signatures',
          sake: 'Tea-infused shochu and junmai aperitifs',
          rum: 'Oolong and black-tea milk-clarified rum punches'
        }
      }
    },
    {
      id: 'tyo-mixology-heritage',
      country: 'tyo',
      name: 'Mixology Heritage',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.6★ Vintage Spirits',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'Hibiya OKUROJI · Arch G31',
      address: 'Hibiya OKUROJI G31, 1-7-1 Uchisaiwaicho, Chiyoda-ku, Tokyo 100-0011, Japan',
      lat: 35.66951,
      lng: 139.75896,
      style: 'Vintage-Spirit Classic Cocktail Archive',
      cats: ['top50', 'toprated', 'heritage'],
      photo: 'tyo-mixology-heritage',
      googleRating: 4.6,
      reviewCount: 127,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Mon–Fri 4pm–11pm (LO 10:15pm) · Sat–Sun & Holidays 3pm–10pm (LO 9:15pm)',
      shortHours: 'Daily · until 11pm',
      signature: '1960s-Bottle Vintage Negroni, Historic Dry Martini, Dusty Cognac Sidecar',
      summary: 'Steps from sister bar Folklore under Hibiya OKUROJI\'s century-old brick arches, Mixology Heritage recreates classic cocktails using museum-rare 1950s–1980s vintage gins, vermouths, brandies, and liqueurs alongside modern counterparts.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Mixology-Heritage.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6205-7177',
        instagram: '@mixologyheritage',
        instagramUrl: 'https://www.instagram.com/mixologyheritage/',
        website: 'http://spirits-sharing.com/free/mixology_heritage',
        note: 'Walk-in or phone (+81 3-6205-7177; Hibiya OKUROJI G31). Last order 45 min before close; cigar-friendly Saturdays only.'
      },
      alcohol: {
        specialties: {
          cognac: 'Dusty mid-century Cognac, Armagnac, and Calvados poured neat or in historic Sidecars',
          whisky: 'Rare old-bottle Scotch, bourbon, and vintage Japanese whisky comparisons',
          gin: 'Historic 1960s–1980s dry gin Martinis served alongside contemporary tastings'
        },
        serves: {
          amaro: 'Vintage Chartreuse, Campari, and old-bottling vermouth Negronis',
          rum: 'Collectible vintage Caribbean rums and historic Daiquiris',
          champagne: 'Classic Champagne cocktails poured in antique crystal'
        }
      }
    },
    {
      id: 'tyo-gen-yamamoto',
      country: 'tyo',
      name: 'Gen Yamamoto',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 8-Seat Omakase',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Azabu-Juban · Anniversary Bldg 1F',
      address: 'Anniversary Bldg 1F, 1-6-4 Azabujuban, Minato-ku, Tokyo 106-0045, Japan',
      lat: 35.65649,
      lng: 139.73420,
      style: 'Minimalist Seasonal Cocktail Tasting Counter',
      cats: ['top50', 'speakeasy', 'sustainable'],
      photo: 'tyo-gen-yamamoto',
      googleRating: 4.5,
      reviewCount: 368,
      price: '$$$$',
      avgDrink: '¥2,400',
      hours: 'Tue–Sat 3pm–11pm · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 3pm – 11pm',
      signature: '4- or 6-Course Farm-to-Glass Seasonal Japanese Produce Cocktail Tasting (¥8,800–¥11,000)',
      summary: 'At a serene, eight-seat slab of 500-year-old Mizunara oak in Azabu-Juban, master Gen Yamamoto composes quiet, meditative four- and six-course cocktail tastings showcasing micro-seasonal Japanese fruits, heirloom vegetables, and artisanal spirits.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Gen-Yamamoto.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6434-0652',
        website: 'http://www.genyamamoto.jp/',
        note: 'Advance phone reservation required (+81 3-6434-0652; 8 seats only, tasting courses ¥8,800–¥11,000). Closed Sun–Mon; EL FUJIYAMA sits directly upstairs on 2F.'
      },
      alcohol: {
        specialties: {
          sake: 'Delicate single-estate shochu, junmai sake, and artisanal Japanese rice distillates paired with peak harvest fruit',
          gin: 'Subtle Japanese craft gin courses infused with wild sansho, yuzu, and orchard botanicals'
        },
        serves: {
          wine: 'Japanese craft wines and delicate aperitif bases within seasonal tasting flights',
          whisky: 'Subtle aged Japanese whisky closing courses',
          cognac: 'Eau-de-vie and orchard brandy pairings with autumn persimmon and pear',
          mocktails: 'Low-ABV and non-alcoholic seasonal tasting adjustments with advance notice'
        }
      }
    },
    {
      id: 'tyo-liquid-factory',
      country: 'tyo',
      name: 'Liquid Factory',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.8★ Botanical Lab',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'Oku-Shibuya · Udagawacho 1F',
      address: '42-12 Udagawacho 1F, Shibuya-ku, Tokyo 150-0042, Japan',
      lat: 35.66288,
      lng: 139.69534,
      style: 'Experimental House-Infusion Craft Bar',
      cats: ['top50', 'toprated', 'sustainable'],
      photo: 'tyo-liquid-factory',
      googleRating: 4.8,
      reviewCount: 182,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Wed–Sun 5pm–1am · Mon–Tue Closed',
      shortHours: 'Wed–Sun · 5pm – 1am',
      signature: 'House-Infused Botanical Cordials, Rotating Experimental Highballs & Clarified Sours',
      summary: 'Run by Liquid Works a few steps from The Bellwood in Oku-Shibuya, this sunlit-by-day, moody-by-night laboratory lines its backbar with custom house-infused spirits, botanical cordials, and playful low-waste cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Liquid-Factory.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6416-5252',
        instagram: '@liquid.factory',
        instagramUrl: 'https://www.instagram.com/liquid.factory/',
        website: 'https://www.liquidworks-jpn.com/liquid-factory',
        note: 'Walk-in or phone (+81 3-6416-5252); closed Mon–Tue. Ideal late-night stop 1 minute from The Bellwood.'
      },
      alcohol: {
        specialties: {
          gin: 'Custom house-macerated botanical gins, spice infusions, and clarified citrus sours',
          vodka: 'Clean redistilled fruit, tea, and herb infusions powering rotating lab signatures',
          mocktails: 'Artisanal house-made botanical cordials and zero-proof lab sodas'
        },
        serves: {
          whisky: 'Infused Japanese whisky highballs and modern stirred classics',
          rum: 'Spice-steeped rum signatures and tropical riffs',
          amaro: 'House-compounded bitter aperitifs and herbal vermouth pours'
        }
      }
    },
    {
      id: 'tyo-tender',
      country: 'tyo',
      name: 'Tender',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Hard Shake Origin',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 6-chome · Sanraku Bldg 9F',
      address: 'Sanraku Bldg 9F, 6-5-16 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67125,
      lng: 139.76218,
      style: 'Grandmaster Hard-Shake Ginza Temple',
      cats: ['top50', 'ginza', 'heritage'],
      photo: 'tyo-tender',
      googleRating: 4.1,
      reviewCount: 206,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Mon–Sat 5pm–11pm · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · 5pm – 11pm',
      signature: 'Gimlet, M-30 Rain, King\'s Valley & Kazuo Uyeda\'s Iconic Hard Shake Classics',
      summary: 'Presided over by Kazuo Uyeda — the living father of Japan\'s world-famous "Hard Shake" technique — Ginza Tender (now on the 9th floor of Sanraku Bldg) delivers micro-aerated, silk-textured classics under reverent Ginza etiquette.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Tender.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3571-8343',
        note: 'Walk-ins only (phone +81 3-3571-8343 for inquiries; Sanraku Bldg 9F). Closed Sun & holidays; quiet classic Ginza etiquette, smart attire, small groups, and table charge apply.'
      },
      alcohol: {
        specialties: {
          gin: 'Kazuo Uyeda\'s iconic Hard-Shaken Gimlet, White Lady, and luminous Ginza Martinis',
          whisky: 'King\'s Valley Scotch signatures and classic Japanese whisky serves',
          cognac: 'Velvety hard-shaken Sidecars and classic French brandy standards'
        },
        serves: {
          rum: 'Precision Daiquiris and classic Bacardi cocktails',
          vodka: 'Aerated Balalaika and timeless chilled classics',
          amaro: 'Balanced vintage vermouth aperitifs'
        }
      }
    },
    {
      id: 'tyo-mori-bar',
      country: 'tyo',
      name: 'Mori Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Martini Master',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 7-chome · Laviare Ginza 7F',
      address: 'Laviare Ginza Bldg 7F, 7-5-4 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67007,
      lng: 139.76170,
      style: 'Classic Ginza Martini Sanctuary',
      cats: ['top50', 'ginza', 'heritage'],
      photo: 'tyo-mori-bar',
      googleRating: 4.0,
      reviewCount: 322,
      price: '$$$',
      avgDrink: '¥2,400',
      hours: 'Mon–Fri 4pm–1:30am · Sat 4pm–10:30pm · Sun Closed',
      shortHours: 'Mon–Sat · until 1:30am',
      signature: 'Mori Martini, Havana Martini, Classic Ginza Highballs',
      summary: 'Master Takao Mori\'s celebrated Ginza sanctuary (relocated to Laviare Ginza 7F alongside rooftop sister MORI BAR GRAN on Ginza 6-12-12 13F) is revered for Tokyo\'s definitive razor-cold Mori Martini and textbook Japanese bartending.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Mori-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3573-0610',
        website: 'https://mori.bar/',
        note: 'Walk-ins only (phone +81 3-3573-0610; Laviare Ginza 7F). Closed Sun; classic Ginza counter etiquette and table charge apply. Sister rooftop MORI BAR GRAN sits nearby at 6-12-12 Ginza 13F.'
      },
      alcohol: {
        specialties: {
          gin: 'The world-renowned Mori Martini stirred to glacial perfection and classic dry Ginza serves',
          whisky: 'Fine Scotch single malts and crisp Japanese whisky highballs'
        },
        serves: {
          rum: 'Signature Havana Martini and crisp Mojitos',
          cognac: 'Refined classic brandy cocktails and aged Cognac pours',
          amaro: 'Traditional vermouth and classic Italian aperitifs'
        }
      }
    },
    {
      id: 'tyo-little-smith',
      country: 'tyo',
      name: 'Little Smith',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Subterranean Vault',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 6-chome · B2F',
      address: '6-4-12 Ginza B2F, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67097,
      lng: 139.76106,
      style: 'Architectural Basement Classic Bar',
      cats: ['top50', 'ginza', 'speakeasy', 'heritage'],
      photo: 'tyo-little-smith',
      googleRating: 4.3,
      reviewCount: 413,
      price: '$$$',
      avgDrink: '¥2,400',
      hours: 'Mon–Sat 6pm–2am · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · until 2am',
      signature: 'Moscow Mule in Copper Mug, Seasonal Peach Bellini, Vintage Whisky & Cognac',
      summary: 'Descending two floors beneath Ginza 6-chome into a dramatic concrete-and-wood vault founded in 1993, Little Smith pairs architectural serenity and hushed acoustics with timeless classics (plus its new 2F sister lounge, The State Room).',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Little-Smith.html',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1301/A130101/13004998/',
        platform: 'Tabelog',
        phone: '+81 3-5568-1993',
        instagram: '@littlesmith1993',
        instagramUrl: 'https://www.instagram.com/littlesmith1993/',
        website: 'https://littlesmith.jp/',
        note: 'Online booking via Tabelog or phone (+81 3-5568-1993; ¥3,300 no-show cancellation policy). Closed Sun & holidays; Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep library of aged Scotch, Japanese single malts, and rare bourbon served over hand-cut ice',
          cognac: 'Collector-grade vintage Cognac, Armagnac, and Calvados pours',
          gin: 'Textbook Martinis, Gin Fizzes, and seasonal citrus twists'
        },
        serves: {
          vodka: 'House ginger-infused Moscow Mules and fresh seasonal fruit cocktails',
          champagne: 'Classic Bellinis and chilled Champagne by the glass',
          rum: 'Aged Caribbean rum neat pours and refined classics'
        }
      }
    },
    {
      id: 'tyo-apollo-bar',
      country: 'tyo',
      name: 'Apollo Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.9★ Highballs',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 8-chome · Meiko Bldg B1F',
      address: 'Meiko Bldg B1F, 8-2-15 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.66976,
      lng: 139.75943,
      style: 'High-Rated Ginza Whisky & Highball Counter',
      cats: ['top50', 'toprated', 'ginza'],
      photo: 'tyo-apollo-bar',
      googleRating: 4.9,
      reviewCount: 199,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Mon–Fri 5pm–1am · Sat 5pm–12am · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Ultra-Crisp Ginza Highball, Fresh Seasonal Fruit Cocktails, Rare Malt Flights',
      summary: 'A glowing 4.9★ Ginza 8-chome basement beloved by locals and bartenders alike, Apollo Bar elevates the Japanese whisky highball and fresh-fruit classics with surgical ice craft and refreshingly warm, approachable service.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Apollo-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6280-6282',
        instagram: '@ginza_bar.apollo',
        instagramUrl: 'https://www.instagram.com/ginza_bar.apollo/',
        website: 'https://www.apollo-bar.net/',
        note: 'Walk-in or phone (+81 3-6280-6282); closed Sun & public holidays. Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Razor-crisp Japanese whisky highballs and a curated wall of Scotch and Japanese single malts',
          beer: 'Immaculately poured Japanese draft beer served at textbook chilled temperature alongside highballs'
        },
        serves: {
          gin: 'Seasonal citrus Gin & Tonics and classic dry Martinis',
          cognac: 'Refined after-dinner Cognac and Calvados pours',
          vodka: 'Fresh-pressed seasonal fruit cocktails and crisp Moscow Mules'
        }
      }
    },
    {
      id: 'tyo-land-bar-artisan',
      country: 'tyo',
      name: 'Land Bar Artisan',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.8★ Hidden Gem',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'New Shimbashi Bldg 4F #412',
      address: 'New Shimbashi Bldg 4F #412, 2-16-1 Shimbashi, Minato-ku, Tokyo 105-0004, Japan',
      lat: 35.66646,
      lng: 139.75737,
      style: 'Antique Salon Inside Retro 1970s Complex',
      cats: ['top50', 'toprated', 'speakeasy', 'heritage'],
      photo: 'tyo-land-bar-artisan',
      googleRating: 4.8,
      reviewCount: 79,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Fri 4pm–11:30pm · Sat 4pm–11pm · Sun Closed',
      shortHours: 'Mon–Sat · until 11:30pm',
      signature: 'Herb & Amaro Classics, Precision Star-Bar-Lineage Martinis, Rare Whiskies',
      summary: 'Hidden on the 4th floor of Shimbashi\'s legendary 1970s New Shimbashi Building, Star Bar alumnus Daisuke Ito\'s antique-lined salon rewards those who find room #412 with 4.8★ classic mastery and rare herbal liqueurs.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Land-Bar-Artisan.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6206-7677',
        note: 'Walk-in or phone (+81 3-6206-7677; New Shimbashi Bldg 4F #412). Closed Sun; classic table charge applies.'
      },
      alcohol: {
        specialties: {
          amaro: 'Collectible herbal liqueurs, vintage vermouths, and artisanal bitter aperitifs',
          gin: 'Star-Bar-trained precision Martinis, Gimlets, and classic dry cocktails',
          whisky: 'Curated single malt Scotch and Japanese whisky served over hand-cut ice'
        },
        serves: {
          cognac: 'Vintage Cognac and classic Sidecars',
          rum: 'Aged rum classics and crisp Daiquiris',
          sake: 'Select Japanese botanical and umeshu pours'
        }
      }
    },
    {
      id: 'tyo-jeremiah',
      country: 'tyo',
      name: 'Jeremiah',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.9★ Shinjuku',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Shinjuku 5-chome · Q-Flat 1F',
      address: 'Q-Flat Bldg 1F, 5-4-1 Shinjuku, Shinjuku-ku, Tokyo 160-0022, Japan',
      lat: 35.69167,
      lng: 139.71062,
      style: 'Neo-Victorian Craft Cocktail Parlor',
      cats: ['top50', 'toprated', 'heritage'],
      photo: 'tyo-jeremiah',
      googleRating: 4.9,
      reviewCount: 331,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 6pm–12am (check IG for irregular holidays)',
      shortHours: 'Daily · 6pm – 12am',
      signature: 'Blue Blazer, Clarified Milk Punches, Vintage-Inspired Shinjuku Originals',
      summary: 'Named in tribute to 19th-century bartending pioneer Jerry "The Professor" Thomas, this 4.9★ Shinjuku 5-chome sanctuary pairs gleaming copper fixtures and glowing warm wood with playful culinary twists on golden-age classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Jeremiah.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6384-1201',
        instagram: '@jeremiah_tokyo',
        instagramUrl: 'https://www.instagram.com/jeremiah_tokyo/',
        note: 'Walk-ins only (phone +81 3-6384-1201 for seat availability). Open 6pm–12am with irregular holidays posted on @jeremiah_tokyo; table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Theatrical Jerry Thomas riffs, smoked bourbon signatures, and Japanese whisky classics',
          gin: 'Clarified botanical milk punches and aromatic spiced Martinis',
          amaro: 'House-blended vermouths, herbal bitters, and bittersweet vintage-era riffs'
        },
        serves: {
          tequila: 'Bright citrus-and-spice agave originals',
          rum: 'Flaming-era punch inspirations and aged rum cocktails',
          cognac: 'Classic Brandy Crustas and Japanese-accented Sazeracs'
        }
      }
    },
    {
      id: 'tyo-these',
      country: 'tyo',
      name: 'These',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Library Lounge',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Nishiazabu · Quartet Bldg 1F',
      address: 'Quartet Bldg 1F, 2-15-12 Nishiazabu, Minato-ku, Tokyo 106-0031, Japan',
      lat: 35.66132,
      lng: 139.72163,
      style: 'Late-Night Library & Fresh Fruit Lounge',
      cats: ['top50', 'speakeasy', 'heritage'],
      photo: 'tyo-these',
      googleRating: 4.4,
      reviewCount: 537,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Mon–Sat 6pm–3am · Sun 6pm–2am',
      shortHours: 'Daily · until 3am',
      signature: 'Seasonal Japanese Fresh-Fruit Cocktails, Bookshelf Salon Whisky & Late-Night Classics',
      summary: 'A Nishiazabu institution lined floor-to-ceiling with thousands of vintage volumes and plush leather armchairs, Library Lounge These stays open until 3am pouring lush fresh-fruit cocktails, rare whiskies, and cellar wines.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/These.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-5466-7331',
        instagram: '@libraryloungethese',
        instagramUrl: 'https://www.instagram.com/libraryloungethese/',
        website: 'http://these-jp.com/',
        note: 'Walk-in or phone (+81 3-5466-7331); open late daily (until 3am Mon–Sat, 2am Sun). Classic Nishiazabu table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Extensive late-night Scotch, bourbon, and Japanese whisky pours in quiet library surroundings',
          wine: 'Cellar-selected French, Italian, and New World wines poured alongside classic cocktails'
        },
        serves: {
          vodka: 'Signature seasonal fresh-fruit cocktails muddled from peak Japanese strawberries, peaches, and melons',
          champagne: 'Chilled Champagne by the glass and fresh-fruit sparkling Bellinis',
          gin: 'Crisp late-night Martinis and botanical tall drinks',
          cognac: 'Fireside-style Cognac and aged brandy digestifs'
        }
      }
    },
    {
      id: 'tyo-bar-wakabayashi',
      country: 'tyo',
      name: 'Bar Wakabayashi',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.7★ Agave Vault',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Kamata · City Plaza 3F #304',
      address: 'City Plaza Kamata 3F #304, 7-5-14 Nishi-Kamata, Ota-ku, Tokyo 144-0051, Japan',
      lat: 35.56394,
      lng: 139.71494,
      style: 'Destination Agave & Craft Cocktail Bar',
      cats: ['top50', 'toprated', 'speakeasy'],
      photo: 'tyo-bar-wakabayashi',
      googleRating: 4.7,
      reviewCount: 165,
      price: '$$',
      avgDrink: '¥1,700',
      hours: 'Mon–Tue & Thu–Sat 7pm–2am · Sun 6pm–12am · Wed Closed',
      shortHours: 'Thu–Tue · until 2am',
      signature: '250+ Artisanal Tequilas, Wild Agave Mezcals, Raicilla, Sotol & Precision Classics',
      summary: 'Worth the short train ride to Kamata in Ota-ku, this 4.7★ 50 Best Discovery treasure curates more than 250 artisanal Mexican agave spirits — from wild-harvested Oaxacan mezcals to raicilla and sotol — served with quiet Japanese rigor.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Bar-Wakabayashi.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6424-7346',
        instagram: '@barwakabayashi_tokyo',
        instagramUrl: 'https://www.instagram.com/barwakabayashi_tokyo/',
        website: 'https://bar-wakabayashi.com/',
        note: 'Walk-ins only (phone +81 3-6424-7346; Kamata, Ota-ku). Closed Wed; ideal pilgrimage for serious agave enthusiasts.'
      },
      alcohol: {
        specialties: {
          tequila: '250+ artisanal tequilas, small-batch wild-agave mezcals, raicilla, sotol, and crystalline Margaritas',
          whisky: 'Curated single malt Scotch and Japanese whiskies balancing the agave wall'
        },
        serves: {
          gin: 'Textbook Japanese dry Martinis and botanical highballs',
          rum: 'Artisanal cane spirits and crisp Daiquiris',
          amaro: 'Balanced Mezcal Negronis and herbal digestifs'
        }
      }
    },
    {
      id: 'tyo-cocktail-bar-raven',
      country: 'tyo',
      name: 'Cocktail Bar Raven',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.9★ Distiller Bar',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Koiwa · Yabuta Bldg 202',
      address: 'Yabuta Bldg 202, 1-19-32 Nishi-Koiwa, Edogawa-ku, Tokyo 133-0057, Japan',
      lat: 35.73233,
      lng: 139.88020,
      style: 'Artisanal Distiller-Led Cocktail Lab',
      cats: ['top50', 'toprated', 'sustainable'],
      photo: 'tyo-cocktail-bar-raven',
      googleRating: 4.9,
      reviewCount: 132,
      price: '$$',
      avgDrink: '¥1,800',
      hours: 'Daily 6pm–1am (check IG for irregular distillery holidays)',
      shortHours: 'Daily · 6pm – 1am',
      signature: 'House-Distilled Shirahama Triple Sec, Botanical Citrus Liqueurs & Seasonal Signatures',
      summary: 'A 4.9★ 50 Best Discovery destination in East Tokyo\'s Koiwa run by bartender-distiller Shintaro Takahashi (founder of Shirahama Distillery), pouring house-distilled botanical spirits, bespoke triple sec, and ultra-pure fruit cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Cocktail-Bar-Raven.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6801-7443',
        instagram: '@cocktail_bar_raven',
        instagramUrl: 'https://www.instagram.com/cocktail_bar_raven/',
        website: 'https://bar-raven.com/',
        note: 'Walk-in or phone (+81 3-6801-7443; Koiwa, Edogawa-ku). Check @cocktail_bar_raven before visiting for irregular distillery-production closures.'
      },
      alcohol: {
        specialties: {
          gin: 'House-distilled botanical gins and aromatic Japanese citrus distillates from Shirahama Distillery',
          sake: 'Artisanal shochu and house-made citrus triple sec liqueurs crafted from domestic harvests'
        },
        serves: {
          whisky: 'Select Japanese whiskies and classic stirred nightcaps',
          cognac: 'House triple-sec Sidecars and orchard eau-de-vie pours',
          rum: 'Bright citrus-peel Daiquiris and spiced cane serves'
        }
      }
    },
    {
      id: 'tyo-mizunara-in-tokyo',
      country: 'tyo',
      name: 'Mizunara: In Tokyo',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.9★ Kagurazaka',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Kagurazaka 3-chome · #103',
      address: '3-1-11 Kagurazaka #103, Shinjuku-ku, Tokyo 162-0825, Japan',
      lat: 35.70181,
      lng: 139.74086,
      style: 'Kagurazaka Shochu & Single Malt Salon',
      cats: ['top50', 'toprated', 'heritage'],
      photo: 'tyo-mizunara-in-tokyo',
      googleRating: 4.9,
      reviewCount: 88,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Tue–Thu 7pm–1am · Fri–Sat 7pm–2am · Sun 7pm–12am · Mon Closed',
      shortHours: 'Tue–Sun · until 2am',
      signature: 'Rare Mizunara-Cask Single Malts, Artisanal Shochu Flights & Classic Japanese Cocktails',
      summary: 'A 2026 addition to 50 Best Discovery and sister to Hong Kong\'s celebrated Mizunara: The Library, this serene 4.9★ Kagurazaka salon showcases rare single malt whiskies, small-batch honkaku shochu, and poised Japanese hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Mizunara-In-Tokyo.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/mizunaraintokyo/reserve/message',
        platform: 'TableCheck',
        phone: '+81 3-6265-0064',
        instagram: '@mizunaraintokyo',
        instagramUrl: 'https://www.instagram.com/mizunaraintokyo/',
        website: 'https://mizunaraintokyo.com/',
        note: 'Reserve via TableCheck or phone (+81 3-6265-0064); closed Mon. Tucked along Kagurazaka\'s cobblestone lanes.'
      },
      alcohol: {
        specialties: {
          whisky: 'Independent-bottling Scotch, Japanese Mizunara-oak finishes, and rare single malt flights',
          sake: 'Curated honkaku shochu, aged awamori, and terroir-driven Japanese craft cocktails'
        },
        serves: {
          gin: 'Japanese craft gin classics and seasonal yuzu-botanical Martinis',
          cognac: 'Refined vintage Cognac and fruit eau-de-vie pours',
          amaro: 'Bitter-sweet herbal aperitifs and classic Negronis'
        }
      }
    },
    {
      id: 'tyo-old-imperial-bar',
      country: 'tyo',
      name: 'Old Imperial Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · 4.6★ 1923 Icon',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'Imperial Hotel Tokyo · Main Bldg MF',
      address: 'Imperial Hotel Tokyo Main Bldg Mezzanine, 1-1-1 Uchisaiwaicho, Chiyoda-ku, Tokyo 100-8558, Japan',
      lat: 35.67190,
      lng: 139.75899,
      style: 'Frank Lloyd Wright Historic Hotel Bar',
      cats: ['top50', 'toprated', 'hotel', 'heritage'],
      photo: 'tyo-old-imperial-bar',
      googleRating: 4.6,
      reviewCount: 450,
      price: '$$$$',
      avgDrink: '¥2,600',
      hours: 'Daily 11:30am–12am (LO 11:30pm)',
      shortHours: 'Daily · 11:30am – 12am',
      signature: 'Mount Fuji (est. 1924), Imperial Dry Martini, Vintage Japanese Whisky',
      summary: 'Preserving original Oya-stone terracotta carvings and a mural rescued from Frank Lloyd Wright\'s 1923 Imperial Hotel, this 4.6★ 50 Best Discovery landmark has poured its signature Mount Fuji cocktail for over a century.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Old-Imperial-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3539-8088',
        instagram: '@imperialhotel_jp_official',
        instagramUrl: 'https://www.instagram.com/imperialhotel_jp_official/',
        website: 'https://www.imperialhotel.co.jp/en/tokyo/restaurant/old-imperialbar',
        note: 'Walk-ins welcome daily 11:30am–12am (phone +81 3-3539-8088 for inquiries); completely non-smoking, smart casual attire, hotel service charge applies.'
      },
      alcohol: {
        specialties: {
          gin: 'The historic 1924 Mount Fuji cocktail and grand-hotel Dry Martinis',
          whisky: 'Aged Japanese single malts, heritage Scotch blends, and bespoke Old Fashioneds',
          cognac: 'Classic grand-hotel Sidecars and rare French Cognac digestifs'
        },
        serves: {
          champagne: 'Classic Champagne cocktails and grand-hotel sparkling pours',
          wine: 'Imperial Hotel cellar Burgundy, Bordeaux, and fine Japanese wines',
          beer: 'Crisp hotel-poured Japanese draft lager from midday onward',
          mocktails: 'Timeless non-alcoholic hotel mocktails'
        }
      }
    },
    {
      id: 'tyo-sakurai',
      country: 'tyo',
      name: 'Sakurai',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: 'The 50 · Tea Bar Salon',
      area: 'Akasaka & Aoyama',
      landmark: 'Minami-Aoyama · Spiral Bldg 5F',
      address: 'Spiral Bldg 5F, 5-6-23 Minami-Aoyama, Minato-ku, Tokyo 107-0062, Japan',
      lat: 35.66357,
      lng: 139.71176,
      style: 'Artisanal Japanese Tea & CHASYU Cocktail Bar',
      cats: ['top50', 'sustainable', 'heritage'],
      photo: 'tyo-sakurai',
      googleRating: 3.5,
      reviewCount: 203,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Day Tea: Mon–Fri 11am–7pm, Sat–Sun 11am–8pm · Bar Time: Mon–Fri 7pm–11pm (LO 9:30pm)',
      shortHours: 'Mon–Fri Bar · 7pm – 11pm',
      signature: 'Gyokuro Martini, Hojicha Toddy, Bancha Negroni & CHASYU Tea-Infused Spirits',
      summary: 'A luminous eight-seat copper-and-wood teahouse inside Aoyama\'s iconic Spiral Building, Sakurai Japanese Tea Experience transforms on weekday evenings into an intimate 50 Best Discovery bar uniting freshly roasted teas with house-steeped CHASYU spirits.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Japan/Tokyo/Sakurai.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/sakurai-tea/reserve/message',
        platform: 'TableCheck',
        phone: '+81 3-6451-1539',
        instagram: '@sakurai_tea_shop',
        instagramUrl: 'https://www.instagram.com/sakurai_tea_shop/',
        website: 'https://sakurai-tea.jp/en/experience-bartime',
        note: 'Reserve via TableCheck (max 4 guests; 90-min seating; Bar Time weekdays 7pm–11pm with ¥500 cover charge; irregular holidays).'
      },
      alcohol: {
        specialties: {
          sake: 'Proprietary CHASYU tea-infused Japanese spirits and shochu steeped with freshly roasted leaves',
          amaro: 'Signature Bancha Negroni layering house-roasted green tea over bitter Italian aperitifs',
          mocktails: 'Museum-grade single-estate gyokuro, sencha, and freshly roasted hojicha ceremonial flights'
        },
        serves: {
          gin: 'Signature Gyokuro Martini blending cold-brewed shade-grown tea with dry gin',
          whisky: 'Warm aromatic Hojicha Toddy and roasted-tea spirit serves'
        }
      }
    },

    // ==================== PART B: CENTRAL TOKYO 4.6★–5.0★ GOOGLE TOP BARS (36 BARS) ====================
    {
      id: 'tyo-spirits-bar-sunface',
      country: 'tyo',
      name: 'Spirits Bar Sunface',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Above Benfiddich',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Nishi-Shinjuku · Yamatoya Bldg 10F',
      address: 'Yamatoya Bldg 10F, 1-13-7 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023, Japan',
      lat: 35.68945,
      lng: 139.69664,
      style: 'Rare Rum, Malt & Seasonal Fruit Sanctuary',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-spirits-bar-sunface',
      googleRating: 4.7,
      reviewCount: 407,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Sat 6pm–1am · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Rare Caribbean Rum Flights, Vintage Japanese Whisky, Fresh Japanese Fruit Classics',
      summary: 'Sitting one floor directly above Bar Benfiddich on the 10th floor of Yamatoya Building, Koji Esashi\'s warmly lit 4.7★ counter pairs an encyclopedic wall of single-cask rums and rare whiskies with exquisite seasonal fruit cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6302-0809',
        instagram: '@koji.esashi',
        instagramUrl: 'https://www.instagram.com/koji.esashi/',
        note: 'Walk-in or phone (+81 3-6302-0809, best 6pm–8pm; Yamatoya Bldg 10F directly above Bar Benfiddich). Closed Sun & holidays.'
      },
      alcohol: {
        specialties: {
          rum: 'Collector-grade vintage Jamaican, Caroni, and Martinique rhum agricole pours plus bespoke rum classics',
          whisky: 'Independent-bottling Scotch single malts and coveted Japanese whisky pours'
        },
        serves: {
          tequila: 'Artisanal blanco, reposado, and small-batch mezcal tastings',
          gin: 'Fresh-pressed Japanese citrus and seasonal fruit gin cocktails',
          cognac: 'Fine aged Cognac and Calvados digestifs'
        }
      }
    },
    {
      id: 'tyo-campbelltoun-loch',
      country: 'tyo',
      name: 'Campbelltoun Loch',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 8-Seat Scotch Shrine',
      area: 'Ginza & Yurakucho',
      landmark: 'Yurakucho · Matsui Bldg B1F',
      address: 'Matsui Bldg B1F, 1-6-8 Yurakucho, Chiyoda-ku, Tokyo 100-0006, Japan',
      lat: 35.67351,
      lng: 139.76094,
      style: 'Cult Subterranean Single-Malt Whisky Shrine',
      cats: ['toprated', 'ginza', 'speakeasy', 'heritage'],
      photo: 'tyo-campbelltoun-loch',
      googleRating: 4.9,
      reviewCount: 104,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 5pm–12am',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'Springbank & Campbeltown Rarities, Independent-Bottling Scotch & Old Japanese Malts',
      summary: 'A legendary eight-seat basement cubbyhole on the Yurakucho–Ginza border packed floor-to-ceiling with Springbank, Longrow, Cadenhead\'s, and unicorn independent-bottling malts poured by deeply knowledgeable whisky obsessives.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3501-5305',
        note: 'Walk-ins only (8 counter seats; phone +81 3-3501-5305 for inquiries). Small groups of 1–2 strongly preferred; open daily 5pm–12am.'
      },
      alcohol: {
        specialties: {
          whisky: 'Extraordinary library of Campbeltown Springbank, Kilkerran, dusty independent Scotch bottlings, and rare Japanese single malts'
        },
        serves: {
          rum: 'Select independent-bottler Demerara and Jamaican cask-strength rums',
          cognac: 'Small-batch vintage Armagnac and Cognac single casks',
          gin: 'Classic gin highballs and crisp palates cleansers'
        }
      }
    },
    {
      id: 'tyo-bar-yu-nagi',
      country: 'tyo',
      name: 'BAR yu-nagi',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Farm Fruit Ginza',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 6-chome · Kinomi Bldg B1F',
      address: 'Kinomi Bldg B1F, 6-8-6 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67023,
      lng: 139.76317,
      style: 'Farm-Direct Seasonal Fruit Cocktail Bar',
      cats: ['toprated', 'ginza', 'sustainable'],
      photo: 'tyo-bar-yu-nagi',
      googleRating: 4.7,
      reviewCount: 116,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Mon–Fri 6pm–2am · Sat 6pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · until 2am',
      signature: 'Direct-From-Orchard Japanese Fruit & Vegetable Cocktails, Ginza Classics',
      summary: 'A welcoming 4.7★ Ginza 6-chome basement celebrated for direct relationships with Japanese organic orchards, turning heirloom tomatoes, yuzu, figs, and peaches into vividly pure cocktails alongside crisp classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3572-9977',
        instagram: '@bar_yunagi',
        instagramUrl: 'https://www.instagram.com/bar_yunagi/',
        website: 'https://ginza-bar.com/',
        note: 'Phone reservation (+81 3-3572-9977) or walk-in; closed Sun. Classic Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          vodka: 'Ultra-fresh farm-direct Japanese fruit and garden vegetable cocktails pressed to order',
          gin: 'Seasonal citrus, herb, and craft Japanese gin signatures'
        },
        serves: {
          whisky: 'Japanese whisky highballs and classic single malt pours',
          champagne: 'Fresh-fruit Champagne Bellinis and sparkling aperitifs',
          mocktails: 'Custom orchard-fruit non-alcoholic creations'
        }
      }
    },
    {
      id: 'tyo-bar-kage',
      country: 'tyo',
      name: 'BAR KAGE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Ginza Basement',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 6-chome · Sakae Bldg B1F',
      address: 'Sakae Bldg B1F, 6-3-6 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67149,
      lng: 139.76135,
      style: 'Intimate Classic Ginza Whisky Counter',
      cats: ['toprated', 'ginza', 'speakeasy'],
      photo: 'tyo-bar-kage',
      googleRating: 4.7,
      reviewCount: 93,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Mon–Fri 6pm–1am · Sat 6pm–11pm · Sun Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Hand-Cut Ice Single Malts, Classic Ginza Martinis & Bespoke Nightcaps',
      summary: 'A discreet 4.7★ wood-paneled basement hideaway in Ginza 6-chome offering quiet refuge, immaculate classic cocktail technique, and a deeply curated backbar of Scotch and Japanese whiskies.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6252-5044',
        website: 'https://www.barkage.com/',
        note: 'Phone reservation (+81 3-6252-5044) or walk-in; closed Sun. Intimate Ginza basement counter with table charge.'
      },
      alcohol: {
        specialties: {
          whisky: 'Curated single malt Scotch, bourbon, and aged Japanese whisky over hand-carved crystal ice',
          gin: 'Razor-sharp dry Martinis and classic Ginza stirred serves'
        },
        serves: {
          cognac: 'Fine aged Cognac and Calvados after-dinner pours',
          amaro: 'Classic Negronis and vintage vermouth aperitifs',
          rum: 'Aged rum neat pours and Daiquiris'
        }
      }
    },
    {
      id: 'tyo-main-bar-ilm',
      country: 'tyo',
      name: "MAIN BAR 'ilm",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Late-Night Ginza',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 7-chome · THE CITY 2F',
      address: 'THE CITY Ginza 2F, 7-2-16 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67051,
      lng: 139.75986,
      style: 'Late-Night Modern Classic Ginza Bar',
      cats: ['toprated', 'ginza'],
      photo: 'tyo-main-bar-ilm',
      googleRating: 4.9,
      reviewCount: 149,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Daily 7pm–5am',
      shortHours: 'Daily · 7pm – 5am',
      signature: 'Bespoke Seasonal Cocktails, Smoked Whisky Classics & Late-Night Martini Craft',
      summary: 'A sleek 4.9★ Ginza 7-chome destination that keeps authentic Japanese craft bartending alive all the way until 5am — beloved by industry insiders and night owls for tailored seasonal drinks and warm hospitality.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6822-7842',
        note: 'Phone reservation (+81 3-6822-7842) or walk-in daily 7pm–5am; ¥1,000 Ginza table charge applies.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese whisky, Scotch single malts, and smoky late-night Old Fashioned signatures',
          gin: 'Crisp modern classic Martinis and seasonal citrus-botanical gin creations'
        },
        serves: {
          rum: 'Aged rum classics and spiced dark-spirit serves',
          cognac: 'Velvety Sidecars and late-night Cognac pours',
          vodka: 'Fresh-fruit martinis and espresso-accented nightcaps'
        }
      }
    },
    {
      id: 'tyo-ginza-bar-calma',
      country: 'tyo',
      name: 'Ginza Bar Calma',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 700+ Reviews',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 7-chome · Togo Bldg 2FB',
      address: 'Togo Bldg 2FB, 7-3-16 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67060,
      lng: 139.76045,
      style: 'Acclaimed Late-Night Ginza Craft Sanctuary',
      cats: ['toprated', 'ginza'],
      photo: 'tyo-ginza-bar-calma',
      googleRating: 4.8,
      reviewCount: 704,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 6pm–4am',
      shortHours: 'Daily · 6pm – 4am',
      signature: 'Bespoke Fruit & Tea Cocktails, Classic Whisky Sours & Late-Night Ginza Classics',
      summary: 'With over 700 glowing reviews at 4.8★ (plus sister Calma HANARE nearby), Ginza Bar Calma wins travelers and Tokyoites alike with attentive English-friendly bartenders, custom seasonal drinks, and doors open daily until 4am.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1301/A130101/13266435/',
        platform: 'Tabelog',
        phone: '+81 70-4020-7900',
        note: 'Online booking via Tabelog or phone (+81 70-4020-7900); open daily 6pm–4am directly above Sukiyabashi Samboa in Togo Bldg.'
      },
      alcohol: {
        specialties: {
          whisky: 'Accessible flights of Japanese whisky, Scotch malts, and textbook Whisky Sours',
          gin: 'Tailored Japanese craft gin cocktails infused with seasonal citrus and botanicals'
        },
        serves: {
          rum: 'Crisp Daiquiris and spiced aged rum pours',
          vodka: 'Fresh seasonal fruit creations and velvety Espresso Martinis',
          amaro: 'Balanced Negronis and Italian aperitivo riffs',
          mocktails: 'Custom fresh-fruit zero-proof mocktails crafted to taste'
        }
      }
    },
    {
      id: 'tyo-samboa-bar-ginza',
      country: 'tyo',
      name: 'Samboa Bar (Ginza 7-chome)',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Iconic Highballs',
      area: 'Ginza & Yurakucho',
      landmark: 'Sukiyabashi Samboa · Togo Bldg 1F',
      address: 'Togo Bldg 1F, 7-3-16 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.67060,
      lng: 139.76061,
      style: 'Historic Standing & Counter Highball Temple',
      cats: ['toprated', 'ginza', 'heritage'],
      photo: 'tyo-samboa-bar-ginza',
      googleRating: 4.6,
      reviewCount: 140,
      price: '$$',
      avgDrink: '¥1,500',
      hours: 'Mon–Fri 3pm–12am · Sat–Sun 3pm–1am',
      shortHours: 'Daily · from 3pm',
      signature: 'Ice-Free Freezer-Chilled Kakubin Highball, Classic Standing Ginza Counter',
      summary: 'Officially Sukiyabashi Samboa — carrying the storied 1918 Kansai Samboa lineage into Ginza 7-chome — this 4.6★ standing-and-counter temple serves Tokyo\'s purest ice-free, freezer-chilled whisky highballs starting at 3pm daily.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3572-5466',
        website: 'https://www.samboa.bar/',
        note: 'Walk-in or phone (+81 3-3572-5466; Sukiyabashi Samboa, Togo Bldg 1F below Ginza Bar Calma). Open daily from 3pm.'
      },
      alcohol: {
        specialties: {
          whisky: 'Signature ice-free Samboa Highballs poured from frozen glassware with chilled soda and lemon twist',
          beer: 'Crisp, foam-perfected Japanese draft lager poured for afternoon standing drinkers'
        },
        serves: {
          gin: 'Brisk, no-nonsense Gin & Tonics and classic Gimlets',
          cognac: 'Simple neat brandy pours and timeless Sidecars'
        }
      }
    },
    {
      id: 'tyo-bar-musashi',
      country: 'tyo',
      name: 'Bar Musashi',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Ginza Malt Vault',
      area: 'Ginza & Yurakucho',
      landmark: 'Ginza 8-chome · Tosei Bldg B1F',
      address: 'Tosei Bldg B1F, 8-10-7 Ginza, Chuo-ku, Tokyo 104-0061, Japan',
      lat: 35.66761,
      lng: 139.76225,
      style: 'Classic Subterranean Ginza Whisky Vault',
      cats: ['toprated', 'ginza', 'speakeasy', 'heritage'],
      photo: 'tyo-bar-musashi',
      googleRating: 4.6,
      reviewCount: 99,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Mon–Sat 6pm–2am · Sun Closed',
      shortHours: 'Mon–Sat · until 2am',
      signature: 'Rare Japanese Whisky Library, Classic Stirred Cocktails & Artisanal Shochu',
      summary: 'Descending beneath Ginza 8-chome into a hushed subterranean vault lined with glowing bottles, 4.6★ Bar Musashi rewards seekers of rare Japanese whiskies, classic stirred cocktails, and old-school late-night Ginza hospitality.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-5537-6634',
        note: 'Phone reservation (+81 3-5537-6634) or walk-in; closed Sun. Open Mon–Sat until 2am with Ginza table charge.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep cellar of aged Japanese single malts, rare blends, and classic Scotch drams',
          sake: 'Small-batch aged honkaku shochu and rare Japanese spirits'
        },
        serves: {
          gin: 'Classic Ginza Martinis and brisk botanical highballs',
          cognac: 'Aged Cognac and Calvados pours',
          amaro: 'Traditional vermouth and herbal nightcaps'
        }
      }
    },
    {
      id: 'tyo-royal-bar',
      country: 'tyo',
      name: 'Royal Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 1961 Counter',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'Palace Hotel Tokyo 1F',
      address: 'Palace Hotel Tokyo 1F, 1-1-1 Marunouchi, Chiyoda-ku, Tokyo 100-0005, Japan',
      lat: 35.68450,
      lng: 139.76125,
      style: 'Restored 1961 Grand Hotel Martini Bar',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'tyo-royal-bar',
      googleRating: 4.6,
      reviewCount: 112,
      price: '$$$$',
      avgDrink: '¥2,700',
      hours: 'Mon–Fri 5pm–11:30pm · Sat–Sun 3pm–11:30pm',
      shortHours: 'Daily · until 11:30pm',
      signature: 'Mr. Martini Lineage Dry Martini, Palace Hotel Classic Whisky & Seasonal Cocktails',
      summary: 'Anchored by the meticulously restored original 1961 mahogany bar counter once tended by legendary "Mr. Martini" Kiyoshi Imai, Palace Hotel Tokyo\'s 4.6★ Royal Bar embodies understated imperial Marunouchi grace.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3211-5318',
        instagram: '@palacehoteltokyo',
        instagramUrl: 'https://www.instagram.com/palacehoteltokyo/',
        website: 'https://en.palacehoteltokyo.com/restaurant/royal-bar/',
        note: 'Walk-ins only (Palace Hotel Tokyo 1F; phone +81 3-3211-5318 for inquiries). Smart casual attire and hotel service charge apply.'
      },
      alcohol: {
        specialties: {
          gin: 'Legendary Kiyoshi Imai–lineage Dry Martinis stirred at the historic 1961 mahogany counter',
          whisky: 'Prestige Japanese single malts and vintage Scotch pours'
        },
        serves: {
          cognac: 'Grand-hotel Sidecars and rare XO Cognac pours',
          champagne: 'Fine Champagne cuvées by the glass and bottle',
          wine: 'Sommelier-selected Burgundy and Bordeaux pours',
          mocktails: 'Refined zero-proof grand-hotel mocktails'
        }
      }
    },
    {
      id: 'tyo-low-non-bar',
      country: 'tyo',
      name: 'Low-Non-Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Zero-Proof Pioneer',
      area: 'Marunouchi, Hibiya & Shimbashi',
      landmark: 'mAAch ecute Kanda Manseibashi 1F',
      address: 'mAAch ecute Kanda Manseibashi 1F-S10, 1-25-4 Kanda Sudacho, Chiyoda-ku, Tokyo 101-0041, Japan',
      lat: 35.69735,
      lng: 139.76994,
      style: 'Pioneering Low-ABV & Zero-Proof Cocktail Bar',
      cats: ['toprated', 'sustainable', 'heritage'],
      photo: 'tyo-low-non-bar',
      googleRating: 4.7,
      reviewCount: 185,
      price: '$$',
      avgDrink: '¥1,600',
      hours: 'Tue–Fri 5pm–11pm · Sat–Sun 2pm–10pm · Mon Closed',
      shortHours: 'Tue–Sun · until 11pm',
      signature: 'Zero-Proof Smoked Tea Negroni, Botanical Non-Alcoholic Distillates & Low-ABV Flights',
      summary: 'Housed inside the historic 1912 red-brick arches of former Manseibashi Station beside the Kanda River, Japan\'s pioneering 4.7★ Low-Non-Bar applies rotary distillation, smoking, and spice infusions to deeply layered zero- and low-ABV cocktails.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1310/A131002/13261575/',
        platform: 'Tabelog',
        phone: '+81 3-4362-0377',
        website: 'https://cocktailworks001.wixsite.com/lownonbar',
        note: 'Online booking via Tabelog or walk-in (+81 3-4362-0377); closed Mon. Every signature can be ordered 0.0% ABV or gently low-ABV.'
      },
      alcohol: {
        specialties: {
          mocktails: 'Tokyo\'s benchmark zero-proof botanical distillates, smoked tea mocktails, and zero-ABV Negroni/Martini riffs'
        },
        serves: {
          gin: 'Delicate low-ABV botanical gin spritzes and tea highballs',
          amaro: 'Low-proof bitter aperitivo and vermouth spritzes',
          sake: 'Light seasonal Japanese citrus and sake-accented low-ABV serves'
        }
      }
    },
    {
      id: 'tyo-shinjuku-whisky-salon',
      country: 'tyo',
      name: 'Shinjuku Whisky Salon',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 2,371 Reviews',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Shinjuku 3-chome · Sato Bldg 3F',
      address: 'Sato Bldg 3F, 3-12-1 Shinjuku, Shinjuku-ku, Tokyo 160-0022, Japan',
      lat: 35.69164,
      lng: 139.70606,
      style: 'Master of Whisky Flagship Tasting Salon',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-shinjuku-whisky-salon',
      googleRating: 4.9,
      reviewCount: 2371,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Daily 3pm–2am',
      shortHours: 'Daily · 3pm – 2am',
      signature: 'Guided Japanese & Scotch Whisky Flights, Ichiro\'s Malt Rarities & Whisky Cocktails',
      summary: 'Led by certified Master of Whisky Kazunori Shizuya and backed by 2,371 reviews at 4.9★, this warm Shinjuku Sanchome flagship pairs 500+ rare Japanese and Scottish bottlings with thoughtful English-friendly tasting flights from 3pm daily.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1304/A130401/13234250/',
        platform: 'Tabelog',
        phone: '+81 3-3353-5888',
        website: 'https://www.royalmile.tokyo/',
        note: 'Online booking via Tabelog or phone (+81 3-3353-5888); open daily 3pm–2am with table charge. Sister BAR LIVET is 2 minutes away.'
      },
      alcohol: {
        specialties: {
          whisky: '500+ Japanese whiskies (Chichibu, Yamazaki, Yoichi) and rare Scotch single malts plus guided tasting flights',
          gin: 'Japanese craft gin cocktails and aromatic whisky-barrel-rested Martinis'
        },
        serves: {
          cognac: 'Collector Cognac and Calvados pairings',
          rum: 'Cask-strength independent-bottler aged rums',
          amaro: 'Whisky-forward Boulevadiers and classic vermouth cocktails'
        }
      }
    },
    {
      id: 'tyo-bar-livet',
      country: 'tyo',
      name: 'BAR LIVET',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 600+ Whiskies',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Shinjuku 3-chome · IS Bldg 4F',
      address: 'IS Bldg 4F, 3-6-3 Shinjuku, Shinjuku-ku, Tokyo 160-0022, Japan',
      lat: 35.69113,
      lng: 139.70557,
      style: 'Vintage Whisky & Handmade Bonbon Bar',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-bar-livet',
      googleRating: 4.8,
      reviewCount: 1171,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Daily 5pm–2am',
      shortHours: 'Daily · 5pm – 2am',
      signature: '600+ Single Malts, Aviation Sour & Artisanal Whisky-Chocolate Bonbons',
      summary: 'The intimate 4.8★ sister bar to Shinjuku Whisky Salon (1,171 reviews) houses 600+ whiskies — from vintage Speyside malts to scarce Japanese casks — paired with handmade chocolate bonbons and sparkling classic cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6273-2635',
        website: 'https://www.royalmile.tokyo/',
        note: 'Phone reservation (+81 3-6273-2635) or walk-in daily 5pm–2am; sister bar to Shinjuku Whisky Salon.'
      },
      alcohol: {
        specialties: {
          whisky: '600+ vintage Scotch, bourbon, and Japanese whiskies paired with house-crafted chocolate bonbons',
          gin: 'Signature Aviation Sour and crisp Japanese botanical classics'
        },
        serves: {
          cognac: 'Aged Cognac and single-estate Armagnac digestifs',
          rum: 'Dark aged Caribbean rum pours paired with artisanal cacao',
          amaro: 'Classic bitter-sweet stirred cocktails'
        }
      }
    },
    {
      id: 'tyo-bar-composition',
      country: 'tyo',
      name: 'Bar Composition',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 800 Reviews',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Nishi-Shinjuku · Life Bldg B1F',
      address: 'Shinjuku Nishiguchi Life Bldg B1F, 1-15-7 Nishi-Shinjuku, Shinjuku-ku, Tokyo 160-0023, Japan',
      lat: 35.68869,
      lng: 139.69714,
      style: 'Hidden Subterranean Nishi-Shinjuku Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-bar-composition',
      googleRating: 4.8,
      reviewCount: 800,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Daily 5pm–2am',
      shortHours: 'Daily · 5pm – 2am',
      signature: 'Bespoke Seasonal Cocktails, Clarified Negronis & Single Malt Highballs',
      summary: 'Tucked below street level just a two-minute walk from Benfiddich, 4.8★ Bar Composition (800 reviews) charms guests with sleek candlelit atmosphere, balanced modern-classic cocktails, and gracious hospitality until 2am daily.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6258-0799',
        website: 'https://www.barcomposition.com/',
        note: 'Phone reservation (+81 3-6258-0799) or walk-in daily 5pm–2am; hidden Nishi-Shinjuku basement sanctuary.'
      },
      alcohol: {
        specialties: {
          amaro: 'Silky clarified Negronis, house vermouth blends, and herbaceous stirred nightcaps',
          whisky: 'Japanese whisky flights, smoky highballs, and bespoke bourbon signatures'
        },
        serves: {
          gin: 'Seasonal citrus-botanical gin cocktails and dry Martinis',
          vodka: 'Velvety Espresso Martinis and fresh Japanese fruit creations',
          rum: 'Aged rum classics and spiced Daiquiris'
        }
      }
    },
    {
      id: 'tyo-3rd-place-whisky-bar',
      country: 'tyo',
      name: '3rd Place - Whisky Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · Shinjuku Gem',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Shinjuku 4-chome · Mitsuboshi 4F',
      address: 'Mitsuboshi Bldg 4F, 4-2-25 Shinjuku, Shinjuku-ku, Tokyo 160-0022, Japan',
      lat: 35.68847,
      lng: 139.70309,
      style: 'Late-Night Intimate Whisky Hideaway',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-3rd-place-whisky-bar',
      googleRating: 5.0,
      reviewCount: 78,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon–Sat 7pm–4am · Sun Closed',
      shortHours: 'Mon–Sat · until 4am',
      signature: 'Rare Japanese & Scotch Malts, Bespoke Whisky Cocktails & Late-Night Pours',
      summary: 'Holding a spotless 5.0★ rating in Shinjuku 4-chome, this warm fourth-floor sanctuary stays open until 4am pouring rare Japanese single malts, independent Scotch bottles, and tailor-made classic cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6380-5160',
        note: 'Walk-in or phone (+81 3-6380-5160); closed Sun. Cozy Shinjuku 4F hideaway open Mon–Sat 7pm–4am.'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare Japanese whiskies, independent Scotch casks, and tailored late-night whisky cocktails'
        },
        serves: {
          gin: 'Japanese craft gin & tonics and bespoke stirred Martinis',
          rum: 'Small-batch aged rum pours',
          cognac: 'Refined digestif brandy pours'
        }
      }
    },
    {
      id: 'tyo-araku',
      country: 'tyo',
      name: 'ARAKU',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Golden Gai Icon',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Golden Gai · G2 Street 2F',
      address: 'Golden Gai G2 Street 2F, 1-1-9 Kabukicho, Shinjuku-ku, Tokyo 160-0021, Japan',
      lat: 35.69370,
      lng: 139.70490,
      style: 'Welcoming Golden Gai Craft & Shochu Bar',
      cats: ['toprated', 'heritage', 'speakeasy'],
      photo: 'tyo-araku',
      googleRating: 4.6,
      reviewCount: 279,
      price: '$$',
      avgDrink: '¥1,500',
      hours: 'Sun–Thu 7pm–1am · Fri–Sat 7pm–1:30am',
      shortHours: 'Daily · until 1:30am',
      signature: 'Artisanal Shochu & Awamori, Yuzu Sours & Japanese Whisky Highballs',
      summary: 'A standout 4.6★ second-floor haven along Shinjuku Golden Gai\'s G2 alley, ARAKU welcomes locals and visitors alike with genuine warmth, thoughtfully sourced Japanese whisky and shochu, and zero tourist gimmicks.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-5272-1651',
        note: 'Walk-ins only (Golden Gai G2 St 2F; phone +81 3-5272-1651). Standard Golden Gai seating charge applies; best for solo guests or pairs.'
      },
      alcohol: {
        specialties: {
          sake: 'Curated honkaku shochu, Okinawan awamori, and fragrant Japanese yuzu-shochu sours',
          whisky: 'Approachable Japanese single malts and crisp late-night highballs'
        },
        serves: {
          gin: 'Japanese craft gin sodas and refreshing citrus serves',
          beer: 'Chilled Japanese bottled lagers'
        }
      }
    },
    {
      id: 'tyo-bar-palinka',
      country: 'tyo',
      name: 'Bar Pálinka',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Fruit Brandy Salon',
      area: 'Shinjuku & Kagurazaka',
      landmark: 'Kagurazaka 3-chome · 2F',
      address: '3-6-63 Kagurazaka 2F, Shinjuku-ku, Tokyo 162-0825, Japan',
      lat: 35.70101,
      lng: 139.73962,
      style: 'Artisanal Hungarian Fruit Brandy & Cocktail Bar',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-bar-palinka',
      googleRating: 4.8,
      reviewCount: 119,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Wed–Mon 4pm–12am · Tue Closed',
      shortHours: 'Wed–Mon · 4pm – 12am',
      signature: 'Single-Orchard Hungarian Pálinka Flights, Apricot & Sour-Cherry Eau-de-Vie Cocktails',
      summary: 'Tucked along cobblestone Kagurazaka steps from Mizunara: In Tokyo, Japan\'s premier 4.8★ Hungarian pálinka specialist pours pure orchard-distilled apricot, quince, elderberry, and plum eaux-de-vie alongside aromatic seasonal cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6265-0544',
        instagram: '@barpalinka',
        instagramUrl: 'https://www.instagram.com/barpalinka/',
        website: 'https://www.palinka.bar/',
        note: 'Phone reservation (+81 3-6265-0544) or walk-in; closed Tue. Opens 4pm for afternoon fruit-brandy flights.'
      },
      alcohol: {
        specialties: {
          cognac: 'Japan\'s deepest collection of artisanal Hungarian fruit pálinka, orchard eaux-de-vie, and rare brandies'
        },
        serves: {
          gin: 'Orchard-fruit botanical gin cocktails and floral Martinis',
          wine: 'Hungarian Tokaji and dry Central European cellar wines',
          whisky: 'Select single malts and fruit-cask finishes'
        }
      }
    },
    {
      id: 'tyo-aloha-whisky',
      country: 'tyo',
      name: 'Aloha Whisky',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Bar of the Year',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Nishi-Ikebukuro · Izumi Bldg 3B',
      address: 'Izumi Bldg 3B, 3-29-11 Nishi-Ikebukuro, Toshima-ku, Tokyo 171-0021, Japan',
      lat: 35.73149,
      lng: 139.70673,
      style: 'Award-Winning Rare Whisky Library',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-aloha-whisky',
      googleRating: 4.9,
      reviewCount: 162,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Sun–Mon 6pm–11pm · Tue–Sat 6pm–12am',
      shortHours: 'Daily · from 6pm',
      signature: '600+ Rare Japanese & Scotch Whiskies, Dusty Karuizawa & Chichibu Flights',
      summary: 'Crowned Whisky Magazine Bar of the Year and rated 4.9★, David Tsujimoto\'s welcoming third-floor Ikebukuro shrine (steps from Bar Libre) packs 600+ rare Japanese whiskies, single-cask Scotch, and tropical island warmth.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6912-7887',
        instagram: '@alohawhisky',
        instagramUrl: 'https://www.instagram.com/alohawhisky/',
        website: 'https://alohawhisky.jp/',
        note: 'Phone reservation (+81 3-6912-7887) or walk-in daily from 6pm; English-fluent host just 2 minutes from Asia #39 Bar Libre.'
      },
      alcohol: {
        specialties: {
          whisky: '600+ Japanese whiskies (Chichibu, Mars, Kanosuke, rare vintage releases), Scotch single casks, and craft bourbon'
        },
        serves: {
          rum: 'Hawaiian Koloa and artisanal aged tropical rums',
          gin: 'Select Japanese craft gins and refreshing highballs',
          beer: 'Hawaiian and Japanese craft bottled beers'
        }
      }
    },
    {
      id: 'tyo-the-hisaka',
      country: 'tyo',
      name: 'THE HISAKA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Craft Gin Speakeasy',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Takadanobaba · Takada 1F #102',
      address: '3-8-5 Takada 1F #102, Toshima-ku, Tokyo 171-0033, Japan',
      lat: 35.71475,
      lng: 139.70612,
      style: 'Two-Room Craft Gin Tasting Room & Speakeasy',
      cats: ['toprated', 'speakeasy', 'sustainable'],
      photo: 'tyo-the-hisaka',
      googleRating: 4.8,
      reviewCount: 168,
      price: '$$$',
      avgDrink: '¥1,800',
      hours: 'Mon 7pm–12am · Tue–Sun 4pm–1am',
      shortHours: 'Daily · until 1am',
      signature: 'Rare Japanese Craft Gin Flights, Botanical Distillation Signatures & Hidden Counter',
      summary: 'Behind an unassuming Takadanobaba frontage, Hirokazu Ogura\'s 4.8★ THE HISAKA splits into a bright craft-gin tasting shop up front and a deeply atmospheric hidden cocktail speakeasy celebrating Japanese botanical distillation.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1305/A130503/13282393/',
        platform: 'Tabelog',
        phone: '+81 3-4363-9683',
        note: 'Online booking via Tabelog or phone (+81 3-4363-9683); open daily until 1am (from 4pm Tue–Sun).'
      },
      alcohol: {
        specialties: {
          gin: 'Hundreds of rare Japanese and global craft gins poured in curated flights and botanical-paired signatures'
        },
        serves: {
          whisky: 'Select Japanese craft whiskies and smoky stirred serves',
          amaro: 'Small-batch herbal aperitifs and Japanese vermouths',
          mocktails: 'Botanical non-alcoholic distillate tonics and zero-proof signatures'
        }
      }
    },
    {
      id: 'tyo-lost-bar',
      country: 'tyo',
      name: 'LOST BAR',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 1,514 Reviews',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'Udagawacho · Grand Tokyo Shibuya 2F',
      address: 'Grand Tokyo Shibuya Bldg 2F, 33-1 Udagawacho, Shibuya-ku, Tokyo 150-0042, Japan',
      lat: 35.66065,
      lng: 139.69762,
      style: 'Hidden Gachapon-Door Shibuya Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-lost-bar',
      googleRating: 4.7,
      reviewCount: 1514,
      price: '$$',
      avgDrink: '¥1,800',
      hours: 'Wed–Sun 4pm–11pm · Mon–Tue Closed',
      shortHours: 'Wed–Sun · 4pm – 11pm',
      signature: 'Japan-Prefecture Travel Cocktails, No-Cover Shibuya Speakeasy Classics',
      summary: 'Entered through a hidden door behind a row of six gachapon capsule machines in Udagawacho, this wildly popular 4.7★ Shibuya speakeasy (1,514 reviews) serves travel-inspired Japanese prefecture cocktails with zero cover charge.',
      reservation: {
        url: null,
        platform: null,
        email: 'info@lostjapan.com',
        website: 'https://lostjapan.com/',
        note: 'Walk-ins only for the main bar (zero cover/table charge; email info@lostjapan.com for private VIP room bookings). Closed Mon–Tue; Wed–Sun 4pm–11pm.'
      },
      alcohol: {
        specialties: {
          vodka: 'Crisp prefecture-themed clarified cocktails showcasing Japanese fruits, tea, and yuzu',
          gin: 'Travel-inspired Japanese craft gin signatures with botanical foams and aromatic garnishes'
        },
        serves: {
          whisky: 'Accessible Japanese whisky highballs and smoky riffs',
          sake: 'Playful shochu and sake-laced house originals',
          mocktails: 'Full slate of zero-proof versions of signature Japan-travel cocktails'
        }
      }
    },
    {
      id: 'tyo-bw-cave',
      country: 'tyo',
      name: 'BW CAVE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Bellwood Sister',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'Oku-Shibuya · Ishii Bldg 2F',
      address: 'Ishii Bldg 2F, 41-29 Udagawacho, Shibuya-ku, Tokyo 150-0042, Japan',
      lat: 35.66299,
      lng: 139.69492,
      style: 'Tap-Cocktail, Highball & Vinyl Cave',
      cats: ['toprated', 'listening'],
      photo: 'tyo-bw-cave',
      googleRating: 4.6,
      reviewCount: 93,
      price: '$$',
      avgDrink: '¥1,600',
      hours: 'Thu–Tue 6pm–1am · Wed Closed',
      shortHours: 'Thu–Tue · until 1am',
      signature: 'On-Tap Draft Craft Cocktails, Creative Highballs & Izakaya Small Plates',
      summary: 'Steps from World #100 The Bellwood, Atsushi Suzuki\'s relaxed upstairs sister hideaway BW CAVE pours hyper-carbonated draft tap cocktails, creative highballs, and crisp beers to warm analog grooves.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6712-7325',
        note: 'Phone reservation (+81 3-6712-7325) or walk-in; closed Wed. Ideal casual stop 20 meters from The Bellwood.'
      },
      alcohol: {
        specialties: {
          beer: 'High-pressure on-tap draft craft cocktails, crisp Japanese draft lagers, and effervescent tap highballs',
          whisky: 'Precision-carbonated Japanese whisky highballs served chilled on draft'
        },
        serves: {
          sake: 'Playful tap shochu sours and modern izakaya pours',
          gin: 'Crisp botanical gin fizz and tap tonic serves',
          wine: 'Easy-drinking natural wines by the glass'
        }
      }
    },
    {
      id: 'tyo-soak',
      country: 'tyo',
      name: 'SOAK',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Shibuya Rooftop 18F',
      area: 'Shibuya & Oku-Shibuya',
      landmark: 'MIYASHITA PARK North 18F',
      address: 'sequence MIYASHITA PARK North 18F, 6-20-10 Jingumae, Shibuya-ku, Tokyo 150-0001, Japan',
      lat: 35.66284,
      lng: 139.70189,
      style: '18F Shibuya Rooftop & Music Cocktail Lounge',
      cats: ['toprated', 'rooftop', 'listening', 'hotel'],
      photo: 'tyo-soak',
      googleRating: 4.6,
      reviewCount: 824,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Daily 5pm–1am',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Shibuya Skyline Craft Cocktails, Natural Wines, Champagne & DJ/Vinyl Sets',
      summary: 'Crowning the 18th floor of sequence MIYASHITA PARK with sweeping Shibuya neon views and a water-mirror terrace, 4.6★ SOAK blends sleek rooftop dining, curated music programming, and crisp botanical cocktails.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1303/A130301/13276573/',
        platform: 'Tabelog',
        phone: '+81 3-6427-9989',
        note: 'Online booking via Tabelog or phone (+81 3-6427-9989; MIYASHITA PARK North 18F). Open daily 5pm–1am.'
      },
      alcohol: {
        specialties: {
          champagne: 'Chilled Champagne and sparkling cuvées served beside the 18F Shibuya skyline terrace',
          gin: 'Aromatic Japanese botanical gin cocktails crafted for sunset and late-night music sets'
        },
        serves: {
          wine: 'Curated natural and Italian wines by the glass and bottle',
          whisky: 'Japanese whisky highballs and modern stirred classics',
          amaro: 'Aperitivo spritzes and rooftop Negronis',
          mocktails: 'Botanical zero-proof skyline coolers'
        }
      }
    },
    {
      id: 'tyo-bar-trench-annex',
      country: 'tyo',
      name: 'Bar TRENCH Annex',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Absinthe Annex',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Ebisu-Nishi · 1F',
      address: '1-4-8 Ebisu-Nishi 1F, Shibuya-ku, Tokyo 150-0021, Japan',
      lat: 35.64848,
      lng: 139.70801,
      style: 'Intimate Botanical & Absinthe Sister Room',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'tyo-bar-trench-annex',
      googleRating: 4.8,
      reviewCount: 37,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Tue–Sun 6pm–1am · Mon Closed (verify IG for holidays)',
      shortHours: 'Tue–Sun · 6pm – 1am',
      signature: 'Rare Artisanal Absinthes, Botanical Negronis & Small Axe Vintage Classics',
      summary: 'A 4.8★ jewel-box extension of World #74 Bar Trench just around the corner in Ebisu-Nishi, channeling Small Axe\'s mastery of European absinthe fountains, herbal tinctures, and bespoke botanical cocktails in an ultra-cozy setting.',
      reservation: {
        url: 'https://www.tablecheck.com/en/bar-trench-annex/reserve/message',
        platform: 'TableCheck',
        instagram: '@bar_trench',
        instagramUrl: 'https://www.instagram.com/bar_trench/',
        website: 'https://small-axe.net/bar-trench-annex/',
        note: 'Reserve via TableCheck (Small Axe Inc. official page) or walk-in; 1 minute from flagship Bar Trench. Check @bar_trench for irregular closures.'
      },
      alcohol: {
        specialties: {
          amaro: 'Rare Swiss & French absinthes poured over traditional fountains plus artisanal bitter vermouth cocktails',
          gin: 'Small Axe botanical Martinis and herb-tincture seasonal gin classics'
        },
        serves: {
          whisky: 'Smoky Sazeracs, Japanese single malts, and rye Manhattans',
          rum: 'Herbal-spiced aged rum Daiquiris',
          cognac: 'Classic absinthe-rinsed brandy cocktails'
        }
      }
    },
    {
      id: 'tyo-spincoaster-music-bar-ebisu',
      country: 'tyo',
      name: 'Spincoaster Music Bar Ebisu',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Audiophile Vinyl',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Ebisu-Minami · VORT Ebisu IV 4F',
      address: 'VORT Ebisu IV 4F, 3-3-1 Ebisu-Minami, Shibuya-ku, Tokyo 150-0022, Japan',
      lat: 35.64624,
      lng: 139.70483,
      style: 'Audiophile Hi-Res & Vinyl Listening Bar',
      cats: ['toprated', 'listening'],
      photo: 'tyo-spincoaster-music-bar-ebisu',
      googleRating: 4.9,
      reviewCount: 582,
      price: '$$',
      avgDrink: '¥1,700',
      hours: 'Mon–Wed & Fri–Sun 7pm–2am · Thu 8pm–2am',
      shortHours: 'Daily · until 2am',
      signature: 'Vinyl Request Ritual, Custom Tannoy Acoustics, Craft Whisky & Gin Cocktails',
      summary: 'An intimate 11-seat 4.9★ audiophile sanctuary in Ebisu (582 reviews) outfitted with bespoke reference speakers and thousands of vinyl records, where your ¥900 music charge includes a personal track request alongside crisp craft cocktails.',
      reservation: {
        url: 'https://bar.spincoaster.com/reserve?store=ebisu',
        platform: 'Official Site',
        phone: '+81 3-6823-9874',
        instagram: '@spincoastermusicbarebisu',
        instagramUrl: 'https://www.instagram.com/spincoastermusicbarebisu/',
        website: 'https://bar.spincoaster.com/',
        note: 'Reserve online via bar.spincoaster.com (Ebisu branch; cashless only, ¥900 music cover includes 1 song request). Keep voices relaxed for listening.'
      },
      alcohol: {
        specialties: {
          whisky: 'Curated Japanese single malts, smoky Scotch, and smooth listening-room highballs',
          beer: 'Select Japanese craft IPAs and crisp chilled lagers paired with vinyl sets'
        },
        serves: {
          gin: 'Clean Japanese botanical gin & tonics and classic stirred cocktails',
          rum: 'Warm aged rum nightcaps',
          mocktails: 'House craft ginger and botanical zero-proof coolers'
        }
      }
    },
    {
      id: 'tyo-flying-bumblebee',
      country: 'tyo',
      name: 'Flying Bumblebee',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Daikanyama Craft',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Daikanyama · Belbie B1F',
      address: 'Belbie Daikanyama B1F, 13-7 Daikanyamacho, Shibuya-ku, Tokyo 150-0034, Japan',
      lat: 35.65025,
      lng: 139.70456,
      style: 'Subterranean Daikanyama Modern Craft Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-flying-bumblebee',
      googleRating: 4.7,
      reviewCount: 115,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Daily 5pm–12am',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'Seasonal Honey & Botanical Cocktails, Clarified Sours & Rare Spirits',
      summary: 'Hidden beneath fashionable Daikanyama, 4.7★ Flying Bumblebee combines serene subterranean architecture with imaginative seasonal infusions, playful honey-and-botanical twists, and unhurried counter hospitality.',
      reservation: {
        url: 'https://www.tablecheck.com/en/flyingbumblebee/reserve/message',
        platform: 'TableCheck',
        phone: '+81 3-6455-1185',
        website: 'https://flyingbumblebee.tokyo/',
        note: 'Reserve via TableCheck or phone (+81 3-6455-1185); open daily 5pm–12am in Belbie Daikanyama B1F.'
      },
      alcohol: {
        specialties: {
          gin: 'Fragrant botanical gin signatures layered with artisanal Japanese honey and seasonal citrus',
          rum: 'Spiced, honeyed, and clarified Caribbean rum craft cocktails'
        },
        serves: {
          whisky: 'Japanese whisky highballs and refined stirred classics',
          amaro: 'Herbal aperitivo riffs and bitter-sweet nightcaps',
          mocktails: 'Artisanal honey-and-herb zero-proof creations'
        }
      }
    },
    {
      id: 'tyo-antonic',
      country: 'tyo',
      name: 'Antonic',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 200+ Craft Gins',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Nakameguro · Higashiyama 1F',
      address: 'Higashiyama Suzufusa-so 103, 1-9-13 Higashiyama, Meguro-ku, Tokyo 153-0043, Japan',
      lat: 35.64736,
      lng: 139.69345,
      style: 'Japan\'s First Dedicated Gin & Tonic Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'tyo-antonic',
      googleRating: 4.7,
      reviewCount: 158,
      price: '$$',
      avgDrink: '¥1,500',
      hours: 'Mon–Fri 5pm–11:30pm · Sat–Sun 2pm–11:30pm',
      shortHours: 'Daily · until 11:30pm',
      signature: '200+ Japanese & Global Craft Gins Paired with Custom Artisanal Tonics',
      summary: 'A bright, minimalist 4.7★ Nakameguro pioneer and Japan\'s first dedicated Gin & Tonic specialty bar, pairing over 150–200 small-batch domestic and international craft gins with bespoke tonic waters and fresh botanical garnishes.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1317/A131701/13258711/',
        platform: 'Tabelog',
        phone: '+81 3-6303-1729',
        instagram: '@antonic.gin',
        instagramUrl: 'https://www.instagram.com/antonic.gin/',
        website: 'https://sidecar.ltd/our-bar/antonic',
        note: 'Online booking via Tabelog or walk-in (+81 3-6303-1729); opens 2pm on weekends near the Meguro River.'
      },
      alcohol: {
        specialties: {
          gin: '200+ rare Japanese and global craft gins matched individually with artisanal tonic waters and botanicals',
          mocktails: 'Distilled zero-proof botanical "gins" paired with craft tonics and fresh herbs'
        },
        serves: {
          amaro: 'Crisp gin-based Negronis and botanical aperitivo spritzes'
        }
      }
    },
    {
      id: 'tyo-wine-bar-juni',
      country: 'tyo',
      name: 'Wine Bar Juni',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Natural Wine & Craft',
      area: 'Ebisu, Daikanyama & Nakameguro',
      landmark: 'Meguro 1-chome',
      address: '1-16-10 Meguro, Meguro-ku, Tokyo 153-0063, Japan',
      lat: 35.63631,
      lng: 139.70926,
      style: 'Intimate Natural Japanese Wine & Cocktail Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'tyo-wine-bar-juni',
      googleRating: 4.9,
      reviewCount: 49,
      price: '$$',
      avgDrink: '¥1,700',
      hours: 'Wed–Sat 4pm–11pm · Sun 2pm–9pm · Mon–Tue Closed',
      shortHours: 'Wed–Sun · until 11pm',
      signature: 'Small-Lot Japanese Natural Wines, Skin-Contact Pours & Botanical Wine Cocktails',
      summary: 'A cozy 4.9★ Meguro hideaway championing low-intervention Japanese and European natural wines by the glass alongside crisp original botanical cocktails and afternoon Sunday pours.',
      reservation: {
        url: null,
        platform: null,
        website: 'https://tabelog.com/en/tokyo/A1316/A131601/13320587/',
        note: 'Walk-ins only (no public phone listed; see live Tabelog listing for current hours). Closed Mon–Tue; Wed–Sat 4pm–11pm, Sun 2pm–9pm.'
      },
      alcohol: {
        specialties: {
          wine: 'Rotating glass list of artisanal Japanese natural wines, orange skin-contact bottlings, and biodynamic European gems',
          champagne: 'Small-grower Champagne and natural pét-nat sparkling pours by the glass'
        },
        serves: {
          gin: 'Wine-inspired botanical gin aperitifs and crisp seasonal spritzes',
          amaro: 'Low-intervention vermouth and herbal aperitivo pours'
        }
      }
    },
    {
      id: 'tyo-quarter-room',
      country: 'tyo',
      name: 'Quarter Room',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Art-Gallery Lab',
      area: 'Ikebukuro & Greater Tokyo',
      landmark: 'Setagaya Daita · nakahara-sou B1F',
      address: 'nakahara-sou B1F, 5-10-7 Daita, Setagaya-ku, Tokyo 155-0033, Japan',
      lat: 35.65943,
      lng: 139.66022,
      style: 'Art-Gallery Experimental Cocktail Lab',
      cats: ['toprated', 'speakeasy', 'listening'],
      photo: 'tyo-quarter-room',
      googleRating: 4.8,
      reviewCount: 87,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Sun–Tue 6pm–12am · Fri–Sat 6pm–1am · Wed–Thu Closed',
      shortHours: 'Fri–Tue · until 1am',
      signature: 'Exhibition-Inspired Art Cocktails, Clarified Japanese Botanicals & Vinyl Sound',
      summary: 'Created by acclaimed bartender Soran Nomura (ABV+) in leafy Setagaya Daita near Shimokitazawa, 4.8★ Quarter Room pairs rotating contemporary art exhibitions and curated acoustics with hyper-modern cocktails inspired directly by each canvas.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/quarter-room/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6805-5540',
        note: 'Reserve via TableCheck (+81 3-6805-5540); closed Wed–Thu. Short walk from Setagaya-Daita and Shimokitazawa stations.'
      },
      alcohol: {
        specialties: {
          gin: 'Clarified, rotary-distilled botanical gin compositions inspired by rotating gallery paintings',
          sake: 'Inventive shochu, sake, and Japanese tea signatures designed by Soran Nomura'
        },
        serves: {
          whisky: 'Minimalist modern Japanese whisky highballs and stirred riffs',
          amaro: 'Aromatic bitter-sweet gallery aperitifs',
          mocktails: 'Art-inspired non-alcoholic botanical signatures'
        }
      }
    },
    {
      id: 'tyo-cellar-door-aoyama',
      country: 'tyo',
      name: 'Cellar Door Aoyama',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Fine Wine & Spirits',
      area: 'Akasaka & Aoyama',
      landmark: 'Minami-Aoyama · Passage Aoyama 2F',
      address: 'Passage Aoyama 2F, 2-27-18 Minami-Aoyama, Minato-ku, Tokyo 107-0062, Japan',
      lat: 35.66912,
      lng: 139.71665,
      style: 'Refined Fine Wine & Artisanal Spirits Salon',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-cellar-door-aoyama',
      googleRating: 4.7,
      reviewCount: 86,
      price: '$$$$',
      avgDrink: '¥2,400',
      hours: 'Tue–Sun 11am–10pm · Mon Closed',
      shortHours: 'Tue–Sun · 11am – 10pm',
      signature: 'Rare Grower Champagne, Grand Cru Burgundy by the Glass & Vintage Armagnac',
      summary: 'An elegant 4.7★ Minami-Aoyama tasting salon welcoming guests from late morning through evening with Coravin-poured Grand Cru wines, grower Champagnes, and collectible old-vintage spirits.',
      reservation: {
        url: 'https://www.tablecheck.com/en/cellardooraoyama/reserve/message',
        platform: 'TableCheck',
        phone: '+81 3-6804-5200',
        instagram: '@cellardooraoyama',
        instagramUrl: 'https://www.instagram.com/cellardooraoyama/',
        website: 'https://cellardoorfinewine.jp/',
        note: 'Reservation required via TableCheck (+81 3-6804-5200); closed Mon. Open 11am–10pm in Passage Aoyama 2F.'
      },
      alcohol: {
        specialties: {
          wine: 'Rare Grand Cru Burgundy, Bordeaux, and benchmark global fine wines poured by the glass',
          champagne: 'Collectible grower Champagne and prestige vintage cuvées available by the glass and bottle',
          cognac: 'Single-vintage Bas-Armagnac, Cognac, and rare fortified Sherry & Port pours'
        },
        serves: {
          whisky: 'Select collector-grade single malt Scotch and Japanese whiskies'
        }
      }
    },
    {
      id: 'tyo-el-fujiyama',
      country: 'tyo',
      name: 'EL FUJIYAMA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Pure Agave Lab',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Azabu-Juban · Anniversary Bldg 2F',
      address: 'Anniversary Bldg 2F, 1-6-4 Azabujuban, Minato-ku, Tokyo 106-0045, Japan',
      lat: 35.65649,
      lng: 139.73436,
      style: '10-Seat Single-Source Mezcal & Tequila Bar',
      cats: ['toprated', 'speakeasy', 'sustainable'],
      photo: 'tyo-el-fujiyama',
      googleRating: 4.9,
      reviewCount: 92,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Mon–Tue & Thu–Sat 7pm–12am · Wed 7pm–11pm · Sun Closed',
      shortHours: 'Mon–Sat · until 12am',
      signature: '100% Additive-Free Agave Cocktails, Wild Oaxacan Mezcals & Zero-Refined-Sugar Sours',
      summary: 'Perched directly one floor above Gen Yamamoto in Azabu-Juban, this purist 4.9★ 10-seat jewel box serves exclusively 100% additive-free artisanal tequilas and wild mezcals, mixing cocktails with zero commercial liqueurs or refined white sugar.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-6804-5106',
        instagram: '@elfujiyama_tokyo',
        instagramUrl: 'https://www.instagram.com/elfujiyama_tokyo/',
        website: 'https://elfujiyama.com/',
        note: 'Walk-in or early-seating reservation via phone (+81 3-6804-5106) or @elfujiyama_tokyo Instagram DM (10 seats, max 4 guests). Closed Sun; directly above Gen Yamamoto.'
      },
      alcohol: {
        specialties: {
          tequila: '100% additive-free artisanal tequila and wild-agave mezcal flights plus zero-white-sugar craft agave cocktails'
        },
        serves: {
          amaro: 'House-macerated botanical infusions paired with smoky mezcal',
          mocktails: 'Fresh seasonal citrus, agave-nectar, and spice zero-proof drinks'
        }
      }
    },
    {
      id: 'tyo-bar-rum-room-tokyo',
      country: 'tyo',
      name: 'Bar Rum Room Tokyo',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Artisanal Rum Bar',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Moto-Azabu · Century Roppongi',
      address: 'Century Roppongi, 3-11-3 Moto-Azabu, Minato-ku, Tokyo 106-0046, Japan',
      lat: 35.65676,
      lng: 139.73282,
      style: 'Fine World Rum & Tropical Craft Salon',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-bar-rum-room-tokyo',
      googleRating: 4.8,
      reviewCount: 79,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon 1pm–1am · Tue & Sun 5pm–11:30pm · Wed–Thu 5pm–1am · Fri–Sat 1pm–2am',
      shortHours: 'Daily · until 2am',
      signature: 'Single-Estate Agricole, Jamaican Funk & Okinawan Cane Rum Flights, Precision Daiquiris',
      summary: 'Tucked between Moto-Azabu and Azabu-Juban, 4.8★ Bar Rum Room Tokyo celebrates sugarcane terroir from Martinique, Barbados, Jamaica, and Okinawa with curated flights and refined tropical classics — even opening afternoons Fri–Mon.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 50-1178-5656',
        instagram: '@rumroomtokyo',
        instagramUrl: 'https://www.instagram.com/rumroomtokyo/',
        website: 'https://rumroomtokyo.com/',
        note: 'Phone reservation (+81 50-1178-5656) or walk-in daily; afternoon hours from 1pm on Mon, Fri & Sat.'
      },
      alcohol: {
        specialties: {
          rum: 'Deep library of rhum agricole, high-ester Jamaican, Guyanese Demerara, and Japanese Okinawa rums plus elevated Daiquiris & Mai Tais'
        },
        serves: {
          whisky: 'Rum-cask finished single malts and classic pours',
          tequila: 'Select artisanal agave pours alongside the cane wall',
          gin: 'Crisp tropical-citrus gin serves'
        }
      }
    },
    {
      id: 'tyo-sodden-frog',
      country: 'tyo',
      name: 'SODDEN FROG',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Gastronomy Bar',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Azabudai Hills · Garden Plaza D 3F',
      address: 'Azabudai Hills Garden Plaza D 3F, 5-10-7 Toranomon, Minato-ku, Tokyo 105-0001, Japan',
      lat: 35.66167,
      lng: 139.74303,
      style: 'Michelin-Chef & Mixologist Gastronomy Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'tyo-sodden-frog',
      googleRating: 4.7,
      reviewCount: 39,
      price: '$$$$',
      avgDrink: '¥2,400',
      hours: 'Tue–Sat 4pm–11:30pm · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 4pm – 11:30pm',
      signature: 'Sustainable Culinary Cocktails, Fermented Fruit Elixirs & Florilège-Paired Bites',
      summary: 'Created by two-Michelin-star Florilège chef Hiroyasu Kawate and head bartender Shinnosuke Takada in Azabudai Hills, 4.7★ SODDEN FROG blurs haute French-Japanese cuisine and low-waste gastronomy mixology.',
      reservation: {
        url: 'https://www.tablecheck.com/en/shops/sodden-frog/reserve',
        platform: 'TableCheck',
        phone: '+81 3-6809-2112',
        instagram: '@soddenfrog',
        instagramUrl: 'https://www.instagram.com/soddenfrog/',
        website: 'https://soddenfrog.com/',
        note: 'Reserve via TableCheck (+81 3-6809-2112; Azabudai Hills Garden Plaza D 3F). Closed Sun–Mon; Tue–Sat 4pm–11:30pm.'
      },
      alcohol: {
        specialties: {
          gin: 'Culinary clarified gin creations utilizing kitchen-foraged herbs, roasted vegetables, and orchard trimmings',
          sake: 'Fermented Japanese sake, koji, and shochu gastronomy serves paired with Florilège small plates',
          mocktails: 'Chef-driven zero-waste fermented fruit, tea, and botanical non-alcoholic pairings'
        },
        serves: {
          champagne: 'Grower Champagne poured alongside Michelin-caliber bar snacks',
          wine: 'Sommelier-selected French and Japanese low-intervention wines',
          whisky: 'Savory-inflected Japanese whisky and dark-spirit digestifs'
        }
      }
    },
    {
      id: 'tyo-the-mixology',
      country: 'tyo',
      name: 'THE MIXOLOGY',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Akasaka Lab',
      area: 'Akasaka & Aoyama',
      landmark: 'Akasaka 3-chome · Torin Bldg 2F',
      address: 'Torin Akasaka Bldg 2F, 3-14-3 Akasaka, Minato-ku, Tokyo 107-0052, Japan',
      lat: 35.67402,
      lng: 139.73715,
      style: 'Pioneering Molecular Mixology Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-the-mixology',
      googleRating: 4.6,
      reviewCount: 318,
      price: '$$$',
      avgDrink: '¥2,100',
      hours: 'Mon–Sat 4pm–11pm · Sun & Holidays Closed',
      shortHours: 'Mon–Sat · 4pm – 11pm',
      signature: 'Vacuum-Distilled Foie Gras & Truffle Spirits, Liquid-Nitrogen Signatures, Smoked Classics',
      summary: 'Shuzo Nagumo\'s trailblazing Akasaka bar (also known as codename MIXOLOGY akasaka, past Asia\'s 50 Best #36) continues to earn 4.6★ for centrifuge-clarified liquids, vacuum distillations, and playful culinary alchemy.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1308/A130801/13132338/',
        platform: 'Tabelog',
        phone: '+81 3-6459-1129',
        website: 'http://spirits-sharing.com/free/mixology_akasaka',
        note: 'Online booking via Tabelog or phone (+81 3-6459-1129); Mon–Sat 4pm–11pm, closed Sun & public holidays.'
      },
      alcohol: {
        specialties: {
          vodka: 'Rotary-evaporated culinary distillates and clarified aromatic vodka creations',
          gin: 'Centrifuge-clarified seasonal Japanese fruit and botanical gin signatures'
        },
        serves: {
          whisky: 'Smoked Japanese whisky and spice-infused bourbon twists',
          rum: 'Clarified tropical and tea-layered aged rum cocktails',
          mocktails: 'Modernist zero-proof clarified botanical elixirs'
        }
      }
    },
    {
      id: 'tyo-bar-suzume',
      country: 'tyo',
      name: 'Bar Suzume',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '5.0★ · 385 Reviews',
      area: 'Akasaka & Aoyama',
      landmark: 'Akasaka 3-chome · Kuwamura 2F-B',
      address: 'Dai-2 Kuwamura Bldg 2F-B, 3-9-15 Akasaka, Minato-ku, Tokyo 107-0052, Japan',
      lat: 35.67711,
      lng: 139.73627,
      style: 'Bespoke "Memory Cocktail" Late-Night Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'tyo-bar-suzume',
      googleRating: 5.0,
      reviewCount: 385,
      price: '$$$',
      avgDrink: '¥1,900',
      hours: 'Mon–Fri 7pm–6am · Sun 6pm–12am · Sat Closed',
      shortHours: 'Sun–Fri · until 6am',
      signature: 'Custom "Memory Cocktails", Seasonal Japanese Tea & Fruit Signatures',
      summary: 'Earning a remarkable 5.0★ across 385 reviews in Akasaka, intimate hideaway Bar Suzume invites guests to share a personal story or mood — translating it into bespoke "Memory Cocktails" all the way until 6am on weekdays.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1308/A130801/13301238/',
        platform: 'Tabelog',
        phone: '+81 3-6441-0227',
        instagram: '@bar.suzume.akasaka',
        instagramUrl: 'https://www.instagram.com/bar.suzume.akasaka/',
        website: 'https://bar-suzumeakasaka.foodre.jp/',
        note: 'Online booking via Tabelog or phone (+81 3-6441-0227); closed Sat. Open Mon–Fri until 6am and Sun 6pm–12am.'
      },
      alcohol: {
        specialties: {
          gin: 'Bespoke storytelling "Memory Cocktails" built on Japanese craft gin, teas, and botanicals',
          whisky: 'Custom-tailored smoked whisky and seasonal fruit nightcaps'
        },
        serves: {
          rum: 'Warm spiced rum creations tailored to guest flavor prompts',
          vodka: 'Crisp seasonal fresh-fruit signatures',
          mocktails: 'Personalized bespoke zero-proof "Memory Mocktails"'
        }
      }
    },
    {
      id: 'tyo-bar-wagokoro-akasaka',
      country: 'tyo',
      name: 'Bar Wagokoro Akasaka',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Chocolate & Bar',
      area: 'Akasaka & Aoyama',
      landmark: 'Akasaka 3-chome · Sakatani 3F',
      address: 'Sakatani Bldg 3F, 3-9-4 Akasaka, Minato-ku, Tokyo 107-0052, Japan',
      lat: 35.67706,
      lng: 139.73643,
      style: 'Artisanal Chocolate & Craft Cocktail Counter',
      cats: ['toprated', 'heritage'],
      photo: 'tyo-bar-wagokoro-akasaka',
      googleRating: 4.8,
      reviewCount: 120,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Sat 6pm–1am · Sun Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Handmade Japanese-Ingredient Chocolates Paired with Whisky, Cognac & Craft Cocktails',
      summary: 'A serene 4.8★ Akasaka counter dedicated to pairing handmade Japanese-inflected chocolates (matcha, yuzu, roasted sesame, sake ganache) with aged whiskies, fine Cognacs, and refined seasonal cocktails.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1308/A130801/13209214/',
        platform: 'Tabelog',
        phone: '+81 3-3583-2800',
        instagram: '@barwagokoro',
        instagramUrl: 'https://www.instagram.com/barwagokoro/',
        website: 'https://www.barwagokoroakasaka.com/',
        note: 'Online booking via Tabelog or phone (+81 3-3583-2800); closed Sun. Ideal after-dinner chocolate-and-spirit pairing stop.'
      },
      alcohol: {
        specialties: {
          whisky: 'Sherry-cask Scotch and Japanese single malts matched specifically with handmade artisan chocolates',
          cognac: 'Velvety Cognac, Armagnac, and dark-fruit brandy pairings with house ganache'
        },
        serves: {
          rum: 'Rich aged Demerara and spiced rum dessert pairings',
          gin: 'Aromatic seasonal citrus and tea cocktails',
          amaro: 'Bittersweet herbal digestifs'
        }
      }
    },
    {
      id: 'tyo-the-bar-itsuki-toranomon',
      country: 'tyo',
      name: 'THE BAR ITSUKI Toranomon',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Toranomon Counter',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Nishi-Shimbashi · Rainbow Bldg 1F',
      address: 'Rainbow Bldg 1F, 2-15-17 Nishi-Shimbashi, Minato-ku, Tokyo 105-0003, Japan',
      lat: 35.66686,
      lng: 139.75079,
      style: 'Refined Japanese Classic Counter',
      cats: ['toprated', 'ginza', 'heritage'],
      photo: 'tyo-the-bar-itsuki-toranomon',
      googleRating: 4.7,
      reviewCount: 60,
      price: '$$$',
      avgDrink: '¥2,000',
      hours: 'Mon–Fri 5pm–1am · Sat 5pm–12am · Sun Closed',
      shortHours: 'Mon–Sat · until 1am',
      signature: 'Seasonal Fresh-Fruit Classics, Precision Martinis & Rare Single Malts',
      summary: 'A polished 4.7★ classic Japanese counter minutes from Toranomon Hills, THE BAR ITSUKI balances immaculate traditional Ginza-style ice craft and seasonal fruit cocktails with sleek, cashless modern convenience.',
      reservation: {
        url: 'https://tabelog.com/en/tokyo/A1308/A130802/13211342/',
        platform: 'Tabelog',
        phone: '+81 3-6206-1218',
        website: 'https://www.thebaritsuki.com/',
        note: 'Online booking via Tabelog or phone (+81 3-6206-1218); closed Sun. Strictly cashless (cards, e-money, and QR payments only).'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts, classic Scotch pours, and hand-carved ice highballs',
          cognac: 'Refined vintage Cognac and classic brandy cocktails'
        },
        serves: {
          gin: 'Textbook dry Martinis and seasonal Japanese citrus cocktails',
          rum: 'Crisp classic Daiquiris and aged rum pours',
          champagne: 'Chilled Champagne and fresh seasonal fruit Bellinis'
        }
      }
    },
    {
      id: 'tyo-ne-plus-ultra',
      country: 'tyo',
      name: 'Ne Plus Ultra',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Roppongi Vault',
      area: 'Roppongi, Azabu & Toranomon',
      landmark: 'Roppongi 4-chome · Satake B1F',
      address: 'Satake Bldg B1F, 4-9-1 Roppongi, Minato-ku, Tokyo 106-0032, Japan',
      lat: 35.66365,
      lng: 139.73242,
      style: 'Subterranean Roppongi Classic Whisky & Brandy Bar',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'tyo-ne-plus-ultra',
      googleRating: 4.6,
      reviewCount: 41,
      price: '$$$',
      avgDrink: '¥2,200',
      hours: 'Tue–Sun 5pm–2am · Mon Closed',
      shortHours: 'Tue–Sun · until 2am',
      signature: 'Rare Vintage Cognac & Whisky Vault, Hand-Carved Ice Classics & Late-Night Calm',
      summary: 'Stepping off neon-lit Roppongi Crossing down into hushed basement calm, 4.6★ Ne Plus Ultra evokes a timeless mahogany sanctuary with extraordinary old-bottle Cognacs, single malt whiskies, and poised classic cocktails until 2am.',
      reservation: {
        url: null,
        platform: null,
        phone: '+81 3-3475-5525',
        website: 'https://neplusultra.bar/roppongi/',
        note: 'Phone reservation (+81 3-3475-5525) or walk-in; closed Mon. Quiet Roppongi basement sanctuary open Tue–Sun 5pm–2am.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep backbar of collectible Scotch single malts, Japanese whiskies, and timeless Old Fashioneds',
          cognac: 'Rare vintage Cognac, Armagnac, and classic French brandy digestifs'
        },
        serves: {
          gin: 'Glacial classic Martinis and textbook Gimlets',
          rum: 'Aged Caribbean rum neat pours',
          amaro: 'Traditional Italian vermouth and bitter-sweet nightcaps'
        }
      }
    }
  );

  Object.assign(DATA.presets, {
    'tyo-ginza-hibiya-classics': {
      country: 'tyo',
      title: 'Ginza & Hibiya Grand Classics',
      subtitle: '4 stops · Punch Room, High Five, Folklore to Campbelltoun Loch',
      stops: ['tyo-punch-room-tokyo', 'tyo-high-five', 'tyo-folklore', 'tyo-campbelltoun-loch']
    },
    'tyo-shibuya-okushibuya-vanguard': {
      country: 'tyo',
      title: 'Shibuya & Oku-Shibuya Vanguard',
      subtitle: '4 stops · The SG Club, LOST BAR, Bellwood to Liquid Factory',
      stops: ['tyo-the-sg-club', 'tyo-lost-bar', 'tyo-the-bellwood', 'tyo-liquid-factory']
    },
    'tyo-ebisu-daikanyama-apothecary': {
      country: 'tyo',
      title: 'Ebisu & Daikanyama Apothecary',
      subtitle: '4 stops · Bar Trench, Trench Annex, Spincoaster to Flying Bumblebee',
      stops: ['tyo-bar-trench', 'tyo-bar-trench-annex', 'tyo-spincoaster-music-bar-ebisu', 'tyo-flying-bumblebee']
    },
    'tyo-shinjuku-apothecary-whisky': {
      country: 'tyo',
      title: 'Shinjuku Apothecary & Whisky',
      subtitle: '4 stops · Benfiddich, Sunface, Whisky Salon to ARAKU',
      stops: ['tyo-bar-benfiddich', 'tyo-spirits-bar-sunface', 'tyo-shinjuku-whisky-salon', 'tyo-araku']
    },
    'tyo-azabu-toranomon-omakase': {
      country: 'tyo',
      title: 'Azabu & Toranomon Omakase',
      subtitle: '4 stops · Gen Yamamoto, EL FUJIYAMA, Tokyo Confidential to Gold Bar',
      stops: ['tyo-gen-yamamoto', 'tyo-el-fujiyama', 'tyo-tokyo-confidential', 'tyo-gold-bar-at-edition']
    }
  });
})();
