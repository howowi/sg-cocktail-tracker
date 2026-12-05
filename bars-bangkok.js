// Curated Bangkok Bars Directory (2026) — Modular extension for window.SG_BARS_DATA
// 50 active Bangkok bars: 20 active the50.com bars (12 ranked on Asia's/World's 50 Best Bars 2026
// incl. Bar Us World #4 / Asia #6, Dry Wave World #27 / Asia #4 Best in Thailand,
// BKK Social Club World #30 / Asia #20, Lennon's Asia #7, Bar Sathorn Asia #17, Opium Bar Asia #25,
// G.O.D Asia #31, Aqua Bar Asia #48, Vesper Asia #56, Messengerservice Bar Asia #69,
// Mahaniyom Asia #76, Firefly Asia #78 + 8 live 50 Best Discovery venues)
// + 30 active 4.6★–4.9★ Google Maps Bangkok gems across 5 districts & all 12 alcohol categories.
// Show Map uses OpenFreeMap (OpenStreetMap vector tiles); navigation & embeds use Google Maps.

(function () {
  const DATA = window.SG_BARS_DATA;
  if (!DATA) return;

  DATA.countries.bkk = {
    id: 'bkk',
    name: 'Bangkok',
    dropdownTitle: 'Bangkok, Thailand',
    dropdownSub: 'Silom, Chinatown, Langsuan & Thonglor',
    shortLabel: 'Bangkok',
    brandText: 'bkk50',
    city: 'Bangkok',
    regionLabel: 'Bangkok',
    searchPlaceholder: 'Anywhere in Bangkok',
    crawlSearchPlaceholder: 'Search Bangkok bars to add...',
    addressPlaceholder: 'Street address in Bangkok',
    currency: '฿',
    defaultAvgDrink: '฿480',
    phonePlaceholder: 'Phone (optional, +66 ...)',
    defaultPhoto: 'bkk-bar-us',
    defaultCrawl: ['bkk-opium', 'bkk-god', 'bkk-asia-today', 'bkk-tep-bar'],
    presetIds: [
      'bkk-chinatown-icons',
      'bkk-thonglor-phromphong',
      'bkk-riverside-silom',
      'bkk-langsuan-skyline'
    ],
    navProvider: 'google',
    navName: 'Google Maps',
    map: {
      engine: 'openfreemap',
      providerLabel: 'OpenFreeMap (OpenStreetMap)',
      providerDesc: 'Interactive Bangkok map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, Light & Night styles, and live GPS. Walking directions and place links open natively in Google Maps.',
      center: [13.7335, 100.5415],
      zoom: 13,
      minZoom: 11,
      maxZoom: 18,
      bounds: [[13.68, 100.47], [13.80, 100.62]],
      focusViews: [
        { key: 'all', label: 'All Bangkok', view: [13.7335, 100.5415, 13] },
        { key: 'silom', label: 'Silom & Riverside', view: [13.7235, 100.5230, 14] },
        { key: 'chinatown', label: 'Chinatown & Old Town', view: [13.7418, 100.5065, 14] },
        { key: 'langsuan', label: 'Langsuan & Ploenchit', view: [13.7412, 100.5432, 15] },
        { key: 'sukhumvit', label: 'Sukhumvit & Thonglor', view: [13.7325, 100.5735, 14] }
      ]
    },
    areas: [
      'Silom, Sathorn & Riverside',
      'Chinatown, Talat Noi & Old Town',
      'Langsuan, Ploenchit & Ratchadamri',
      'Asok & Phrom Phong',
      'Thonglor, Ekkamai & Ari'
    ]
  };

  DATA.officialBars.push(
    // ==================== TIER 1 & TIER 2: ALL 20 ACTIVE THE50.COM BANGKOK BARS ====================
    {
      id: 'bkk-bar-us',
      country: 'bkk',
      name: 'Bar Us',
      source: 'the50',
      worldRank: 4,
      asiaRank: 6,
      ribbon: 'World #4 · Asia #6 · Sustainable Bar',
      area: 'Asok & Phrom Phong',
      landmark: 'Phrom Phong · Sukhumvit Soi 26',
      address: '61/37 Sukhumvit Soi 26, Khlong Tan, Khlong Toei, Bangkok 10110',
      lat: 13.72795,
      lng: 100.56955,
      style: 'Culinary Drinking-Room & Zero-Waste Tasting Bar',
      cats: ['top50', 'world', 'sustainable'],
      photo: 'bkk-bar-us',
      googleRating: 4.7,
      reviewCount: 839,
      price: '$$$$',
      avgDrink: '฿520',
      hours: 'Sun–Thu 6:00 PM–12:00 AM · Fri–Sat 6:00 PM–1:00 AM',
      shortHours: 'Daily · from 6pm',
      signature: 'Starter, Main & After culinary courses — Tom Kha, Corn + Butter & Thai botanical distillates',
      summary: 'Crowned World\'s #4 Best Bar and Ketel One Sustainable Bar 2026 — an architectural concrete-and-steel drinking room serving culinary-structured cocktails (Starter, Main, After, All Night) crafted from hyper-local Thai ingredients.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Bar-Us.html',
      reservation: {
        url: 'https://www.us-bar.com/booking',
        platform: 'Direct',
        phone: '+66 80 510 2686',
        instagram: '@bar.us.bkk',
        instagramUrl: 'https://www.instagram.com/bar.us.bkk/',
        website: 'https://www.us-bar.com/',
        note: 'Advance online booking strongly recommended; limited bar counter seats held for walk-ins from 6:00 PM.'
      },
      alcohol: {
        specialties: {
          gin: 'House-redistilled Thai botanical gins, pandan & citrus-leaf martinis',
          whisky: 'Savory washed single malts, Japanese whisky & Prakaan Thai single malt pairings',
          mocktails: 'Zero-proof culinary hydrosols & clarified Thai fruit non-alcoholic courses'
        },
        serves: {
          rum: 'Chalong Bay Thai cane rum & clarified tropical fermentations',
          tequila: 'Savory blanco tequila & roasted chili agave builds',
          vodka: 'Ultra-clean rotary-evaporated vegetable & herb vodka pours',
          wine: 'Curated skin-contact & sparkling pairings by the glass'
        }
      }
    },
    {
      id: 'bkk-dry-wave',
      country: 'bkk',
      name: 'Dry Wave Cocktail Studio',
      source: 'the50',
      worldRank: 27,
      asiaRank: 4,
      ribbon: 'World #27 · Asia #4 · Best in Thailand',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · SODALITY 2/F, Soi 13',
      address: '2/F SODALITY, 263 Thong Lo 13 Alley, Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.733657,
      lng: 100.581261,
      style: 'Sculptural Super-Classic Cocktail Studio',
      cats: ['top50', 'world'],
      photo: 'bkk-dry-wave',
      googleRating: 4.7,
      reviewCount: 347,
      price: '$$$$',
      avgDrink: '฿500',
      hours: 'Daily 7:00 PM–1:00 AM',
      shortHours: 'Daily · 7pm–1am',
      signature: '1806–1988 Super Classic (Old Fashioned × Martinez), Mango Sticky Rice Highball',
      summary: 'Helmed by Thai bar veteran Supawit "Palm" Muttaratana and ranked Asia #4 (Best Bar in Thailand 2026) — a sculptural wave-ceilinged Thonglor studio marrying two classic cocktails into a single seamless "Super Classic" glass.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Dry-Wave-Cocktail-Studio.html',
      reservation: {
        url: 'https://nightify.co/venues/dry-wave-cocktail-studio/booking',
        platform: 'Nightify',
        phone: '+66 90 512 4111',
        instagram: '@drywavecocktailstudio',
        instagramUrl: 'https://www.instagram.com/drywavecocktailstudio/',
        note: 'Book online via Nightify; smart-casual dress code enforced at the spiral-staircase entrance.'
      },
      alcohol: {
        specialties: {
          whisky: 'Super-Classic bourbon & rye mashups, rare Scotch & Japanese whisky pours',
          gin: 'Hybrid Martini × Gimlet & botanical gin highballs',
          rum: 'Aged Caribbean & Thai Phraya rum clarified signatures'
        },
        serves: {
          cognac: 'Vintage Cognac Sazerac & Sidecar hybrid riffs',
          tequila: 'Clarified Margarita × Paloma agave builds',
          amaro: 'Bitter Italian aperitivo & vermouth hybrids',
          champagne: 'Grower Champagne & sparkling coupe finishes',
          mocktails: 'Zero-proof Super Classic botanical interpretations'
        }
      }
    },
    {
      id: 'bkk-social-club',
      country: 'bkk',
      name: 'BKK Social Club',
      source: 'the50',
      worldRank: 30,
      asiaRank: 20,
      ribbon: 'World #30 · Asia #20 · Riverside Icon',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Riverside · Four Seasons Hotel Bangkok',
      address: 'Four Seasons Hotel Bangkok at Chao Phraya River, 300/1 Charoen Krung Rd, Yannawa, Sathon, Bangkok 10120',
      lat: 13.711701,
      lng: 100.509911,
      style: 'Buenos Aires Glamour Luxury Hotel Bar & Courtyard',
      cats: ['top50', 'world', 'hotel'],
      photo: 'bkk-social-club',
      googleRating: 4.8,
      reviewCount: 1104,
      price: '$$$$',
      avgDrink: '฿560',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm–12am',
      signature: 'Evita, Hand of God, Buenos Aires Negroni & rare vintage spirits',
      summary: 'Chao Phraya riverside glamour by Philip Bischoff & team at Four Seasons Bangkok — celebrating the golden age of Buenos Aires with palm-filled courtyards, brass arches, vintage spirits, fine cigars, and bespoke hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/BKK-Social-Club.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 032 0885',
        instagram: '@bkksocialclub',
        instagramUrl: 'https://www.instagram.com/bkksocialclub/',
        website: 'https://www.fourseasons.com/bangkok/dining/lounges/bkk-social-club/',
        note: 'Reserve via Four Seasons Bangkok dining desk (+66 2 032 0885) or the Four Seasons App. Smart-casual attire required.'
      },
      alcohol: {
        specialties: {
          tequila: 'Rare single-estate tequila, artisanal Oaxacan mezcal & Latin agave pours',
          whisky: 'Rare Scotch single malts, vintage bourbon & collector Japanese whiskies',
          amaro: 'Fernet Branca, Buenos Aires Negronis & vintage Italian aperitivi'
        },
        serves: {
          champagne: 'Prestige cuvée Champagne & Argentine sparkling by the glass',
          rum: 'Aged Latin American solera rums & cane spirits',
          gin: 'Tableside Martini trolley & South American botanical gins',
          cognac: 'XO Cognac & cigar-lounge digestif flights',
          wine: 'Mendoza Malbec & Grand Cru cellar selections',
          mocktails: 'Bespoke Four Seasons zero-proof botanical cocktails'
        }
      }
    },
    {
      id: 'bkk-lennons',
      country: 'bkk',
      name: "Lennon's",
      source: 'the50',
      asiaRank: 7,
      ribbon: 'Asia #7 · Highest New Entry 2026',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Ploenchit · Rosewood Bangkok 30/F',
      address: '30/F Rosewood Bangkok, 1041/38 Phloen Chit Rd, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.743535,
      lng: 100.548994,
      style: '6,000-Vinyl Home-Studio Speakeasy & Skyline Lounge',
      cats: ['top50', 'hotel', 'listening', 'speakeasy'],
      photo: 'bkk-lennons',
      googleRating: 4.7,
      reviewCount: 497,
      price: '$$$$',
      avgDrink: '฿540',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm–12am',
      signature: 'Vinyl-era musical cocktails, rare pre-prohibition spirits & skyline whisky pours',
      summary: 'Debuting at Asia #7 as Highest New Entry 2026 — Rosewood Bangkok\'s 30th-floor speakeasy styled like a mid-century recording studio with 6,000 vinyl records, rare vintage spirits, and sweeping Ploenchit views.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Lennons.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/lennonsbangkok/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+66 2 080 0030',
        instagram: '@lennons.bkk',
        instagramUrl: 'https://www.instagram.com/lennons.bkk/',
        website: 'https://www.rosewoodhotels.com/en/bangkok/dining/lennons',
        note: 'Instant online reservations via SevenRooms; request window booths for sunset views.'
      },
      alcohol: {
        specialties: {
          whisky: 'Rare vintage Scotch, Japanese single malts, bourbon & collector bottles',
          cognac: 'Pre-1980s vintage Cognac, Armagnac & cigar-parlour brandies',
          champagne: 'Vintage prestige Champagne & skyline aperitif pours'
        },
        serves: {
          gin: 'Classic studio-inspired Martinis & botanical gin signatures',
          rum: 'Aged Jamaican & Demerara rum nightcaps',
          tequila: 'Extra añejo tequila & smoky mezcal pours',
          amaro: 'Vintage Chartreuse & bitter Italian digestifs',
          mocktails: 'Zero-proof sound-inspired botanical highballs'
        }
      }
    },
    {
      id: 'bkk-bar-sathorn',
      country: 'bkk',
      name: 'Bar Sathorn',
      source: 'the50',
      asiaRank: 17,
      ribbon: 'Asia #17 · Highest Climber 2026',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Sathorn · 1889 Heritage Mansion (W Bangkok)',
      address: 'The House on Sathorn, W Bangkok, 106–108 North Sathorn Rd, Si Lom, Bang Rak, Bangkok 10500',
      lat: 13.722181,
      lng: 100.52889,
      style: '1889 Colonial Mansion Heritage Cocktail Bar',
      cats: ['top50', 'hotel', 'heritage'],
      photo: 'bkk-bar-sathorn',
      googleRating: 4.7,
      reviewCount: 192,
      price: '$$$$',
      avgDrink: '฿500',
      hours: 'Tue–Sun 2:30 PM–1:00 AM (Closed Mon)',
      shortHours: 'Tue–Sun · 2:30pm–1am',
      signature: 'Four Eras of Sathorn menu — Thai-Italian craft pours & heritage mansion martinis',
      summary: 'Winner of Asia\'s Highest Climber 2026 at #17 — housed inside the stunning 1889 neo-classical House on Sathorn mansion, where Marco Dongi\'s program traces Bangkok\'s diplomatic history through razor-sharp cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Bar-Sathorn.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/thebaratthehouseonsathornbkkwb/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+66 2 344 4025',
        instagram: '@barsathorn',
        instagramUrl: 'https://www.instagram.com/barsathorn/',
        website: 'https://www.barsathorn.com/',
        note: 'Book online via SevenRooms; also open from 2:30 PM for afternoon courtyard cocktails.'
      },
      alcohol: {
        specialties: {
          amaro: 'Italian aperitivi, house-infused vermouths & heritage mansion Negronis',
          gin: 'Silk-road spiced gins, Saneha Thai gin & bespoke tableside martinis',
          whisky: 'Aged single malts, rye Old Fashioneds & smoked diplomatic nightcaps'
        },
        serves: {
          champagne: 'Courtyard Champagne & Italian Franciacorta by the glass',
          rum: 'Phraya Thai gold rum & spiced heritage punches',
          cognac: 'VSOP & XO Cognac mansion classics',
          wine: 'Old World cellar whites & Italian reds',
          mocktails: 'Botanical zero-proof mansion spritzes'
        }
      }
    },
    {
      id: 'bkk-opium',
      country: 'bkk',
      name: 'Opium Bar',
      source: 'the50',
      asiaRank: 25,
      ribbon: 'Asia #25 · World 51–100 · Chinatown',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Yaowarat · 4–5/F above Michelin Potong',
      address: '4–5/F, 422 Soi Wanit 1, Samphanthawong, Bangkok 10100',
      lat: 13.739276,
      lng: 100.508438,
      style: 'Lacquered Chinatown Apothecary Speakeasy',
      cats: ['top50', 'speakeasy', 'heritage'],
      photo: 'bkk-opium',
      googleRating: 4.7,
      reviewCount: 601,
      price: '$$$$',
      avgDrink: '฿520',
      hours: 'Thu–Tue 4:00 PM–1:00 AM (Closed Wed)',
      shortHours: 'Thu–Tue · 4pm–1am',
      signature: 'Liquid Surreality menu, Pokun Chinese-herb house gin & smoked duck skewers',
      summary: 'Perched atop Chef Pam\'s 120-year-old Sino-Portuguese Potong pharmacy in Yaowarat — a seductive dark-lacquered speakeasy delivering "Liquid Surreality" cocktails steeped in Chinatown apothecary botanicals.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Opium-Bar.html',
      reservation: {
        url: 'https://www.opiumbarbangkok.com/reservation',
        platform: 'Direct',
        phone: '+66 82 979 3950',
        instagram: '@opiumbarbkk',
        instagramUrl: 'https://www.instagram.com/opiumbarbkk/',
        website: 'https://www.opiumbarbangkok.com/',
        note: 'Reserve directly on opiumbarbangkok.com; enter through the Potong alleyway elevator to Floors 4–5.'
      },
      alcohol: {
        specialties: {
          gin: 'House-distilled Pokun Gin infused with traditional Chinese medicine botanicals',
          whisky: 'Smoky Scotch, Japanese whisky & apothecary spice Old Fashioneds',
          sake: 'Junmai sake, baijiu-kissed infusions & Asian herbal rice spirits'
        },
        serves: {
          tequila: 'Botanical mezcal & spiced agave pours',
          rum: 'Dark spiced rum & tea-infused highballs',
          amaro: 'Herbal bitter aperitifs & Chinese-medicine vermouths',
          champagne: 'Sparkling apothecary coupes & Champagne',
          mocktails: 'Zero-proof botanical elixirs & herbal tonics'
        }
      }
    },
    {
      id: 'bkk-god',
      country: 'bkk',
      name: 'G.O.D (Genius.On.Drugs)',
      source: 'the50',
      asiaRank: 31,
      ribbon: 'Asia #31 · Soi Nana Avant-Garde',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Soi Nana · 25–27 Soi Rammaitree',
      address: '25–27 Soi Rammaitree, Pom Prap, Pom Prap Sattru Phai, Bangkok 10100',
      lat: 13.74385,
      lng: 100.51225,
      style: 'Candlelit Gothic Shophouse Cocktail Lab',
      cats: ['top50', 'speakeasy'],
      photo: 'bkk-god',
      googleRating: 4.7,
      reviewCount: 252,
      price: '$$$$',
      avgDrink: '฿500',
      hours: 'Daily 6:00 PM–1:00 AM',
      shortHours: 'Daily · 6pm–1am',
      signature: 'Saketini 2.0, The Only Vesper Martini, Salted Cacao Negroni & uni pairings',
      summary: 'From the visionary YOLO Group behind Teens of Thailand and Asia Today — a candlelit, stained-glass Chinatown shophouse entered via a cocktail-shaker door handle, serving fearless culinary-paired drinks.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/the-list/god-bangkok.html',
      reservation: {
        url: 'https://nightify.co/venues/god/booking',
        platform: 'Nightify',
        instagram: '@god_bkk',
        instagramUrl: 'https://www.instagram.com/god_bkk/',
        note: 'Book online via Nightify; look for the cocktail-shaker handle on Soi Rammaitree.'
      },
      alcohol: {
        specialties: {
          gin: 'The Only Vesper Martini, bold botanical gins & clarified gin pairings',
          sake: 'Saketini 2.0, junmai daiginjo & savory uni-paired sake cocktails',
          amaro: 'Salted Cacao Negroni & experimental bitter digestif builds'
        },
        serves: {
          whisky: 'Peated Scotch, Japanese whisky & savory umami pours',
          vodka: 'Ultra-cold freezer martinis & clarified distillates',
          rum: 'Overproof & cane-spirit experimental infusions',
          mocktails: 'Adventurous zero-proof culinary pairings'
        }
      }
    },
    {
      id: 'bkk-aqua-bar',
      country: 'bkk',
      name: 'Aqua Bar',
      source: 'the50',
      asiaRank: 48,
      ribbon: 'Asia #48 · New Entry 2026',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Ratchadamri · Anantara Siam Courtyard',
      address: 'Anantara Siam Bangkok Hotel, 155 Ratchadamri Rd, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.740919,
      lng: 100.540311,
      style: 'Lush Tropical Courtyard Hotel Cocktail Garden',
      cats: ['top50', 'hotel'],
      photo: 'bkk-aqua-bar',
      googleRating: 4.7,
      reviewCount: 410,
      price: '$$$$',
      avgDrink: '฿480',
      hours: 'Daily 12:00 PM–12:00 AM',
      shortHours: 'Daily · 12pm–12am',
      signature: 'Dewdrop Whisper, Golden Lotus, Frog Prince\'s Cup & koi-pond botanical pours',
      summary: 'A landmark Asia #48 debut in 2026 — Anantara Siam\'s lush open-air Parichart courtyard bar set beside koi ponds and tropical palms, pouring playful garden-inspired cocktails and crisp Champagne from noon to midnight.',
      the50Url: 'https://www.the50.com/bars/best-in-asia/the-list/aqua-bar.html',
      reservation: {
        url: 'https://www.anantara.com/en/siam-bangkok/restaurants/aqua',
        platform: 'Direct',
        phone: '+66 2 431 9498',
        instagram: '@aquabarbangkok',
        instagramUrl: 'https://www.instagram.com/aquabarbangkok/',
        website: 'https://www.anantara.com/en/siam-bangkok/restaurants/aqua',
        note: 'Book via Anantara Siam website or walk in; live music sets in the courtyard nightly.'
      },
      alcohol: {
        specialties: {
          gin: 'Roku & artisanal botanical gin garden serves with Thai lotus & citrus',
          whisky: 'Savory shio-koji whisky builds, Scotch & Japanese single malts',
          champagne: 'Courtyard Champagne & sparkling garden aperitivi'
        },
        serves: {
          rum: 'Pineapple & tropical Thai rum garden cocktails',
          wine: 'Chilled European whites, rosé & cellar reds',
          amaro: 'Garden spritzes & Italian bitter aperitifs',
          mocktails: 'Botanical courtyard zero-proof infusions'
        }
      }
    },
    {
      id: 'bkk-vesper',
      country: 'bkk',
      name: 'Vesper',
      source: 'the50',
      asiaRank: 56,
      ribbon: 'Asia #56 · Silom Cocktail Stalwart',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Silom · 10/15 Convent Road (Sala Daeng)',
      address: '10/15 Convent Road (Soi Sala Daeng 2), Si Lom, Bang Rak, Bangkok 10500',
      lat: 13.727538,
      lng: 100.534838,
      style: 'Art-Inspired European-Thai Cocktail Bar',
      cats: ['top50'],
      photo: 'bkk-vesper',
      googleRating: 4.5,
      reviewCount: 1326,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Daily 5:30 PM–1:00 AM',
      shortHours: 'Daily · 5:30pm–1am',
      signature: 'Vesper Martini, People of Convent Road menu & serious zero-pretension classics',
      summary: 'A decade-long pillar of Bangkok\'s cocktail renaissance on Convent Road — sleek dark marble, warm lighting, and razor-sharp modern classics celebrating the characters and flavors of Silom.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Vesper.html',
      reservation: {
        url: 'https://www.vesperbar.co/',
        platform: 'Direct',
        phone: '+66 2 235 2777',
        instagram: '@vesperbkk',
        instagramUrl: 'https://www.instagram.com/vesperbkk/',
        website: 'https://www.vesperbar.co/',
        note: 'Reserve directly via vesperbar.co; smart casual dress code (no slippers or athletic wear).'
      },
      alcohol: {
        specialties: {
          gin: 'Signature Vesper Martini, dry London & botanical craft gins',
          amaro: 'Classic Italian Negronis, Milano-Torino & bespoke vermouth serves',
          whisky: 'Perfect Manhattans, Scotch single malts & rye Old Fashioneds'
        },
        serves: {
          vodka: 'Crisp freezer martinis & Espresso Martinis',
          rum: 'Daiquiris & aged rum stirred signatures',
          tequila: 'Clean agave highballs & mezcal Negronis',
          wine: 'Italian & French wines by the glass',
          mocktails: 'Zero-proof botanical classics'
        }
      }
    },
    {
      id: 'bkk-messengerservice',
      country: 'bkk',
      name: 'Messengerservice Bar',
      source: 'the50',
      asiaRank: 69,
      ribbon: 'Asia #69 · 4.8★ Chinatown Loft',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Pom Prap · 306 Santiphap Road',
      address: '306 Santiphap Rd, Pom Prap, Pom Prap Sattru Phai, Bangkok 10100',
      lat: 13.74239,
      lng: 100.511915,
      style: 'Industrial-Warm Neighborhood Craft Cocktail Bar',
      cats: ['top50', 'toprated'],
      photo: 'bkk-messengerservice',
      googleRating: 4.8,
      reviewCount: 252,
      price: '$$$',
      avgDrink: '฿440',
      hours: 'Tue–Sun 6:30 PM–1:00 AM (Closed Mon)',
      shortHours: 'Tue–Sun · 6:30pm–1am',
      signature: 'Seasonal Thai-produce clarified highballs, milk punches & bespoke classics',
      summary: 'A beloved 4.8★ Asia #69 gem tucked on Santiphap Road — an intimate, design-forward shophouse bar delivering soulful hospitality, precision ice, and inventive cocktails inspired by local Bangkok life.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Messenger-Service.html',
      reservation: {
        url: 'https://nightify.co/venues/messengerservice-bar/booking',
        platform: 'Nightify',
        phone: '+66 94 949 9493',
        instagram: '@messengerservicebar',
        instagramUrl: 'https://www.instagram.com/messengerservicebar/',
        note: 'Book online via Nightify; counter seats offer the best view of the bartenders at work.'
      },
      alcohol: {
        specialties: {
          gin: 'Clarified Thai-herb gin sours & crisp botanical builds',
          rum: 'House milk punches, Chalong Bay cane rum & spiced tiki riffs',
          whisky: 'Smooth bourbon, Japanese whisky highballs & stirred nightcaps'
        },
        serves: {
          tequila: 'Seasonal fruit & mezcal highballs',
          amaro: 'Bitter citrus aperitivi & modern Negronis',
          vodka: 'Clean clarified tea & fruit vodka serves',
          mocktails: 'Tailored zero-proof craft sodas'
        }
      }
    },
    {
      id: 'bkk-mahaniyom',
      country: 'bkk',
      name: 'Mahaniyom Cocktail Bar',
      source: 'the50',
      asiaRank: 76,
      ribbon: 'Asia #76 · Sustainable Culinary Bar',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Si Phraya · 2/F above 100 Mahaseth',
      address: '2/F, 104 Maha Set Rd, Si Phraya, Bang Rak, Bangkok 10500',
      lat: 13.729085,
      lng: 100.518304,
      style: 'Single-Ingredient Resourceful Thai Cocktail Bar',
      cats: ['top50', 'sustainable', 'speakeasy'],
      photo: 'bkk-mahaniyom',
      googleRating: 4.7,
      reviewCount: 313,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Tue–Sun 5:00 PM–12:00 AM (Closed Mon)',
      shortHours: 'Tue–Sun · 5pm–12am',
      signature: 'Squid, Pomelo, Cow & Ginger — nose-to-tail zero-waste Thai ingredient cocktails',
      summary: 'Upstairs from Michelin Bib Gourmand nose-to-tail restaurant 100 Mahaseth — a velvet-toned sanctuary where every drink celebrates a single Thai ingredient from peel to pith with bold, resourceful flair.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Mahaniyom-Cocktail-Bar.html',
      reservation: {
        url: 'https://nightify.co/venues/mahaniyom-cocktail-bar/booking',
        platform: 'Nightify',
        phone: '+66 61 664 6588',
        instagram: '@mahaniyom.cocktailbar',
        instagramUrl: 'https://www.instagram.com/mahaniyom.cocktailbar/',
        note: 'Book via Nightify or call +66 61 664 6588; climb the staircase beside 100 Mahaseth.'
      },
      alcohol: {
        specialties: {
          rum: 'Resourceful Thai cane rum, Mekhong & SangSom zero-waste infusions',
          whisky: 'Fat-washed bourbon & savory bone-marrow/spiced whisky serves',
          gin: 'Pomelo, Thai lime & botanical redistilled gin cocktails'
        },
        serves: {
          tequila: 'Savory squid-ink & chili mezcal creations',
          cognac: 'Spiced brandy & fruit-peel digestifs',
          amaro: 'House-macerated Thai herbal bitters',
          mocktails: 'Zero-proof whole-fruit Thai cordials'
        }
      }
    },
    {
      id: 'bkk-firefly',
      country: 'bkk',
      name: 'Firefly Bar',
      source: 'the50',
      asiaRank: 78,
      ribbon: 'Asia #78 · Sindhorn Kempinski Jazz',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Langsuan · Sindhorn Kempinski Hotel',
      address: 'Sindhorn Kempinski Hotel Bangkok, 80 Soi Ton Son, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.736862,
      lng: 100.543699,
      style: 'Grand Jazz-Lounge Hotel Cocktail Bar & Whisky Cellar',
      cats: ['top50', 'hotel', 'listening'],
      photo: 'bkk-firefly',
      googleRating: 4.6,
      reviewCount: 285,
      price: '$$$$',
      avgDrink: '฿500',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: 'River Flow, bespoke tableside jazz-era classics & rare single-cask drams',
      summary: 'Soaring ceilings, glowing backlit bottles, and nightly live jazz inside Sindhorn Kempinski — Firefly Bar pairs refined botanical signatures with one of Langsuan\'s deepest whisky and cigar-terrace collections.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Firefly.html',
      reservation: {
        url: 'https://www.kempinski.com/en/sindhorn-hotel/restaurants-bars/firefly-bar',
        platform: 'Direct',
        phone: '+66 2 095 9999',
        instagram: '@fireflybarbangkok',
        instagramUrl: 'https://www.instagram.com/fireflybarbangkok/',
        website: 'https://www.kempinski.com/en/sindhorn-hotel/restaurants-bars/firefly-bar',
        note: 'Reserve through Sindhorn Kempinski; nightly live jazz bands from 8:00 PM.'
      },
      alcohol: {
        specialties: {
          whisky: 'Extensive rare Scotch, Japanese single malt & bourbon whisky library',
          gin: 'Tableside Martini service & floral Southeast Asian gin pours',
          cognac: 'Collector XO Cognac, Armagnac & garden-terrace digestifs'
        },
        serves: {
          champagne: 'Prestige Champagne & sparkling hotel aperitifs',
          rum: 'Aged Caribbean & Thai rum jazz classics',
          amaro: 'Vintage Italian vermouth & bitter aperitivi',
          wine: 'Sommelier-selected Old & New World pours',
          mocktails: 'Zero-proof botanical garden signatures'
        }
      }
    },
    {
      id: 'bkk-the-loft',
      country: 'bkk',
      name: 'The Loft',
      source: 'the50',
      ribbon: '50 Best Discovery · 4.8★ 56/F Skyline',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Ratchadamri · Waldorf Astoria 56/F',
      address: '56/F Waldorf Astoria Bangkok, 151 Ratchadamri Rd, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.742422,
      lng: 100.540642,
      style: 'Art Deco 56th-Floor Luxury Hotel Bar & Champagne Lounge',
      cats: ['top50', 'toprated', 'hotel', 'rooftop'],
      photo: 'bkk-the-loft',
      googleRating: 4.8,
      reviewCount: 309,
      price: '$$$$',
      avgDrink: '฿540',
      hours: 'Sun–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–1:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: '1935 Old Waldorf-Astoria Bar Book revivals, Waldorf Claret Cup & skyline Champagne',
      summary: 'A breathtaking 4.8★ Art Deco sky sanctuary atop Waldorf Astoria Bangkok — bronze spiral staircases, panoramic sunset views over Royal Bangkok Sports Club, and forgotten 1935 New York classics reinvented with Thai artistry.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/The-Loft.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/theloftthailand/reservations/create/search/',
        platform: 'SevenRooms',
        phone: '+66 2 846 8851',
        instagram: '@waldorfastoriabangkok',
        instagramUrl: 'https://www.instagram.com/waldorfastoriabangkok/',
        website: 'https://www.hilton.com/en/hotels/bkkwawa-waldorf-astoria-bangkok/dining/the-loft/',
        note: 'Book online via SevenRooms for sunset window tables; smart-elegant dress code.'
      },
      alcohol: {
        specialties: {
          champagne: 'Adjacent Champagne Bar pouring rare vintage & grower Champagne by the glass',
          whisky: '18-year Scotch Whisky Smash, bourbon classics & collector drams',
          cognac: 'Waldorf Claret Cups, vintage Cognac & pre-prohibition brandy revivals'
        },
        serves: {
          gin: 'Art Deco martinis & artisanal botanical gin cocktails',
          amaro: 'Saffron vermouth & classic Italian aperitivi',
          wine: 'Grand Cru reds & crisp mineral whites',
          mocktails: 'Art-inspired zero-proof skyline cocktails'
        }
      }
    },
    {
      id: 'bkk-bamboo-bar',
      country: 'bkk',
      name: 'The Bamboo Bar',
      source: 'the50',
      ribbon: '50 Best Discovery · Since 1953 Legend',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Charoen Krung · Mandarin Oriental Bangkok',
      address: 'Mandarin Oriental, Bangkok, 48 Oriental Ave, Bang Rak, Bangkok 10500',
      lat: 13.723885,
      lng: 100.514155,
      style: 'Historic 1953 Live-Jazz Grand Hotel Bar',
      cats: ['top50', 'hotel', 'heritage', 'listening'],
      photo: 'bkk-bamboo-bar',
      googleRating: 4.6,
      reviewCount: 1248,
      price: '$$$$',
      avgDrink: '฿580',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: 'Hawker, Siam Samlor, legendary jazz-era Martinis & live soul vocals',
      summary: 'Bangkok\'s most storied cocktail institution since 1953 at the Mandarin Oriental — rattan accents, white-jacketed service, world-class nightly jazz, and Thailand\'s finest heritage cocktail craftsmanship.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/The-Bamboo-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 659 9000',
        instagram: '@mo_bangkok',
        instagramUrl: 'https://www.instagram.com/mo_bangkok/',
        website: 'https://www.mandarinoriental.com/en/bangkok/chao-phraya-river/dine/the-bamboo-bar',
        note: 'Walk-in seating only (no advance table bookings). Strict smart-elegant dress code (long trousers & closed shoes for gentlemen).'
      },
      alcohol: {
        specialties: {
          whisky: 'Iconic Scotch, Japanese whisky & smoked heritage Old Fashioneds',
          gin: 'Classic Bamboo Bar Martinis & botanical Thai-citrus gin serves',
          champagne: 'Mandarin Oriental Champagne & celebratory jazz-night pours'
        },
        serves: {
          rum: 'Spiced Thai & Caribbean rum classics',
          cognac: 'Rare vintage Cognac & after-dinner brandies',
          amaro: 'Timeless Negronis & Italian vermouth cocktails',
          mocktails: 'Elegant zero-proof jazz-lounge botanicals'
        }
      }
    },
    {
      id: 'bkk-tep-bar',
      country: 'bkk',
      name: 'TEP BAR',
      source: 'the50',
      ribbon: '50 Best Discovery · Cultural Bar of Thailand',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Soi Nana · 69–71 Chinatown',
      address: '69–71 Soi Nana, Pom Prap, Pom Prap Sattru Phai, Bangkok 10100',
      lat: 13.739852,
      lng: 100.514029,
      style: 'Thai Herbal Ya Dong & Live Traditional Music Bar',
      cats: ['top50', 'heritage', 'listening'],
      photo: 'bkk-tep-bar',
      googleRating: 4.5,
      reviewCount: 1612,
      price: '$$$',
      avgDrink: '฿390',
      hours: 'Daily 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm–12am',
      signature: 'Ya Dong herbal spirit tasting flights, Mekhong signatures & live khim/ranat Thai music',
      summary: 'The "Cultural Bar of Thailand" on Chinatown\'s Soi Nana — exposed brick, flickering candles, live classical Thai musicians, and artisanal house-infused Ya Dong Thai herbal spirits served on brass trays.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Tep-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 98 467 2944',
        instagram: '@tepbarbkk',
        instagramUrl: 'https://www.instagram.com/tepbarbkk/',
        note: 'Reserve via Instagram DM (@tepbarbkk) or call +66 98 467 2944; arrive by 7:30 PM for live traditional Thai music.'
      },
      alcohol: {
        specialties: {
          sake: 'Artisanal Thai Ya Dong rice-spirit herbal infusions & Sato rice wine flights',
          rum: 'Mekhong spiced Thai spirit, SangSom & Chalong Bay sugarcane cocktails',
          mocktails: 'Traditional Thai herbal zero-proof elixirs with pandan, bael & tamarind'
        },
        serves: {
          gin: 'Thai botanical gin infusions with galangal & kaffir lime',
          whisky: 'Thai-spiced whisky highballs',
          beer: 'Local Thai craft beers & pale ales'
        }
      }
    },
    {
      id: 'bkk-rabbit-hole',
      country: 'bkk',
      name: 'Rabbit Hole',
      source: 'the50',
      ribbon: '50 Best Discovery · Thonglor Speakeasy',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · 125 Sukhumvit Soi 55',
      address: '125 Thong Lo (Sukhumvit Soi 55), Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.730222,
      lng: 100.581166,
      style: 'Three-Story Unmarked Door Thonglor Speakeasy',
      cats: ['top50', 'speakeasy'],
      photo: 'bkk-rabbit-hole',
      googleRating: 4.5,
      reviewCount: 1182,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Daily 7:00 PM–2:00 AM',
      shortHours: 'Daily · 7pm–2am',
      signature: 'Truffle Martini, modern botanical signatures & 3-story leather-and-brass theater',
      summary: 'Behind an unmarked wooden door on Thonglor lies a soaring three-story cocktail temple of glowing brass, leather booths, and precision mixology that remains one of Bangkok\'s most essential late-night hideaways.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Rabbit-Hole.html',
      reservation: {
        url: 'https://tabu.social/venues/rabbit-hole',
        platform: 'Tabu',
        phone: '+66 98 532 3500',
        instagram: '@rabbitholebkk',
        instagramUrl: 'https://www.instagram.com/rabbitholebkk/',
        website: 'https://rabbitholebkk.com/',
        note: 'Book online via Tabu or call +66 98 532 3500; look for the unmarked wooden door between Soi 5 and 7.'
      },
      alcohol: {
        specialties: {
          gin: 'Truffle Martini, botanical gin sours & aromatic freezer pours',
          whisky: 'Japanese whisky, Scotch single malts & smoked speakeasy Old Fashioneds',
          vodka: 'Clarified savory vodka martinis & late-night Espresso Martinis'
        },
        serves: {
          rum: 'Aged dark rum & spiced tropical pours',
          tequila: 'Smoky mezcal & citrus agave builds',
          amaro: 'Bitter digestifs & house Negroni flights',
          champagne: 'Late-night Champagne & sparkling cocktails',
          mocktails: 'Zero-proof botanical mocktails'
        }
      }
    },
    {
      id: 'bkk-008-bar',
      country: 'bkk',
      name: '008 Bar',
      source: 'the50',
      ribbon: '50 Best Discovery · WWII Prohibition Lounge',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · 11/F Muu Bangkok (Eight Thonglor)',
      address: '11/F Muu Bangkok Hotel (Eight Thonglor), 88/333 Thong Lo Soi 8, Watthana, Bangkok 10110',
      lat: 13.730744,
      lng: 100.582071,
      style: '1940s Speakeasy Hotel Cocktail & Whisky Lounge',
      cats: ['top50', 'speakeasy', 'hotel'],
      photo: 'bkk-008-bar',
      googleRating: 4.6,
      reviewCount: 164,
      price: '$$$',
      avgDrink: '฿450',
      hours: 'Daily 6:00 PM–1:00 AM',
      shortHours: 'Daily · 6pm–1am',
      signature: 'WWII-era Aviation, Boulevardier & rare Japanese/Scotch whisky flights',
      summary: 'Tucked on the 11th floor of Muu Bangkok in Eight Thonglor — a handsome mahogany-and-leather 1940s speakeasy framed by backlit spirit niches, jazz records, and classically balanced spirit-forward cocktails.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/008-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 392 8959',
        instagram: '@008bar.bkk',
        instagramUrl: 'https://www.instagram.com/008bar.bkk/',
        note: 'Reserve via +66 2 392 8959 or Instagram DM; walk-ins welcome at the long wooden counter.'
      },
      alcohol: {
        specialties: {
          whisky: 'Deep Scotch, bourbon, rye & Japanese single malt whisky cabinet',
          gin: '1940s Aviation, Last Word & dry Martini craftsmanship',
          cognac: 'Classic Sidecar, Vieux Carré & aged Cognac pours'
        },
        serves: {
          rum: 'Vintage-style rum punches & daiquiris',
          amaro: 'Boulevardiers, Negronis & vintage herbal liqueurs',
          mocktails: 'Classic zero-proof prohibition spritzes'
        }
      }
    },
    {
      id: 'bkk-stella',
      country: 'bkk',
      name: 'Stella',
      source: 'the50',
      ribbon: '50 Best Discovery · Capella Riverside',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Riverside · Capella Bangkok',
      address: 'Capella Bangkok, 300/2 Charoen Krung Rd, Yannawa, Sathon, Bangkok 10120',
      lat: 13.713273,
      lng: 100.511162,
      style: 'Opulent Riverside Salon & Dessert-Cocktail Bar',
      cats: ['top50', 'hotel'],
      photo: 'bkk-stella',
      googleRating: 4.5,
      reviewCount: 287,
      price: '$$$$',
      avgDrink: '฿550',
      hours: 'Daily 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm–12am',
      signature: 'Heroines of Asia botanical cocktails, white-peacock salon & patisserie pairings',
      summary: 'Capella Bangkok\'s jewel-box Chao Phraya salon — emerald walls, gilded botanicals, a bespoke sculptural white peacock, and storytelling cocktails inspired by pioneering women across Asia alongside haute patisserie.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Stella.html',
      reservation: {
        url: 'https://capellahotels.com/en/capella-bangkok/dining/stella',
        platform: 'Direct',
        phone: '+66 2 098 3888',
        instagram: '@stellabangkok',
        instagramUrl: 'https://www.instagram.com/stellabangkok/',
        website: 'https://capellahotels.com/en/capella-bangkok/dining/stella',
        note: 'Reserve directly on capellahotels.com or via Capella Bangkok concierge (+66 2 098 3888).'
      },
      alcohol: {
        specialties: {
          champagne: 'Bespoke Capella Champagne trolley & prestige cuvée pours',
          gin: 'Floral & tea-infused botanical gin signatures',
          cognac: 'Rare Cognac & patisserie-paired dessert digestifs'
        },
        serves: {
          whisky: 'Aged single malts & Japanese whisky salon pours',
          rum: 'Spiced artisanal rum & cacao nightcaps',
          amaro: 'Silk-smooth vermouth & floral aperitivi',
          mocktails: 'Haute zero-proof botanical infusions'
        }
      }
    },
    {
      id: 'bkk-nuss-bar',
      country: 'bkk',
      name: 'Nuss Bar',
      source: 'the50',
      ribbon: '50 Best Discovery · Wat Pho View',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Tha Tien · 336 Maha Rat Rd (above Nusara)',
      address: '336 Maha Rat Rd, Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok 10200',
      lat: 13.745912,
      lng: 100.491473,
      style: 'Royal-Quarter Heritage Cocktail Salon by Chef Ton & Ronnaporn',
      cats: ['top50', 'heritage'],
      photo: 'bkk-nuss-bar',
      googleRating: 4.3,
      reviewCount: 72,
      price: '$$$$',
      avgDrink: '฿480',
      hours: 'Wed–Mon 5:00 PM–12:00 AM (Closed Tue)',
      shortHours: 'Wed–Mon · 5pm–12am',
      signature: 'Thai-royal botanical Negronis, Wat Pho temple-view classics & Nusara bites',
      summary: 'A collaboration between Michelin-starred Chef Ton (Le Du / Nusara) and veteran bartender Ronnaporn Kanivichaporn — set in an intimate Tha Tien shophouse overlooking the illuminated spires of Wat Pho.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Nuss-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 97 293 5549',
        instagram: '@nussbarbkk',
        instagramUrl: 'https://www.instagram.com/nussbarbkk/',
        note: 'Reserve by phone (+66 97 293 5549) or Instagram DM; walk-ins welcome for pre- or post-dinner drinks.'
      },
      alcohol: {
        specialties: {
          amaro: 'Thai-spiced Negronis, artisanal vermouths & Old Town aperitivi',
          gin: 'Kaffir lime, pomelo & Thai botanical craft gin martinis',
          whisky: 'Refined Scotch & bourbon classics paired with Thai royal snacks'
        },
        serves: {
          rum: 'Phraya & Thai sugarcane rum twists',
          wine: 'Chef Ton\'s curated natural & Old World wines',
          champagne: 'Temple-view Champagne pours',
          mocktails: 'Royal Thai floral zero-proof refreshments'
        }
      }
    },
    {
      id: 'bkk-charmkrung',
      country: 'bkk',
      name: 'Charmkrung',
      source: 'the50',
      ribbon: '50 Best Discovery · 4.7★ Natural Wine',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Talat Noi · 6/F, 839 Charoen Krung Rd',
      address: '6/F, 839 Charoen Krung Rd, Talat Noi, Samphanthawong, Bangkok 10100',
      lat: 13.734433,
      lng: 100.514271,
      style: '1950s Walk-Up Natural Wine Bar & Modern Thai Bistro',
      cats: ['top50', 'toprated', 'rooftop'],
      photo: 'bkk-charmkrung',
      googleRating: 4.7,
      reviewCount: 534,
      price: '$$$',
      avgDrink: '฿400',
      hours: 'Wed–Sun 5:30 PM–11:30 PM (Closed Mon–Tue)',
      shortHours: 'Wed–Sun · 5:30pm–11:30pm',
      signature: 'Skin-contact orange wines, pét-nat bottles & inventive Thai-accented small plates',
      summary: 'Climb to the 6th floor of a retro 1950s Charoen Krung office block for a 50 Best Discovery gem from the Charmgang team — pouring electric natural wines and grower bubbles alongside bold modern Thai bar plates.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Thailand/Bangkok/Charmkrung.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 97 994 5523',
        instagram: '@charmkrung',
        instagramUrl: 'https://www.instagram.com/charmkrung/',
        note: 'Reserve via Instagram (@charmkrung) or phone (+66 97 994 5523); popular for sunset natural wine sessions.'
      },
      alcohol: {
        specialties: {
          wine: 'Low-intervention natural wines, orange skin-contact, Jura & Loire bottles',
          champagne: 'Pét-nat, grower Champagne & crisp natural sparkling pours',
          amaro: 'Herbal aperitivo spritzes & bitter wine-based cocktails'
        },
        serves: {
          gin: 'Thai-citrus G&Ts & crisp aperitif highballs',
          sake: 'Craft junmai & umeshu pours',
          beer: 'Small-batch Thai craft beers',
          mocktails: 'House fermented Thai fruit sodas'
        }
      }
    },

    // ==================== TIER 3: 30 VERIFIED ACTIVE 4.6★–4.9★ GOOGLE MAPS BANGKOK GEMS ====================
    {
      id: 'bkk-bisou',
      country: 'bkk',
      name: 'Bisou Bangkok',
      source: 'google_top',
      ribbon: '4.9★ · 3,547 Reviews · MICHELIN Selected',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Langsuan · 68/9 Soi Langsuan',
      address: '68/9 Soi Langsuan, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.741531,
      lng: 100.544239,
      style: 'Parisian Candlelit Gastro-Wine & Champagne Bar',
      cats: ['toprated'],
      photo: 'bkk-bisou',
      googleRating: 4.9,
      reviewCount: 3547,
      price: '$$$$',
      avgDrink: '฿460',
      hours: 'Daily 5:30 PM–1:00 AM',
      shortHours: 'Daily · 5:30pm–1am',
      signature: 'Grower Champagne, Burgundy & Jura cellar by sommelier Théo Lavergne & truffle French toast',
      summary: 'One of Bangkok\'s highest-rated venues (4.9★ across 3,500+ reviews, MICHELIN Selected) — Chef Antoine Darquin & sommelier Théo Lavergne\'s sultry Parisian townhouse with a mirrored spiral staircase and rare French cellar.',
      reservation: {
        url: 'https://book.bistrochat.com/bisou-bangkok',
        platform: 'Bistrochat',
        phone: '+66 96 025 5858',
        instagram: '@bisoubangkok',
        instagramUrl: 'https://www.instagram.com/bisoubangkok/',
        website: 'https://bisoubangkok.com/',
        note: 'Book online via Bistrochat; walk-ins welcome at the front bar counter when seats allow.'
      },
      alcohol: {
        specialties: {
          wine: 'Rare French Burgundy, Jura, Loire & boutique European cellar wines',
          champagne: 'Grower Champagne, Blanc de Blancs & celebratory cuvées by the glass',
          cognac: 'Artisanal French Cognac, Armagnac & Calvados digestifs'
        },
        serves: {
          amaro: 'French aperitifs, Lillet, Suze & vermouth spritzes',
          gin: 'French botanical gin & crisp martinis',
          mocktails: 'Zero-proof Parisian botanical & verjus pairings'
        }
      }
    },
    {
      id: 'bkk-blessing-shophouse',
      country: 'bkk',
      name: 'BLESSING SHOPHOUSE',
      source: 'google_top',
      ribbon: '4.9★ · Architect-Owned Asok Speakeasy',
      area: 'Asok & Phrom Phong',
      landmark: 'Asok · 6/5 Sukhumvit Soi 14',
      address: '6/5 Sukhumvit Soi 14, Khlong Toei, Bangkok 10110',
      lat: 13.735507,
      lng: 100.559952,
      style: 'Thai-Chinese "Ancient Modernism" Speakeasy',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'bkk-blessing-shophouse',
      googleRating: 4.9,
      reviewCount: 308,
      price: '$$$',
      avgDrink: '฿440',
      hours: 'Tue–Sun 6:00 PM–12:00 AM (Closed Mon)',
      shortHours: 'Tue–Sun · 6pm–12am',
      signature: 'Five Spice spirit-forward signature, Wong Kar-wai lighting & auspicious cocktails',
      summary: 'A breathtaking 4.9★ architect-designed former antique shop steps from BTS Asok — blending cinematic Wong Kar-wai warmth, a suspended silver moon ceiling, and auspicious Thai-Chinese botanical cocktails.',
      reservation: {
        url: 'https://blessingshophouse.com/booking/',
        platform: 'Direct',
        phone: '+66 95 596 4655',
        instagram: '@blessingshophouse',
        instagramUrl: 'https://www.instagram.com/blessingshophouse/',
        website: 'https://blessingshophouse.com/',
        note: 'Reserve directly on blessingshophouse.com; intimate two-story seating fills fast on weekends.'
      },
      alcohol: {
        specialties: {
          whisky: 'Five-spice infused bourbon, Japanese whisky & smoky Chinese-tea Old Fashioneds',
          gin: 'Osmanthus, chrysanthemum & auspicious botanical gin builds',
          sake: 'Shaoxing, baijiu-kissed & sake-forward Chinese-heritage cocktails'
        },
        serves: {
          rum: 'Spiced dark rum & roasted oolong infusions',
          amaro: 'Herbal bitter digestifs & Negroni variations',
          mocktails: 'Zero-proof auspicious Chinese-tea elixirs'
        }
      }
    },
    {
      id: 'bkk-duke-of-beerington',
      country: 'bkk',
      name: 'Duke of Beerington',
      source: 'google_top',
      ribbon: '4.9★ · Cult Craft Beer Bottle Shop',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · G/F SK Tower, 858 Sukhumvit Rd',
      address: 'G/F SK Tower, 858 Sukhumvit Rd (near Soi 38 / BTS Thong Lo), Phra Khanong, Khlong Toei, Bangkok 10110',
      lat: 13.720081,
      lng: 100.579365,
      style: 'Minimalist Cult Craft Beer Bar & Bottle Shop',
      cats: ['toprated'],
      photo: 'bkk-duke-of-beerington',
      googleRating: 4.9,
      reviewCount: 126,
      price: '$$',
      avgDrink: '฿300',
      hours: 'Tue–Sat 2:00 PM–11:00 PM · Sun 4:00 PM–11:00 PM (Closed Mon)',
      shortHours: 'Tue–Sun · from 2pm',
      signature: 'Rotating UK/US/Japanese hazy IPAs, imperial stouts & Thai microbrews curated by Um',
      summary: 'A 4.9★ cult temple for Bangkok\'s beer geeks steps from BTS Thong Lo — spartan white walls, three meticulously curated rotating taps, and fridges packed with 100+ fresh Verdant, Track, Japanese, and legal Thai craft brews.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 92 887 7141',
        instagram: '@dukeofbeerington',
        instagramUrl: 'https://www.instagram.com/dukeofbeerington/',
        note: 'Casual walk-in craft beer bar & bottle shop; opens early at 2:00 PM Tue–Sat.'
      },
      alcohol: {
        specialties: {
          beer: '100+ curated hazy IPAs, West Coast IPAs, milk stouts, sours & Thai craft drafts'
        },
        serves: {
          wine: 'Select craft ciders & fruit ferments',
          mocktails: 'Non-alcoholic craft beers & sodas'
        }
      }
    },
    {
      id: 'bkk-last-call',
      country: 'bkk',
      name: 'Last Call Bar Bkk',
      source: 'google_top',
      ribbon: '4.9★ · 10-Seat Japanese-Style Counter',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · 413/10–12 Thong Lo 25',
      address: '413/10–12 Thong Lo (Soi 25), Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.734841,
      lng: 100.582921,
      style: 'Intimate 10-Seat Japanese-Style Vinyl Classic Bar',
      cats: ['toprated', 'speakeasy', 'listening'],
      photo: 'bkk-last-call',
      googleRating: 4.9,
      reviewCount: 88,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Sun–Thu 6:30 PM–1:30 AM (check IG for Fri–Sat)',
      shortHours: 'Sun–Thu · 6:30pm–1:30am',
      signature: 'Humble Japanese-precision classic cocktails, vinyl jazz & bespoke counter pours',
      summary: 'Opened by Bangkok veteran bartender Vipop "Tor" Jinaphan — a hushed 4.9★ U-shaped wooden counter seating just 10 guests, spinning jazz vinyl and executing timeless classic cocktails with Tokyo-level focus.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 96 612 0532',
        instagram: '@lastcallbar.bkk',
        instagramUrl: 'https://www.instagram.com/lastcallbar.bkk/',
        note: 'Only 10 counter seats — message @lastcallbar.bkk or call +66 96 612 0532 before visiting.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts, Scotch & razor-sharp stirred whisky classics',
          gin: 'Hand-carved ice Martinis, Gimlets & White Ladies',
          amaro: 'Classic Negronis, Hanky Pankys & balanced vermouth serves'
        },
        serves: {
          cognac: 'Classic Sidecars & Vieux Carrés',
          rum: 'Clean Daiquiris & aged rum nightcaps',
          vodka: 'Crisp classic vodka cocktails',
          mocktails: 'Tailored zero-proof citrus & tea classics'
        }
      }
    },
    {
      id: 'bkk-bangkok-heightz',
      country: 'bkk',
      name: 'Bangkok Heightz Rooftop Bar',
      source: 'google_top',
      ribbon: '4.8★ · 3,560 Reviews · 39/F Asok',
      area: 'Asok & Phrom Phong',
      landmark: 'Asok · 39/F The Continent Hotel',
      address: '39/F Montraj Continent Sukhumvit (The Continent Hotel), 413 Sukhumvit Rd, Watthana, Bangkok 10110',
      lat: 13.736386,
      lng: 100.562058,
      style: '39th-Floor Thai Street-Culture Skyline Rooftop Bar',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-bangkok-heightz',
      googleRating: 4.8,
      reviewCount: 3560,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm–2am',
      signature: 'Thai-inspired sunset rooftop cocktails, skyline views over Asok & modern Thai bites',
      summary: 'A crowd-favorite 4.8★ open-air rooftop perched 39 floors directly above the Asok BTS/MRT interchange — pairing panoramic Sukhumvit sunset vistas with Thai-spiced cocktails and late-night beats until 2:00 AM.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 686 7000',
        instagram: '@bangkokheightz',
        instagramUrl: 'https://www.instagram.com/bangkokheightz/',
        website: 'https://montraj.com/continent-hotel/bangkok-heightz-rooftop-restaurant-sukhumvit/',
        note: 'Reserve by phone (+66 2 686 7000) for front-row sunset terrace seats.'
      },
      alcohol: {
        specialties: {
          gin: 'Lemongrass, Thai basil & sunset botanical gin cocktails',
          rum: 'Mekhong & tropical Thai rum rooftop signatures',
          champagne: 'Sunset sparkling wine & Champagne skyline pours'
        },
        serves: {
          whisky: 'Scotch, bourbon & highballs',
          vodka: 'Chilled skyline vodka cocktails & Passionfruit Martinis',
          beer: 'Cold Thai & international drafts',
          wine: 'Chilled whites, rosé & reds by the glass',
          mocktails: 'Tropical zero-proof rooftop coolers'
        }
      }
    },
    {
      id: 'bkk-axis-and-spin',
      country: 'bkk',
      name: 'Axis & Spin Rooftop Bar',
      source: 'google_top',
      ribbon: '4.8★ · 1,933 Reviews · 38/F Sky Lounge',
      area: 'Asok & Phrom Phong',
      landmark: 'Asok · 38/F The Continent Hotel',
      address: '38/F Montraj Continent Sukhumvit (The Continent Hotel), 413 Sukhumvit Rd, Watthana, Bangkok 10110',
      lat: 13.73656,
      lng: 100.56224,
      style: '38th-Floor Glass-Walled Cosmic Sky Lounge',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-axis-and-spin',
      googleRating: 4.8,
      reviewCount: 1933,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm–2am',
      signature: 'Planetary theatrical cocktails, tableside mixology & air-conditioned 38/F panoramic views',
      summary: 'One floor below Bangkok Heightz, this sleek 4.8★ glass-walled sky lounge offers uninterrupted floor-to-ceiling views across Sukhumvit with air-conditioned comfort, tableside cocktails, and DJs till 2:00 AM.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 686 7000',
        instagram: '@axisandspin',
        instagramUrl: 'https://www.instagram.com/axisandspin/',
        website: 'https://montraj.com/continent-hotel/axis-and-spin-restaurant/',
        note: 'Call +66 2 686 7000 for corner window lounge seating; great rainy-day skyline option.'
      },
      alcohol: {
        specialties: {
          tequila: 'Citrus & smoky planetary tequila signatures',
          gin: 'Floral & botanical sky-lounge gin builds',
          vodka: 'Theatrical fruit & espresso vodka martinis'
        },
        serves: {
          whisky: 'Single malts & smoked Old Fashioneds',
          rum: 'Tropical spiced rum cocktails',
          wine: 'International wines & sparkling pours',
          beer: 'Draft & bottled beers',
          mocktails: 'Colorful zero-proof sky-lounge mocktails'
        }
      }
    },
    {
      id: 'bkk-bar-335',
      country: 'bkk',
      name: 'BAR 335',
      source: 'google_top',
      ribbon: '4.8★ · 741 Reviews · Japanese Vinyl Bar',
      area: 'Asok & Phrom Phong',
      landmark: 'Phrom Phong · 5/9 Soi Phrom Si 1',
      address: '5/9 Soi Phrom Si 1 (between Sukhumvit 39 & 49), Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.73641,
      lng: 100.572894,
      style: 'Warm Wood Japanese-Inspired Vinyl & Cocktail Bar',
      cats: ['toprated', 'listening', 'speakeasy'],
      photo: 'bkk-bar-335',
      googleRating: 4.8,
      reviewCount: 741,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Daily 8:00 PM–3:00 AM',
      shortHours: 'Daily · 8pm–3am',
      signature: 'Seasonal fresh-fruit Japanese cocktails, vinyl disco/afro-jazz & 3am late-night vibes',
      summary: 'A glowing 4.8★ sanctuary tucked down a quiet Phrom Phong lane — warm timber, low candlelight, DJs flipping vinyl funk and afro-jazz, and deceptively crisp Japanese-style cocktails pouring until 3:00 AM.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 98 280 2984',
        instagram: '@bar335bkk',
        instagramUrl: 'https://www.instagram.com/bar335bkk/',
        note: 'Reserve via Instagram (@bar335bkk) or call +66 98 280 2984; stays lively until 3:00 AM.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese whisky highballs, Yamazaki, Hibiki & smoky late-night pours',
          gin: 'Seasonal fresh-fruit Japanese gin sours & crisp G&Ts',
          sake: 'Umeshu, yuzushu & shochu highball builds'
        },
        serves: {
          rum: 'Balanced dark rum & tropical classics',
          tequila: 'Clean agave highballs & margaritas',
          vodka: 'Fresh-pressed fruit vodka sours',
          mocktails: 'Zero-proof fresh seasonal fruit mocktails'
        }
      }
    },
    {
      id: 'bkk-you-know-where',
      country: 'bkk',
      name: 'YOU KNOW WHERE',
      source: 'google_top',
      ribbon: '4.8★ · 698 Reviews · 3-Door Speakeasy',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Silom · 185 Silom Rd (near BTS Sala Daeng)',
      address: '185 Si Lom Rd, Si Lom, Bang Rak, Bangkok 10500',
      lat: 13.722788,
      lng: 100.520135,
      style: 'Trick-Door Antique-Shop Speakeasy & Dice-Roll Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'bkk-you-know-where',
      googleRating: 4.8,
      reviewCount: 698,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Tue–Thu & Sun 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–1:30 AM (Closed Mon)',
      shortHours: 'Tue–Sun · from 6pm',
      signature: 'Dice-roll bespoke cocktail ritual (base spirit, scent & flavor) behind 3 trick doors',
      summary: 'A playful 4.8★ Silom speakeasy where entry starts with picking the one real door out of three — stepping into a cozy emerald antique-cabinet room famed for its custom dice-roll cocktail ritual.',
      reservation: {
        url: 'https://nightify.co/venues/you-know-where/booking',
        platform: 'Nightify',
        phone: '+66 63 845 3656',
        instagram: '@youknowwhere.bkk',
        instagramUrl: 'https://www.instagram.com/youknowwhere.bkk/',
        note: 'Book online via Nightify; look for the row of three emerald doors along Silom Road.'
      },
      alcohol: {
        specialties: {
          whisky: 'Bespoke dice-roll bourbon, rye & smoky Scotch creations',
          gin: 'Aromatic botanical gin infusions & floral custom builds',
          rum: 'Spiced & aged rum bespoke counter serves'
        },
        serves: {
          tequila: 'Smoky mezcal & citrus tequila custom rolls',
          vodka: 'Fruit-forward & herbal vodka builds',
          amaro: 'Bitter classic twists & Negronis',
          mocktails: 'Custom dice-roll zero-proof mocktails'
        }
      }
    },
    {
      id: 'bkk-bottle-rockets',
      country: 'bkk',
      name: 'Bottle Rockets',
      source: 'google_top',
      ribbon: '4.8★ · 30 Craft Beer Taps & Live Music',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Surawong / Silom · 942/26 Rama IV Rd',
      address: '942/26 Rama IV Rd (beside Charn Issara Tower), Suriyawong, Bang Rak, Bangkok 10500',
      lat: 13.730046,
      lng: 100.534095,
      style: 'Wes Anderson-Styled 30-Tap Craft Beer Bar',
      cats: ['toprated', 'listening'],
      photo: 'bkk-bottle-rockets',
      googleRating: 4.8,
      reviewCount: 506,
      price: '$$',
      avgDrink: '฿280',
      hours: 'Daily 6:00 PM–12:00 AM',
      shortHours: 'Daily · 6pm–12am',
      signature: '30 rotating cold-chain Thai & global craft beer taps, live acoustic bands & Thai bar bites',
      summary: 'A buzzing 4.8★ Silom craft beer flagship inspired by Wes Anderson\'s debut film — pouring 30 meticulously cold-chained Thai and international craft taps alongside nightly live bands steps from MRT Silom.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 91 808 4338',
        instagram: '@bottlerocketsbar',
        instagramUrl: 'https://www.instagram.com/bottlerocketsbar/',
        note: 'Walk-ins welcome or call +66 91 808 4338 for group tables during live music nights.'
      },
      alcohol: {
        specialties: {
          beer: '30 rotating craft taps — 10+ local Thai craft brews, hazy IPAs, sours, stouts & imported cans'
        },
        serves: {
          wine: 'House reds, whites & fruit ciders',
          gin: 'Simple taproom G&Ts & highballs',
          mocktails: 'Zero-proof craft sodas & non-alcoholic beers'
        }
      }
    },
    {
      id: 'bkk-asia-today',
      country: 'bkk',
      name: 'Asia Today Bar',
      source: 'google_top',
      ribbon: '4.8★ · Wild Thai Honey & Indigenous Herbs',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Soi Nana · 35 Soi Nana, Chinatown',
      address: '35 Soi Nana, Pom Prap, Pom Prap Sattru Phai, Bangkok 10100',
      lat: 13.74005,
      lng: 100.51422,
      style: 'Wild Thai Honey & Foraged Botanicals Cocktail Bar',
      cats: ['toprated', 'sustainable', 'speakeasy'],
      photo: 'bkk-asia-today',
      googleRating: 4.8,
      reviewCount: 505,
      price: '$$$',
      avgDrink: '฿450',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: '13 varieties of single-origin wild Thai honey cocktails & indigenous northern Thai herbs',
      summary: 'A former Asia\'s 50 Best trailblazer still rocking a 4.8★ rating on Soi Nana — look for the cheeky pink neon sign and dive into cocktails spotlighting 13 rare regional wild Thai honeys and foraged hill-tribe herbs.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 96 889 1313',
        instagram: '@asiatodaybar',
        instagramUrl: 'https://www.instagram.com/asiatodaybar/',
        note: 'Mostly walk-in; call +66 96 889 1313 or message @asiatodaybar for small groups.'
      },
      alcohol: {
        specialties: {
          rum: 'Wild Thai honey, sugarcane rum & Phraya/Chalong Bay botanical infusions',
          gin: 'Foraged northern Thai herb gins & beeswax-washed martinis',
          whisky: 'Wild-honey Penicillins & smoked Thai-spice whisky serves'
        },
        serves: {
          tequila: 'Honeyed mezcal & native citrus builds',
          amaro: 'Bitter wild-root Thai infusions',
          mocktails: 'Wild Thai honey & foraged-herb zero-proof tonics'
        }
      }
    },
    {
      id: 'bkk-fnkytown',
      country: 'bkk',
      name: 'F*nkytown',
      source: 'google_top',
      ribbon: '4.8★ · Closed-Loop Culinary Cocktails',
      area: 'Asok & Phrom Phong',
      landmark: 'Phrom Phong · 4–5/F above Sarnies, Soi 37',
      address: '4–5/F, 1/39 Sukhumvit Soi 37, Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.730603,
      lng: 100.570341,
      style: '70s-Groove Closed-Loop Culinary Cocktail Bar',
      cats: ['toprated', 'sustainable'],
      photo: 'bkk-fnkytown',
      googleRating: 4.8,
      reviewCount: 295,
      price: '$$$',
      avgDrink: '฿440',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm–12am',
      signature: '1–5 Funkiness Scale cocktails — Green Curry, Caesar Salad & Tokyo Banana riffs',
      summary: 'Hidden atop Sarnies café steps from BTS Phrom Phong — this 4.8★ retro-70s lounge grades every zero-waste cocktail on a 1-to-5 "funkiness scale" with wildly delicious riffs on Thai dishes and comfort food.',
      reservation: {
        url: 'https://www.fnkytown.bar/',
        platform: 'Direct',
        phone: '+66 63 845 1844',
        instagram: '@fnkytown.bar',
        instagramUrl: 'https://www.instagram.com/fnkytown.bar/',
        website: 'https://www.fnkytown.bar/',
        note: 'Book online via fnkytown.bar; includes an indoor 70s booth lounge and breezy 5/F terrace.'
      },
      alcohol: {
        specialties: {
          gin: 'Green Curry & savory culinary-distilled gin builds',
          rum: 'Fermented tropical fruit & caramelized banana rum signatures',
          vodka: 'Clarified Caesar Salad & savory zero-waste vodka martinis'
        },
        serves: {
          whisky: 'Miso-butter & toasted-grain whisky cocktails',
          tequila: 'Tom Yum & fermented-chili agave serves',
          wine: 'Funky natural wines & pét-nat',
          mocktails: 'Zero-proof kitchen-ferment sodas'
        }
      }
    },
    {
      id: 'bkk-wine-merchant-silom',
      country: 'bkk',
      name: 'The Wine Merchant Silom',
      source: 'google_top',
      ribbon: '4.8★ · Park Silom Cellar & Beccheria',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Silom · G/F Park Silom, 1 Convent Rd',
      address: 'G/F Park Silom, 1 Convent Rd, Si Lom, Bang Rak, Bangkok 10500',
      lat: 13.727408,
      lng: 100.533968,
      style: 'Glass-Arch Fine Wine Cellar & European Wine Bar',
      cats: ['toprated'],
      photo: 'bkk-wine-merchant-silom',
      googleRating: 4.8,
      reviewCount: 64,
      price: '$$$',
      avgDrink: '฿380',
      hours: 'Daily 11:00 AM–11:00 PM',
      shortHours: 'Daily · 11am–11pm',
      signature: 'Retail-priced fine European appellations, Champagne flights & artisanal charcuterie',
      summary: 'A 4.8★ BK Magazine 2026 Wine Bar finalist inside Park Silom — towering glass arches, hundreds of classic European and New World bottles poured near retail prices, plus Beccheria\'s handmade pastas and cheeses.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 95 749 9699',
        instagram: '@thewinemerchant_silom',
        instagramUrl: 'https://www.instagram.com/thewinemerchant_silom/',
        website: 'https://thewinemerchant-thailand.com/the-wine-merchant-silom/',
        note: 'Call +66 95 749 9699 to reserve dining/tasting counter seats; open from 11:00 AM daily.'
      },
      alcohol: {
        specialties: {
          wine: '500+ fine Italian, French, Spanish & Napa wines at importer-direct pricing',
          champagne: 'Classic Grande Marque & boutique Champagne by the glass and bottle'
        },
        serves: {
          cognac: 'Organic small-producer Cognac & grappa digestifs',
          gin: 'Boutique European craft gins',
          amaro: 'Italian vermouth & aperitivo pours',
          mocktails: 'Sparkling grape & botanical zero-proof pours'
        }
      }
    },
    {
      id: 'bkk-speakeasy-rooftop',
      country: 'bkk',
      name: 'The Speakeasy Rooftop Bar',
      source: 'google_top',
      ribbon: '4.7★ · 3,640 Reviews · 1920s Rooftop',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Langsuan · 24–25/F Hotel Muse',
      address: '24–25/F Hotel Muse Bangkok, 55/555 Langsuan Rd, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.740245,
      lng: 100.543505,
      style: '1920s Prohibition Rooftop Dome & Cigar Lounge',
      cats: ['toprated', 'rooftop', 'hotel', 'speakeasy'],
      photo: 'bkk-speakeasy-rooftop',
      googleRating: 4.7,
      reviewCount: 3640,
      price: '$$$',
      avgDrink: '฿450',
      hours: 'Daily 4:00 PM–1:00 AM',
      shortHours: 'Daily · 4pm–1am',
      signature: 'Prohibition-era cocktails, illuminated rooftop domes & Langsuan skyline sunsets',
      summary: 'Crowning Hotel Muse on Langsuan Road with 3,640+ glowing reviews (4.7★) — two romantic 1920s Art Deco rooftop floors featuring twinkling string lights, private terrace domes, and classic prohibition tipples.',
      reservation: {
        url: 'https://www.thespeakeasyrooftopbarbangkok.com/',
        platform: 'Direct',
        phone: '+66 2 630 4000',
        instagram: '@thespeakeasyrooftopbar',
        instagramUrl: 'https://www.instagram.com/thespeakeasyrooftopbar/',
        website: 'https://www.thespeakeasyrooftopbarbangkok.com/',
        note: 'Book directly on thespeakeasyrooftopbarbangkok.com; golden-hour tables fill by 6:00 PM.'
      },
      alcohol: {
        specialties: {
          whisky: 'Prohibition rye Old Fashioneds, Bourbon Sours & rare Scotch pours',
          gin: '1920s Bee\'s Knees, French 75 & craft botanical G&Ts',
          champagne: 'Skyline Champagne & sparkling Prohibition coupes'
        },
        serves: {
          rum: 'Spiced rum punches & Daiquiris',
          cognac: 'Sidecars & cigar-terrace Cognac flights',
          wine: 'Old & New World cellar selections',
          mocktails: 'Zero-proof 1920s botanical spritzes'
        }
      }
    },
    {
      id: 'bkk-yao-rooftop',
      country: 'bkk',
      name: 'Yào Rooftop Bar & Lounge',
      source: 'google_top',
      ribbon: '4.7★ · 925 Reviews · Neo-Chinese 32/F',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Surawong · 32/F Marriott The Surawongse',
      address: '32/F Bangkok Marriott Hotel The Surawongse, 262 Surawong Rd, Si Phraya, Bang Rak, Bangkok 10500',
      lat: 13.727689,
      lng: 100.522168,
      style: 'Shanghai-Inspired 32nd-Floor River-View Rooftop',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-yao-rooftop',
      googleRating: 4.7,
      reviewCount: 925,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: 'Chinese-botanical skyline cocktails, late-night dim sum & Chao Phraya + Mahanakhon views',
      summary: 'A 4.7★ neo-Chinese open-air rooftop crowning Marriott The Surawongse — pairing sweeping sunset views of both the Chao Phraya River and Mahanakhon Tower with oolong-infused cocktails and midnight dim sum.',
      reservation: {
        url: 'https://www.yaobangkok.com/',
        platform: 'Direct',
        phone: '+66 2 088 5666',
        instagram: '@yaobangkok',
        instagramUrl: 'https://www.instagram.com/yaobangkok/',
        website: 'https://www.yaobangkok.com/',
        note: 'Reserve directly on yaobangkok.com; request west-facing sofa seating for river sunsets.'
      },
      alcohol: {
        specialties: {
          gin: 'Five-spice, chrysanthemum & Chinese-tea botanical gin cocktails',
          sake: 'Baijiu-accented skyline pours, umeshu & Asian rice spirits',
          champagne: 'Sunset Champagne & sparkling tea-infused coupes'
        },
        serves: {
          whisky: 'Scotch, Japanese whisky & smoked oolong Old Fashioneds',
          vodka: 'Lychee & jasmine skyline martinis',
          wine: 'International wine list',
          mocktails: 'Zero-proof Chinese tea & citrus mocktails'
        }
      }
    },
    {
      id: 'bkk-throwback-rooftop',
      country: 'bkk',
      name: 'Throwback.bkk Rooftop Bar',
      source: 'google_top',
      ribbon: '4.7★ · 90s-Vibe Silom Terrace',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Silom · 9/F Silom Edge (BTS Sala Daeng)',
      address: '9/F Silom Edge, 2 Si Lom Rd, Suriyawong, Bang Rak, Bangkok 10500',
      lat: 13.729455,
      lng: 100.535854,
      style: '90s-Nostalgia Open-Air Silom Skyline Rooftop',
      cats: ['toprated', 'rooftop', 'listening'],
      photo: 'bkk-throwback-rooftop',
      googleRating: 4.7,
      reviewCount: 513,
      price: '$$',
      avgDrink: '฿340',
      hours: 'Sun–Thu 5:00 PM–12:00 AM · Fri 5:00 PM–1:30 AM · Sat 5:00 PM–1:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: '90s B-side live bands, nostalgic playful cocktails & Lumphini Park sunset terrace',
      summary: 'A vibrant, unpretentious 4.7★ rooftop atop Silom Edge right by Lumphini Park — glowing retro neon arches, live 90s Thai & international bands, and crisp, approachable cocktails with city skyline views.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 61 493 6266',
        instagram: '@throwback.bkk',
        instagramUrl: 'https://www.instagram.com/throwback.bkk/',
        website: 'https://www.throwbackbkk.com/',
        note: 'Reserve via LINE or call +66 61 493 6266; terrace seats overlook Lumphini Park & Rama IV.'
      },
      alcohol: {
        specialties: {
          vodka: 'Playful 90s-nostalgia fruit & espresso vodka cocktails',
          gin: 'Refreshing citrus & floral rooftop G&Ts',
          beer: 'Ice-cold Thai & imported draft beers'
        },
        serves: {
          whisky: 'Whisky highballs & approachable sours',
          rum: 'Tropical mojitos & rum coolers',
          wine: 'Easy-drinking house pours',
          mocktails: 'Nostalgic 90s zero-proof sodas'
        }
      }
    },
    {
      id: 'bkk-sugar-ray',
      country: 'bkk',
      name: "Sugar Ray, You've Just Been Poisoned",
      source: 'google_top',
      ribbon: '4.7★ · Poisons & Antidotes Speakeasy',
      area: 'Asok & Phrom Phong',
      landmark: 'Phrom Phong · Sukhumvit Soi 24',
      address: '2 Sukhumvit Soi 24 (inside Octo Seafood Bar), Khlong Tan, Khlong Toei, Bangkok 10110',
      lat: 13.72895,
      lng: 100.56851,
      style: 'Dark-Marble "Poisons & Antidotes" Late-Night Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'bkk-sugar-ray',
      googleRating: 4.7,
      reviewCount: 369,
      price: '$$$',
      avgDrink: '฿440',
      hours: 'Daily 7:00 PM–2:00 AM',
      shortHours: 'Daily · 7pm–2am',
      signature: 'Poisons (spirit-forward) & Antidotes (refreshing), pandan & Bengal spiced tea serves',
      summary: 'A Bangkok speakeasy legend revived in a sleek black-marble room off Sukhumvit Soi 24 — organizing its inventive menu into "Poisons" and "Antidotes" with Thai botanicals and pouring strong until 2:00 AM.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 95 687 1041',
        instagram: '@sugarraybkk',
        instagramUrl: 'https://www.instagram.com/sugarraybkk/',
        website: 'https://sugarraygroup.com/sugarray/',
        note: 'Call +66 95 687 1041 or DM @sugarraybkk; look for the costumed doorman on Soi 24.'
      },
      alcohol: {
        specialties: {
          whisky: 'Heavy-hitting "Poison" bourbon, rye & smoky Scotch builds',
          rum: 'Pandan-infused rum & spiced dark-rum potions',
          gin: 'Bengal-tea & botanical "Antidote" gin refreshers'
        },
        serves: {
          tequila: 'Smoky mezcal & herbal agave potions',
          amaro: 'Bitter herbal digestifs & Negroni riffs',
          cognac: 'Spirit-forward brandy nightcaps',
          mocktails: 'Zero-proof herbal Antidote mocktails'
        }
      }
    },
    {
      id: 'bkk-2463-speakeasy',
      country: 'bkk',
      name: '2463 Speakeasy',
      source: 'google_top',
      ribbon: '4.7★ · 1920s Ekkamai Jazz Speakeasy',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Ekkamai · 8/8 Sukhumvit Soi 63',
      address: '8/8 Sukhumvit Soi 63 (Ekkamai), Phra Khanong Nuea, Watthana, Bangkok 10110',
      lat: 13.728762,
      lng: 100.591274,
      style: 'Buddhist-Era 2463 (1920) Prohibition Jazz Speakeasy',
      cats: ['toprated', 'speakeasy', 'listening'],
      photo: 'bkk-2463-speakeasy',
      googleRating: 4.7,
      reviewCount: 255,
      price: '$$$',
      avgDrink: '฿400',
      hours: 'Daily 7:00 PM–2:00 AM',
      shortHours: 'Daily · 7pm–2am',
      signature: 'Modern Siam (Thai spirit + jasmine + peanut foam), Charlie Chaplin & live jazz Thu–Sat',
      summary: 'Named after the Thai calendar year 2463 (1920 CE) — this glamorous 4.7★ Ekkamai speakeasy pairs a glowing backlit apothecary bar with live pop-jazz bands, Prohibition classics, and clever Rattanakosin-era riffs.',
      reservation: {
        url: 'https://nightify.co/venues/2463-speakeasy/booking',
        platform: 'Nightify',
        phone: '+66 97 263 2463',
        instagram: '@2463speakeasy',
        instagramUrl: 'https://www.instagram.com/2463speakeasy/',
        note: 'Book online via Nightify; live jazz bands play Thursday to Saturday evenings.'
      },
      alcohol: {
        specialties: {
          gin: 'Charlie Chaplin, Bee\'s Knees & Corpse Reviver No. 2 classics',
          tequila: 'Eighteenth Amendment (tequila, tepache, banana & palm sugar)',
          whisky: 'Ward 8, smoky rye & prohibition whisky builds'
        },
        serves: {
          rum: 'Modern Siam Thai-spirit infusions & spiced rum serves',
          amaro: 'Lillet Blanc & bitter 1920s aperitifs',
          mocktails: 'Prohibition-style zero-proof jazz coolers'
        }
      }
    },
    {
      id: 'bkk-tax',
      country: 'bkk',
      name: 'TAX',
      source: 'google_top',
      ribbon: '4.7★ · Vinegar-Forward Mixology',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Soi Nana · 695–697 Maitri Chit Rd',
      address: '2/F, 695–697 Maitri Chit Rd, Pom Prap, Pom Prap Sattru Phai, Bangkok 10100',
      lat: 13.744481,
      lng: 100.51255,
      style: 'Rebellious Vinegar & Fermentation Cocktail Bar',
      cats: ['toprated', 'speakeasy'],
      photo: 'bkk-tax',
      googleRating: 4.7,
      reviewCount: 252,
      price: '$$$',
      avgDrink: '฿430',
      hours: 'Daily 6:00 PM–1:00 AM',
      shortHours: 'Daily · 6pm–1am',
      signature: 'House-fermented artisanal vinegars, Black Sticky Rice shrub & daring botanical pours',
      summary: 'Born with the motto "you can tax our booze, but not our vinegars" — a moody 4.7★ concrete-and-graffiti Chinatown hideaway turning house-made shrubs, teas, and wild Thai ferments into razor-bright cocktails.',
      reservation: {
        url: 'https://nightify.co/venues/tax/booking',
        platform: 'Nightify',
        phone: '+66 61 917 9719',
        instagram: '@tax.bkk',
        instagramUrl: 'https://www.instagram.com/tax.bkk/',
        note: 'Book online via Nightify; walk up the stairs beside the triangular Maitri Chit corner.'
      },
      alcohol: {
        specialties: {
          gin: 'Chrysanthemum & artisanal shrub-vinegar gin highballs',
          rum: 'Black Sticky Rice (pulut hitam) vinegar-balanced rum cocktails',
          tequila: 'Bright fermented-fruit & smoky mezcal builds'
        },
        serves: {
          whisky: 'Spiced shrub sours & rebellious whisky classics',
          vodka: 'Tea-vinegar clarified vodka pours',
          mocktails: 'Complex house-fermented zero-proof shrubs'
        }
      }
    },
    {
      id: 'bkk-orihara-shoten',
      country: 'bkk',
      name: 'Orihara Shoten',
      source: 'google_top',
      ribbon: '4.7★ · 100+ Japanese Sake & Shochu',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Ekkamai · G/F Park Lane, Sukhumvit 63',
      address: 'G/F Park Lane Ekkamai, 18 Sukhumvit Soi 61/63, Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.723358,
      lng: 100.584239,
      style: 'Authentic Tokyo-Born Sake & Shochu Standing Bar',
      cats: ['toprated'],
      photo: 'bkk-orihara-shoten',
      googleRating: 4.7,
      reviewCount: 212,
      price: '$$',
      avgDrink: '฿320',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm–12am',
      signature: '100+ boutique Junmai Daiginjo, unpasteurized nama-sake flights & honkaku shochu',
      summary: 'A 4.7★ piece of Tokyo\'s Monzen-Nakacho transplanted to Ekkamai — warm wood counters, refrigerated sake walls stocked with 100+ rare Japanese brewer bottles by the glass, plus yakitori and oden.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 382 0131',
        instagram: '@oriharashotenbkk',
        instagramUrl: 'https://www.instagram.com/oriharashotenbkk/',
        note: 'Walk-ins welcome or call +66 2 382 0131; knowledgeable staff guide sake tasting flights.'
      },
      alcohol: {
        specialties: {
          sake: '100+ artisanal Junmai Daiginjo, Kimoto, Nama-sake, honkaku shochu & umeshu by the glass',
          whisky: 'Japanese whisky highballs & Kakubin pours',
          beer: 'Crisp Japanese draft beer & craft lagers'
        },
        serves: {
          gin: 'Japanese craft gin (Roku & Ki No Bi) sodas',
          mocktails: 'Yuzu soda & Japanese craft non-alcoholic drinks'
        }
      }
    },
    {
      id: 'bkk-no-bar-wine',
      country: 'bkk',
      name: 'No Bar Wine Bar',
      source: 'google_top',
      ribbon: '4.7★ · Ari Natural Wine Haven',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Ari · 128/10 Soi Phahon Yothin 2',
      address: '128/10 Soi Phahon Yothin 2, Samsen Nai, Phaya Thai, Bangkok 10400',
      lat: 13.776552,
      lng: 100.545236,
      style: 'Neighborhood Minimal-Intervention Natural Wine Bar',
      cats: ['toprated'],
      photo: 'bkk-no-bar-wine',
      googleRating: 4.7,
      reviewCount: 194,
      price: '$$$',
      avgDrink: '฿380',
      hours: 'Wed–Sun 6:00 PM–12:00 AM (Closed Mon–Tue)',
      shortHours: 'Wed–Sun · 6pm–12am',
      signature: 'Weekly-rotating skin-contact orange wines, Georgian & European natty bottles & chef pop-ups',
      summary: 'A Time Out 2026 Best Wine Bar finalist tucked down a leafy Ari lane (4.7★) — warm wood, soft patio lighting, 30+ rotating cloudy/orange natural wines, and beloved Thai small-plate kitchen takeovers.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 99 229 7465',
        instagram: '@nobarwinebar',
        instagramUrl: 'https://www.instagram.com/nobarwinebar/',
        note: 'Reserve via Instagram DM (@nobarwinebar) or call +66 99 229 7465; cozy seating fills fast.'
      },
      alcohol: {
        specialties: {
          wine: 'Weekly-rotating organic, biodynamic, skin-contact orange & Georgian natural wines',
          champagne: 'Playful pét-nat & low-intervention sparkling bottles',
          sake: 'Small selection of craft natural sake & umeshu'
        },
        serves: {
          amaro: 'Natural vermouth & bitter aperitivo pours',
          beer: 'Small-batch sour & farmhouse ales',
          mocktails: 'Artisanal kombucha & zero-proof ferments'
        }
      }
    },
    {
      id: 'bkk-red-sky',
      country: 'bkk',
      name: 'Red Sky',
      source: 'google_top',
      ribbon: '4.6★ · 5,185 Reviews · 55/F Skyline Arch',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Ratchaprasong · 55–56/F Centara Grand',
      address: '55–56/F Centara Grand at CentralWorld, 999/99 Rama I Rd, Pathum Wan, Bangkok 10330',
      lat: 13.74785,
      lng: 100.53872,
      style: 'Iconic 360° Glowing-Arch Sky Bar',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-red-sky',
      googleRating: 4.6,
      reviewCount: 5185,
      price: '$$$$',
      avgDrink: '฿490',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: '360° illuminated arch skyline views, Imperial Mojito, Campari Negronis & Champagne',
      summary: 'Bangkok\'s most unmistakable central skyline landmark (4.6★ across 5,185+ reviews) — crowned by its color-shifting curved arch 55 floors above CentralWorld with panoramic 360-degree views and breezy sunset cocktails.',
      reservation: {
        url: 'https://www.centarahotelsresorts.com/centaragrand/cgcw/red-sky-rooftop-bar',
        platform: 'Direct',
        phone: '+66 2 100 6255',
        instagram: '@redskybangkok',
        instagramUrl: 'https://www.instagram.com/redskybangkok/',
        website: 'https://www.centarahotelsresorts.com/centaragrand/cgcw/red-sky-rooftop-bar',
        note: 'Walk-ins welcome at the 56/F bar; reserve online for 55/F terrace tables. Smart-casual dress code.'
      },
      alcohol: {
        specialties: {
          champagne: 'Sky-high Champagne & Mumm/CRU sparkling pours overlooking Ratchaprasong',
          amaro: 'Campari Negroni bar & sunset Italian aperitivo spritzes',
          gin: 'Botanical skyline martinis & tonic serves'
        },
        serves: {
          whisky: 'Single malt Scotch & rooftop Old Fashioneds',
          rum: 'Imperial Mojitos & aged rum cocktails',
          wine: 'Extensive European & New World wine cellar',
          beer: 'Draft & premium bottled beers',
          mocktails: 'Zero-proof sunset fruit & herb mocktails'
        }
      }
    },
    {
      id: 'bkk-above-eleven',
      country: 'bkk',
      name: 'Above Eleven Rooftop Bar',
      source: 'google_top',
      ribbon: '4.6★ · 6,750 Reviews · Peruvian Nikkei',
      area: 'Asok & Phrom Phong',
      landmark: 'Nana / Asok · 33–34/F Fraser Suites, Soi 11',
      address: '33–34/F Fraser Suites Sukhumvit, 38/8 Sukhumvit Soi 11, Khlong Toei Nuea, Watthana, Bangkok 10110',
      lat: 13.745625,
      lng: 100.556595,
      style: '3-Level Park-Themed Peruvian-Japanese Rooftop Bar',
      cats: ['toprated', 'rooftop'],
      photo: 'bkk-above-eleven',
      googleRating: 4.6,
      reviewCount: 6750,
      price: '$$$',
      avgDrink: '฿430',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm–2am',
      signature: 'Pisco Sours, Chilcanos, Nikkei ceviche & Central Park-inspired steel-tree rooftop',
      summary: 'Southeast Asia\'s first Peruvian-Japanese Nikkei rooftop bar (4.6★ across 6,750+ reviews) — spanning three glowing levels on Sukhumvit 11 with signature Pisco Sours, salsa nights, and electric skyline energy.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 038 5111',
        instagram: '@aboveeleven',
        instagramUrl: 'https://www.instagram.com/aboveeleven/',
        website: 'https://aboveeleven.com/bangkok/',
        note: 'Reserve via aboveeleven.com/bangkok or call +66 2 038 5111; smart-casual dress code.'
      },
      alcohol: {
        specialties: {
          cognac: 'Peruvian Pisco Sours, Maracuyá Pisco & Chilcano grape-brandy specialties',
          sake: 'Nikkei sake cocktails, yuzu & Japanese-Peruvian highballs',
          tequila: 'Spicy agave & citrus rooftop cocktails'
        },
        serves: {
          gin: 'Botanical rooftop G&Ts & sours',
          rum: 'Tropical Latin rum signatures',
          wine: 'South American & international wines',
          champagne: 'Sparkling pours for sunset',
          mocktails: 'Zero-proof passionfruit & chicha morada coolers'
        }
      }
    },
    {
      id: 'bkk-scarlett',
      country: 'bkk',
      name: 'Scarlett Wine Bar & Restaurant',
      source: 'google_top',
      ribbon: '4.6★ · 2,377 Reviews · 37/F Silom Wine',
      area: 'Silom, Sathorn & Riverside',
      landmark: 'Silom · 37/F Pullman Bangkok Hotel G',
      address: '37/F Pullman Bangkok Hotel G, 188 Si Lom Rd, Suriyawong, Bang Rak, Bangkok 10500',
      lat: 13.726014,
      lng: 100.525828,
      style: '37th-Floor French Wine Bar, Charcuterie & Sunset Terrace',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-scarlett',
      googleRating: 4.6,
      reviewCount: 2377,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Mon–Fri 5:00 PM–11:30 PM · Sat–Sun 4:00 PM–11:30 PM',
      shortHours: 'Daily · from 5pm (4pm wknds)',
      signature: '250+ French & global wines, artisanal cheese boards & sunset Chao Phraya balcony',
      summary: 'A longtime Silom skyline institution (4.6★, 2,377 reviews) perched on the 37th floor of Pullman G — loved for its open-air sunset terrace, towering French cheese counter, and approachable 250-label wine cellar.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/scarlettbangkokwinebarandrestaurant/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+66 96 860 7990',
        instagram: '@scarlettbangkok',
        instagramUrl: 'https://www.instagram.com/scarlettbangkok/',
        note: 'Instant SevenRooms booking; request outdoor balcony seats for sunset over the river.'
      },
      alcohol: {
        specialties: {
          wine: '250+ French, Italian & New World cellar wines with generous by-the-glass pours',
          champagne: 'French Champagne & Crémant terrace pours',
          amaro: 'Aperol & French aperitivo sunset spritzes'
        },
        serves: {
          gin: 'Craft French gin & Mediterranean tonics',
          whisky: 'Single malts & classic cocktail list',
          cognac: 'After-dinner Cognac & cheese pairings',
          mocktails: 'Zero-proof botanical rooftop spritzes'
        }
      }
    },
    {
      id: 'bkk-belga',
      country: 'bkk',
      name: 'Belga Rooftop Bar & Brasserie',
      source: 'google_top',
      ribbon: '4.6★ · 1,673 Reviews · 60+ Belgian Beers',
      area: 'Asok & Phrom Phong',
      landmark: 'Asok · 32/F Sofitel Bangkok Sukhumvit',
      address: '32/F Sofitel Bangkok Sukhumvit, 189 Sukhumvit Rd, Khlong Toei Nuea, Watthana, Bangkok 10110',
      lat: 13.739393,
      lng: 100.557765,
      style: '32nd-Floor Belgian Craft Beer Rooftop & Brasserie',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-belga',
      googleRating: 4.6,
      reviewCount: 1673,
      price: '$$$',
      avgDrink: '฿380',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm–1am',
      signature: '60+ Belgian Trappist, abbey & draft beers, beer-wall taps & moules-frites over Sukhumvit',
      summary: 'A spirited 4.6★ Art Deco Belgian rooftop on Level 32 of Sofitel Sukhumvit — featuring copper beer taps, 60+ authentic Trappist and abbey ales, Belgian gin cocktails, and a breezy skyline terrace.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 126 9999',
        instagram: '@belgabangkok',
        instagramUrl: 'https://www.instagram.com/belgabangkok/',
        website: 'https://www.sofitel-bangkok-sukhumvit.com/restaurants-bars/rooftop-bar-bangkok/',
        note: 'Reserve via Sofitel Bangkok Sukhumvit (+66 2 126 9999) or belgarestaurantbangkok.com.'
      },
      alcohol: {
        specialties: {
          beer: '60+ Belgian Trappist, Tripel, Quadrupel, lambic & copper-tap draft beers',
          gin: 'Belgian botanical gins & jenever-inspired cocktails',
          wine: 'European brasserie wines & sparkling pours'
        },
        serves: {
          whisky: 'Scotch & Belgian single malts',
          champagne: 'French Champagne & sparkling aperitifs',
          mocktails: 'Zero-proof Belgian botanical coolers & 0% beers'
        }
      }
    },
    {
      id: 'bkk-bar-yard',
      country: 'bkk',
      name: 'Bar.Yard',
      source: 'google_top',
      ribbon: '4.6★ · 1,473 Reviews · 40/F Tropical Sky',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Langsuan · 40/F Kimpton Maa-Lai Bangkok',
      address: '40/F Kimpton Maa-Lai Bangkok, 78 Soi Ton Son, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.737664,
      lng: 100.54352,
      style: '40th-Floor Tropical Backyard Tiki & Agave Rooftop',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-bar-yard',
      googleRating: 4.6,
      reviewCount: 1473,
      price: '$$$',
      avgDrink: '฿440',
      hours: 'Sun–Wed 5:00 PM–1:00 AM · Thu–Sat 5:00 PM–2:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Tropical rum & agave tiki pours, Lumphini sunset views, smoky BBQ & vinyl DJs',
      summary: 'A three-time Best Rooftop Bar winner (4.6★, 1,473 reviews) crowning Kimpton Maa-Lai on Floor 40 — lush garden greenery, sunset views over Lumphini Park, playful rum and mezcal cocktails, and upbeat DJ energy.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/baryard/reservations/create/search',
        platform: 'SevenRooms',
        phone: '+66 2 056 9999',
        instagram: '@baryardbangkok',
        instagramUrl: 'https://www.instagram.com/baryardbangkok/',
        website: 'https://www.kimptonmaalaibangkok.com/bangkok-restaurants/baryard-rooftop-bar/',
        note: 'Instant SevenRooms booking; arrive 45 mins before sunset for edge terrace seating.'
      },
      alcohol: {
        specialties: {
          rum: 'Tropical craft tiki, clarified Mai Tais & aged Caribbean/Thai rum punches',
          tequila: 'Smoky mezcal Palomas, spicy Margaritas & Pan-Latin agave flights',
          beer: 'Crisp Mexican lagers & Thai craft drafts'
        },
        serves: {
          gin: 'Botanical garden rooftop spritzes',
          vodka: 'Refreshing tropical skyline coolers',
          champagne: 'Sunset sparkling & Champagne pours',
          mocktails: 'Zero-proof tropical backyard mocktails'
        }
      }
    },
    {
      id: 'bkk-find-the-locker-room',
      country: 'bkk',
      name: '#FINDTHELOCKERROOM',
      source: 'google_top',
      ribbon: '4.6★ · OG Thonglor Locker Speakeasy',
      area: 'Thonglor, Ekkamai & Ari',
      landmark: 'Thonglor · 406 Sukhumvit Soi 55',
      address: '406 Thong Lo (Sukhumvit Soi 55), Khlong Tan Nuea, Watthana, Bangkok 10110',
      lat: 13.733386,
      lng: 100.582544,
      style: 'Hidden Steel-Locker Two-Level Cocktail Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'bkk-find-the-locker-room',
      googleRating: 4.6,
      reviewCount: 760,
      price: '$$$',
      avgDrink: '฿460',
      hours: 'Daily 6:00 PM–1:45 AM',
      shortHours: 'Daily · 6pm–1:45am',
      signature: 'Past, Present & Future classics — Mandarin Martini, Bloody Boat & Cha-nado Thai tea',
      summary: 'Co-founded by four Asian bar legends (from Nutmeg & Clove, Bar High Five, East End & Backstage) and freshly revamped in late 2026 — slide the right steel gym locker to enter a sleek two-story cocktail playground.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 98 287 1898',
        instagram: '@findthelockerroom.bkk',
        instagramUrl: 'https://www.instagram.com/findthelockerroom.bkk/',
        note: 'Reserve via Instagram (@findthelockerroom.bkk) or call +66 98 287 1898; remember to slide, not pull, the locker!'
      },
      alcohol: {
        specialties: {
          gin: 'Mandarin Martini (Thai mandarin gin, bianco vermouth) & Past/Present/Future twists',
          whisky: 'P\'Bob (Scotch, charred pandan vermouth & sake) & smoked classics',
          rum: 'Cha-nado (spiced rum, Thai tea, ginger milk punch) & clarified Bloody Boat'
        },
        serves: {
          cognac: 'Spiced brandy classics & velvet-booth nightcaps',
          amaro: 'Modern Negroni & herbal aperitivo flights',
          sake: 'Sake-accented Asian signature builds',
          mocktails: 'Playful zero-proof Thai-twist mocktails'
        }
      }
    },
    {
      id: 'bkk-riedel-wine',
      country: 'bkk',
      name: 'Riedel Restaurant & Wine Cellar',
      source: 'google_top',
      ribbon: '4.6★ · World\'s First Riedel Wine Bar',
      area: 'Langsuan, Ploenchit & Ratchadamri',
      landmark: 'Ratchaprasong · 2/F Gaysorn Village',
      address: '2/F Gaysorn Village, 999 Phloen Chit Rd, Lumphini, Pathum Wan, Bangkok 10330',
      lat: 13.7451,
      lng: 100.540726,
      style: 'Austrian Crystal-Matched Enomatic Wine Bar',
      cats: ['toprated'],
      photo: 'bkk-riedel-wine',
      googleRating: 4.6,
      reviewCount: 458,
      price: '$$$$',
      avgDrink: '฿450',
      hours: 'Daily 11:00 AM–12:00 AM',
      shortHours: 'Daily · 11am–12am',
      signature: '40+ Enomatic wines by the glass paired to varietal-specific Riedel crystal stemware',
      summary: 'The world\'s first wine bar by iconic Austrian crystal maker Riedel (4.6★) inside Gaysorn Village — showcasing 40 rotating fine wines on nitrogen-preserved Wine Emotion dispensers, each poured into its exact varietal glass.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 2 656 1133',
        instagram: '@riedelwinebarbkk',
        instagramUrl: 'https://www.instagram.com/riedelwinebarbkk/',
        website: 'https://www.gaysornvillage.com/en/mingle/riedel-restaurant-wine-cellar/',
        note: 'Call +66 2 656 1133 for window tables overlooking Ratchaprasong; open daily from 11:00 AM.'
      },
      alcohol: {
        specialties: {
          wine: '40 rotating fine wines by the glass via Wine Emotion dispensers + 200+ bottle cellar',
          champagne: 'Vintage Champagne served in precision Riedel flutes & Veritas stems'
        },
        serves: {
          cognac: 'Fine Cognac & single-estate brandies in Riedel snifters',
          whisky: 'Single malt Scotch served in Riedel whisky crystal',
          mocktails: 'Zero-proof sparkling grape & botanical pours'
        }
      }
    },
    {
      id: 'bkk-cooling-tower',
      country: 'bkk',
      name: 'Cooling Tower Rooftop Bar',
      source: 'google_top',
      ribbon: '4.6★ · 34/F Industrial-Chic Skyline',
      area: 'Asok & Phrom Phong',
      landmark: 'Asok / Phrom Phong · 34/F Carlton Hotel',
      address: '34/F Carlton Hotel Bangkok Sukhumvit, 491 Sukhumvit Rd, Khlong Toei Nuea, Watthana, Bangkok 10110',
      lat: 13.736269,
      lng: 100.564463,
      style: '34th-Floor Semi-Open Industrial Skyline Rooftop',
      cats: ['toprated', 'rooftop', 'hotel'],
      photo: 'bkk-cooling-tower',
      googleRating: 4.6,
      reviewCount: 389,
      price: '$$$',
      avgDrink: '฿420',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm–12am',
      signature: 'Sunset Sukhumvit cocktails, draft craft beers & sleek glass-balustrade views',
      summary: 'Perched atop Carlton Hotel Bangkok Sukhumvit (4.6★) — an architectural, semi-open 34th-floor rooftop that transitions seamlessly from a breezy indoor lounge to a glowing glass-edged terrace over mid-Sukhumvit.',
      reservation: {
        url: 'https://www.carltonhotel.co.th/dining/cooling-tower',
        platform: 'Direct',
        phone: '+66 2 090 7888',
        instagram: '@carltonhotelbangkok',
        instagramUrl: 'https://www.instagram.com/carltonhotelbangkok/',
        website: 'https://www.carltonhotel.co.th/dining/cooling-tower',
        note: 'Reserve directly on carltonhotel.co.th; sunset happy hour runs 5:00 PM–7:00 PM.'
      },
      alcohol: {
        specialties: {
          gin: 'Signature botanical skyline G&Ts & citrus rooftop builds',
          beer: 'Cold draft beers & craft lagers with sunset tapas',
          champagne: 'Sparkling wine & Champagne pours on the terrace'
        },
        serves: {
          whisky: 'Single malt Scotch & crisp highballs',
          vodka: 'Skyline martinis & fruit coolers',
          wine: 'International wines by the glass',
          mocktails: 'Refreshing zero-proof sunset coolers'
        }
      }
    },
    {
      id: 'bkk-mayrai',
      country: 'bkk',
      name: 'Mayrai Padthai | Winebar',
      source: 'google_top',
      ribbon: '4.6★ · Chef Ton\'s Natural Wine & Pad Thai',
      area: 'Chinatown, Talat Noi & Old Town',
      landmark: 'Tha Tien · 22 Maha Rat Rd (near Wat Pho)',
      address: '22 Maha Rat Rd, Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok 10200',
      lat: 13.75582,
      lng: 100.489499,
      style: 'Crimson-Lit Old Town Natural Wine Bar & Pad Thai Counter',
      cats: ['toprated', 'heritage'],
      photo: 'bkk-mayrai',
      googleRating: 4.6,
      reviewCount: 140,
      price: '$$',
      avgDrink: '฿320',
      hours: 'Wed–Mon 11:00 AM–10:00 PM (Wine bar til late · Closed Tue)',
      shortHours: 'Wed–Mon · from 11am',
      signature: 'Affordable natural wines by the glass, house Ya Dong & Chef Ton\'s heirloom Pad Thai',
      summary: 'A sultry crimson-lit Tha Tien shophouse by Michelin-starred Chef Ton & his sommelier brother (4.6★) — pairing natural Chenin Blancs, skin-contact whites, and house Ya Dong with Bangkok\'s most elevated Pad Thai.',
      reservation: {
        url: null,
        platform: null,
        phone: '+66 98 924 6694',
        instagram: '@mayraibkk',
        instagramUrl: 'https://www.instagram.com/mayraibkk/',
        note: 'Walk-ins welcome or call +66 98 924 6694; 5 mins from MRT Sanam Chai.'
      },
      alcohol: {
        specialties: {
          wine: 'Approachable natural wines, Loire Chenin Blanc, orange & biodynamic bottles',
          sake: 'House-infused Thai Ya Dong herbal rice spirits & artisanal pours'
        },
        serves: {
          champagne: 'Pét-nat & sparkling natural bottles',
          beer: 'Thai craft beers',
          mocktails: 'Thai tamarind & herbal zero-proof coolers'
        }
      }
    },
    {
      id: 'bkk-lime-by-us',
      country: 'bkk',
      name: 'Lime by Us',
      source: 'google_top',
      ribbon: '4.8★ · Tropical Sister to World #4 Bar Us',
      area: 'Asok & Phrom Phong',
      landmark: 'Phrom Phong · 61/37 Sukhumvit Soi 26',
      address: '61/37 Sukhumvit Soi 26 (next door to Bar Us), Khlong Tan, Khlong Toei, Bangkok 10110',
      lat: 13.72777,
      lng: 100.56973,
      style: 'Modern Tropical & Southeast Asian Fruit Cocktail Bar',
      cats: ['toprated'],
      photo: 'bkk-lime-by-us',
      googleRating: 4.8,
      reviewCount: 45,
      price: '$$$',
      avgDrink: '฿470',
      hours: 'Sun–Thu 6:00 PM–12:00 AM · Fri 6:00 PM–1:00 AM (Closed Sat)',
      shortHours: 'Sun–Fri · from 6pm',
      signature: 'Carbonated Jungle Bird, modern tropical rum serves & Southeast Asian fruit distillates',
      summary: 'The breezy, playful little sister right across the doorway from World #4 Bar Us (4.8★) — reimagining tropical tiki and Southeast Asian fruit cocktails with minimalist precision, carbonation, and zero kitsch.',
      reservation: {
        url: 'https://www.us-bar.com/limebyus',
        platform: 'Direct',
        phone: '+66 98 079 7892',
        instagram: '@limebyus.bkk',
        instagramUrl: 'https://www.instagram.com/limebyus.bkk/',
        website: 'https://www.us-bar.com/limebyus',
        note: 'Walk-ins welcome from 6:00 PM or select "Lime by Us" in the booking dropdown on us-bar.com.'
      },
      alcohol: {
        specialties: {
          rum: 'Carbonated Jungle Bird, Chalong Bay Thai cane rum & clarified tropical rums',
          tequila: 'Bright Thai lime, tropical fruit & crisp blanco tequila builds',
          mocktails: 'Vibrant zero-proof tropical fruit & herb highballs'
        },
        serves: {
          gin: 'Citrus-forward Southeast Asian botanical gin serves',
          whisky: 'Light tropical whisky highballs',
          amaro: 'Campari & bitter tropical aperitivo riffs'
        }
      }
    }
  );

  // Curated Walkable Bangkok Bar Crawl Presets (4 routes)
  Object.assign(DATA.presets, {
    'bkk-chinatown-icons': {
      country: 'bkk',
      title: 'Chinatown & Soi Nana Icons',
      subtitle: '4 stops · Opium Bar, G.O.D, Asia Today & TEP BAR',
      stops: ['bkk-opium', 'bkk-god', 'bkk-asia-today', 'bkk-tep-bar']
    },
    'bkk-thonglor-phromphong': {
      country: 'bkk',
      title: 'World #4 Bar Us to Thonglor Trail',
      subtitle: '4 stops · Bar Us, Lime by Us, Dry Wave & Rabbit Hole',
      stops: ['bkk-bar-us', 'bkk-lime-by-us', 'bkk-dry-wave', 'bkk-rabbit-hole']
    },
    'bkk-riverside-silom': {
      country: 'bkk',
      title: 'Riverside Legends & Silom Crawl',
      subtitle: '4 stops · BKK Social Club, Bamboo Bar, Bar Sathorn & Vesper',
      stops: ['bkk-social-club', 'bkk-bamboo-bar', 'bkk-bar-sathorn', 'bkk-vesper']
    },
    'bkk-langsuan-skyline': {
      country: 'bkk',
      title: 'Langsuan & Ratchadamri Sky Crawl',
      subtitle: '4 stops · The Loft, Aqua Bar, Lennon\'s & Bar.Yard',
      stops: ['bkk-the-loft', 'bkk-aqua-bar', 'bkk-lennons', 'bkk-bar-yard']
    }
  });

  // Neighborhood center coordinates for Bangkok
  Object.assign(DATA.areaCoords, {
    'Silom, Sathorn & Riverside': [13.7242, 100.5235],
    'Chinatown, Talat Noi & Old Town': [13.7415, 100.5105],
    'Langsuan, Ploenchit & Ratchadamri': [13.7418, 100.5432],
    'Asok & Phrom Phong': [13.7335, 100.5655],
    'Thonglor, Ekkamai & Ari': [13.7322, 100.5825]
  });
})();
