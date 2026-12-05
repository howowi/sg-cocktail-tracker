// Curated Hong Kong Bars Directory (2026) — Modular extension for window.SG_BARS_DATA
// 51 active Hong Kong bars: 26 active the50.com bars (10 ranked on World's/Asia's 50 Best Bars 2026
// incl. World #1 Bar Leone, #25 Argo, #36 Montana, #41 Gokan, #54 COA, #69 Penicillin, #81 Mius,
// #96 The Savory Project, Asia #54 The Opposites, Asia #81 Tell Camellia + 16 live 50 Best Discovery)
// + 25 active 4.6★–4.9★ Google Maps Hong Kong gems across 4 districts & all 12 alcohol categories.
// Show Map uses OpenFreeMap (OpenStreetMap vector tiles); navigation & embeds use Google Maps.

(function () {
  const DATA = window.SG_BARS_DATA;
  if (!DATA) return;

  DATA.countries.hk = {
    id: 'hk',
    name: 'Hong Kong',
    dropdownTitle: 'Hong Kong',
    dropdownSub: 'Central, SoHo, Wan Chai & TST',
    shortLabel: 'Hong Kong',
    brandText: 'hk50',
    city: 'Hong Kong',
    regionLabel: 'Hong Kong',
    searchPlaceholder: 'Anywhere in HK',
    crawlSearchPlaceholder: 'Search Hong Kong bars to add...',
    addressPlaceholder: 'Street address in Hong Kong',
    currency: 'HK$',
    defaultAvgDrink: 'HK$160',
    phonePlaceholder: 'Phone (optional, +852 ...)',
    defaultPhoto: 'hk-bar-leone',
    defaultCrawl: ['hk-bar-leone', 'hk-coa', 'hk-penicillin', 'hk-the-old-man'],
    presetIds: [
      'hk-world-top-central',
      'hk-soho-speakeasies',
      'hk-harbour-luxury-tst',
      'hk-wine-vinyl-syp'
    ],
    navProvider: 'google',
    navName: 'Google Maps',
    map: {
      engine: 'openfreemap',
      providerLabel: 'OpenFreeMap (OpenStreetMap)',
      providerDesc: 'Interactive Hong Kong map is powered by OpenFreeMap (OpenStreetMap vector tiles) — 100% free with zero API key, Light & Night styles, and live GPS. Walking directions and place links open natively in Google Maps.',
      center: [22.2835, 114.1565],
      zoom: 13,
      minZoom: 11,
      maxZoom: 18,
      bounds: [[22.23, 114.10], [22.34, 114.23]],
      focusViews: [
        { key: 'all', label: 'All Hong Kong', view: [22.2835, 114.1565, 13] },
        { key: 'central', label: 'Central & SoHo', view: [22.2828, 114.1536, 16] },
        { key: 'syp', label: 'Sheung Wan & SYP', view: [22.2855, 114.1435, 15] },
        { key: 'wanchai', label: 'Admiralty & Wan Chai', view: [22.2778, 114.1725, 15] },
        { key: 'tst', label: 'Tsim Sha Tsui', view: [22.2970, 114.1750, 16] }
      ]
    },
    areas: [
      'Central & SoHo',
      'Sheung Wan, Sai Ying Pun & Kennedy Town',
      'Admiralty, Wan Chai & Causeway Bay',
      'Tsim Sha Tsui & Kowloon'
    ]
  };

  DATA.officialBars.push(
    // ==================== TIER 1 & TIER 2: ALL 26 ACTIVE THE50.COM HONG KONG BARS ====================
    {
      id: 'hk-bar-leone',
      country: 'hk',
      name: 'Bar Leone',
      source: 'the50',
      worldRank: 1,
      asiaRank: 3,
      ribbon: "World's #1 · Best in HK",
      area: 'Central & SoHo',
      landmark: 'Central · 11–15 Bridges Street',
      address: '11–15 Bridges Street, Central, Hong Kong (中環必列者士街11-15號)',
      lat: 22.28325,
      lng: 114.15044,
      style: 'Roman Neighbourhood Aperitivo & Cocktail Popolari Bar',
      cats: ['top50', 'world'],
      photo: 'hk-bar-leone',
      googleRating: 4.4,
      reviewCount: 911,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Sun–Thu 5:00 PM–12:00 AM · Fri–Sat 3:00 PM–12:00 AM',
      shortHours: 'Daily · from 5pm (3pm Fri–Sat)',
      signature: 'Olive Oil Sour, Yuzu Negroni, Filthy Martini & mortadella focaccia',
      summary: 'Lorenzo Antinori\'s Trastevere-inspired Roman neighbourhood bar crowned World\'s #1 Best Bar and Best Bar in Hong Kong — celebrating "cocktail popolari" classics, Italian aperitivi, smoked olives, and warm convivial energy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Hong-Kong/Hong-Kong/Bar-Leone.html',
      reservation: {
        url: null,
        platform: null,
        instagram: '@barleonehk',
        instagramUrl: 'https://www.instagram.com/barleonehk/',
        website: 'https://www.barleonehk.com/',
        note: 'Strictly walk-in only (no reservations). Arrive 15–20 mins before opening (5:00 PM Sun–Thu, 3:00 PM Fri–Sat) to beat the Bridges Street queue.'
      },
      alcohol: {
        specialties: {
          amaro: 'Italian aperitivi, artisanal vermouths, Campari, rare vintage amari & Yuzu Negroni',
          gin: 'Filthy Martini, Italian craft gins & crisp Mediterranean G&Ts',
          whisky: 'Olive Oil Sour with bourbon & silky classic whisky builds'
        },
        serves: {
          champagne: 'Franciacorta, prosecco & Italian sparkling aperitivo pours',
          wine: 'Curated Italian regional reds, whites & skin-contact wines',
          vodka: 'Crisp dirty martinis & classic Italian espresso cocktails',
          mocktails: 'Zero-proof Italian bitter spritzes & botanical aperitivo sodas'
        }
      }
    },
    {
      id: 'hk-argo',
      country: 'hk',
      name: 'Argo',
      source: 'the50',
      worldRank: 25,
      asiaRank: 37,
      ribbon: 'World #25 · Best Hotel Bar',
      area: 'Central & SoHo',
      landmark: 'Central · Four Seasons Hotel HK 1/F',
      address: '1/F, Four Seasons Hotel Hong Kong, 8 Finance Street, Central, Hong Kong (中環金融街8號四季酒店1樓)',
      lat: 22.28663,
      lng: 114.15666,
      style: 'Harbour-View Avant-Garde Luxury Hotel Bar & Spirits Archive',
      cats: ['top50', 'world', 'hotel', 'sustainable'],
      photo: 'hk-argo',
      googleRating: 4.4,
      reviewCount: 313,
      price: '$$$$',
      avgDrink: 'HK$180',
      hours: 'Mon–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM · Sun 5:00 PM–12:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'ARGO Gin collaborations, innovative ingredient-led Field Guide cocktails & Victoria Harbour views',
      summary: 'Four Seasons Hong Kong\'s greenhouse-inspired flagship ranked World #25 & Asia #37 (Best International Hotel Bar 2026), spotlighting endangered-botanical mixology, an encyclopaedic spirits archive, and glittering harbour views.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Argo.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 3196 8882',
        email: 'argo.hkg@fourseasons.com',
        instagram: '@argobarhk',
        instagramUrl: 'https://www.instagram.com/argobarhk/',
        note: 'Walk-ins welcome; call Four Seasons Dining Concierge (+852 3196 8882) or email argo.hkg@fourseasons.com for lounge tables. Smart casual dress code.'
      },
      alcohol: {
        specialties: {
          gin: 'House-distilled ARGO Gin (Never Never Distilling Co.), Perfume Trees Gin & global botanical spirits',
          whisky: 'Rare single malts, Japanese whiskies & experimental cask-finished drams',
          champagne: 'Prestige cuvée Champagne & grower sparkling by the glass'
        },
        serves: {
          rum: 'Single-estate aged rums & sustainable molasses spirits',
          tequila: 'Artisanal agave spirits & clarified mezcal builds',
          wine: 'Sommelier-curated fine wines from Four Seasons cellar',
          cognac: 'Vintage XO Cognac & artisanal Armagnac pours',
          mocktails: 'Botanical distilled zero-proof cocktails using endangered-plant profiles'
        }
      }
    },
    {
      id: 'hk-montana',
      country: 'hk',
      name: 'Montana',
      source: 'the50',
      worldRank: 36,
      asiaRank: 47,
      ribbon: 'World #36 · Asia #47',
      area: 'Central & SoHo',
      landmark: 'Central · 108 Hollywood Road',
      address: 'Shop A, G/F, 108 Hollywood Road, Central, Hong Kong (中環荷李活道108號地舖A)',
      lat: 22.28377,
      lng: 114.15074,
      style: '1970s Miami-Cuban Retro Cocktail & Daiquiri Joint',
      cats: ['top50', 'world'],
      photo: 'hk-montana',
      googleRating: 4.5,
      reviewCount: 231,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Sun 6:00 PM–1:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 1am',
      signature: 'Precision Daiquiri, Piña Colada, Cuban Highball & Cubano sandwiches',
      summary: 'Lorenzo Antinori and Simone Caporale\'s vibrant 1970s Miami-meets-Havana sensation (World #36 · Asia #47) on Hollywood Road, pouring razor-sharp Daiquiris, rum classics, and retro vinyl energy over checkerboard tiles.',
      the50Url: 'https://www.montanabarhk.com/',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2881 3818',
        instagram: '@montanabarhk',
        instagramUrl: 'https://www.instagram.com/montanabarhk/',
        website: 'https://www.montanabarhk.com/',
        note: 'Walk-in only (no advance table bookings). Closed Mondays; call +852 2881 3818 or check @montanabarhk for guest shifts.'
      },
      alcohol: {
        specialties: {
          rum: 'Cuban-style light & aged rums, razor-sharp Daiquiris, Piña Coladas & Caribbean rum highballs',
          amaro: 'Retro Miami aperitivo spritzes & bittersweet tropical vermouth builds'
        },
        serves: {
          tequila: 'Crisp Palomas, Margaritas & highland blanco agave pours',
          gin: 'Classic shaken gin sours & citrus martinis',
          whisky: 'Vintage bourbon highballs & old-school sours',
          beer: 'Crisp Cuban-inspired lagers & cold draft pours',
          mocktails: 'Fresh tropical zero-proof daiquiris & citrus coolers'
        }
      }
    },
    {
      id: 'hk-gokan',
      country: 'hk',
      name: 'Gokan',
      source: 'the50',
      worldRank: 41,
      asiaRank: 22,
      ribbon: 'World #41 · Asia #22',
      area: 'Central & SoHo',
      landmark: 'Central · 30 Ice House Street',
      address: 'G/F, 30 Ice House Street, Central, Hong Kong (中環雪廠街30號地舖)',
      lat: 22.28035,
      lng: 114.15644,
      style: 'Shingo Gokan\'s Five-Senses Japanese Cocktail Bar & Izakaya',
      cats: ['top50', 'world', 'ginza'],
      photo: 'hk-gokan',
      googleRating: 4.2,
      reviewCount: 248,
      price: '$$$',
      avgDrink: 'HK$160',
      hours: 'Mon–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM · Sun 6:00 PM–1:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Five-flavour cocktails (sweet, sour, spicy, bitter, umami), SG Shochu builds & elevated Japanese izakaya bites',
      summary: 'SG Group founder Shingo Gokan\'s Hong Kong debut on Ice House Street (World #41 · Asia #22), awakening the five senses through surgical Japanese mixology, house SG Shochu & Kokuto rum builds, and inventive izakaya dishes.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Gokan.html',
      reservation: {
        url: 'https://reserve.notadining.com/gokan',
        platform: 'Nota Dining',
        phone: '+852 5500 0399',
        instagram: '@gokan.hk',
        instagramUrl: 'https://www.instagram.com/gokan.hk/',
        note: 'Online booking via Nota Dining (90-min seating for 2–5 pax; limited bar seats reserved). Walk-ins also welcome.'
      },
      alcohol: {
        specialties: {
          sake: 'SG Shochu (Kome, Imo, Mugi), artisanal Japanese nihonshu & umami shochu cocktails',
          whisky: 'Japanese single malts, precision highballs & smoky savoury whisky builds',
          gin: 'Japanese craft gins (Ki No Bi, Roku) & aromatic yuzu/sansho cocktails'
        },
        serves: {
          rum: 'Okinawan kokuto brown-sugar rum & aged Japanese rum builds',
          amaro: 'Bitter botanical aperitivi & Japanese herbal liqueurs',
          tequila: 'Spiced agave cocktails with Japanese citrus & chili',
          mocktails: 'Five-flavour zero-proof tea & seasonal fruit elixirs'
        }
      }
    },
    {
      id: 'hk-coa',
      country: 'hk',
      name: 'COA',
      source: 'the50',
      worldRank: 54,
      asiaRank: 24,
      ribbon: 'World #54 · Legend of the List',
      area: 'Central & SoHo',
      landmark: 'Central · 6–10 Shin Hing Street',
      address: 'Shop A, LG/F, Wah Shin House, 6–10 Shin Hing Street, Central, Hong Kong (中環善慶街6-10號華善樓地下A舖)',
      lat: 22.28403,
      lng: 114.15206,
      style: 'Oaxacan-Inspired Mezcaleria & Agave Cocktail Shrine',
      cats: ['top50', 'world', 'toprated'],
      photo: 'hk-coa',
      googleRating: 4.6,
      reviewCount: 749,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Sat 6:00 PM–12:00 AM · Sun 6:00 PM–11:00 PM · Mon Closed',
      shortHours: 'Tue–Sun · from 6pm',
      signature: 'La Paloma de Oaxaca, Coconut Milk Punch, Ancho Highball & 200+ artisanal mezcals and raicillas',
      summary: 'Jay Khan\'s iconic Oaxacan agave temple on Shin Hing Street — three-time Asia #1 and 2026 Rémy Martin Legend of the List (World #54 · Asia #24) — showcasing 200+ small-batch mezcals, tequilas, sotols, and unforgettable Palomas.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Coa.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2813 5787',
        instagram: '@coahongkong',
        instagramUrl: 'https://www.instagram.com/coahongkong/',
        website: 'https://coa.com.hk/',
        note: 'Strictly walk-in only (no reservations). Join the Shin Hing Street queue early (opens 6:00 PM Tue–Sun; closed Mondays).'
      },
      alcohol: {
        specialties: {
          tequila: '200+ artisanal mezcals, wild-agave raicilla, bacanora, sotol, additive-free tequilas & La Paloma de Oaxaca'
        },
        serves: {
          rum: 'Charanda & Mexican sugarcane spirits in clarified punches',
          amaro: 'Bitter herbal agave spritzes & Mexican coffee liqueurs',
          beer: 'Crisp Mexican lagers & michelada-style serves',
          whisky: 'Selected Mexican corn whiskies & smoky drams',
          mocktails: 'House-fermented tepache & zero-proof spiced grapefruit sodas'
        }
      }
    },
    {
      id: 'hk-penicillin',
      country: 'hk',
      name: 'Penicillin',
      source: 'the50',
      worldRank: 69,
      asiaRank: 49,
      ribbon: 'World #69 · Closed-Loop Lab',
      area: 'Central & SoHo',
      landmark: 'Central · 23 Hollywood Road (Amber Lodge)',
      address: 'L/G, Amber Lodge, 23 Hollywood Road, Central, Hong Kong (中環荷李活道23號金珀苑地庫)',
      lat: 22.28208,
      lng: 114.15398,
      style: 'Hong Kong\'s First Sustainable Closed-Loop Cocktail Bar & Fermentation Lab',
      cats: ['top50', 'world', 'sustainable', 'speakeasy'],
      photo: 'hk-penicillin',
      googleRating: 4.5,
      reviewCount: 447,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Tue–Thu & Sun 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · from 6pm',
      signature: 'One Penicillin, One Tree (re-distilled whisky & upcycled ginger), ecoSpirits & house-fermented kombuchas',
      summary: 'Agung Prabowo and Laura Prabowo\'s trailblazing closed-loop cocktail laboratory (World #69 · Asia #49), featuring a fermentation chamber, rotovap lab, and upcycled farm-to-glass drinks that fund Borneo rainforest trees.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Penicillin.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9880 7995',
        whatsapp: '+852 9880 7995',
        instagram: '@penicillin_bar',
        instagramUrl: 'https://www.instagram.com/penicillin_bar/',
        note: 'Walk-ins welcome; book via WhatsApp (+852 9880 7995) or Instagram DM @penicillin_bar. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          whisky: 'One Penicillin, One Tree signature re-distilled peated Scotch & house-fermented whisky builds',
          gin: 'Local Hong Kong botanical gins (Perfume Trees, N.I.P) & upcycled citrus distillates',
          mocktails: 'House-fermented kombuchas, upcycled tepache & zero-proof botanical lab elixirs'
        },
        serves: {
          vodka: 'Closed-loop ecoSpirits vodka & fermented fruit infusions',
          rum: 'Upcycled banana-peel & tropical zero-waste rum cocktails',
          tequila: 'Sustainable agave spirits with fermented chili & citrus',
          wine: 'Low-intervention & organic house wine pours'
        }
      }
    },
    {
      id: 'hk-mius',
      country: 'hk',
      name: 'Mius',
      source: 'the50',
      worldRank: 81,
      asiaRank: 36,
      ribbon: 'World #81 · Best Bar Design',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'NoHo · 29 Gough Street',
      address: 'G/F, 29 Gough Street, Central / Sheung Wan, Hong Kong (中環歌賦街29號地舖)',
      lat: 22.28422,
      lng: 114.15242,
      style: 'Art-Led Design Cocktail Bar & Culinary Mixology Salon',
      cats: ['top50', 'world'],
      photo: 'hk-mius',
      googleRating: 4.5,
      reviewCount: 172,
      price: '$$$',
      avgDrink: 'HK$155',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Seasonal sensory cocktails inspired by art & architecture, clarified aromatics & playful Cantonese riffs',
      summary: 'A breakout Gough Street sensation ranked World #81 & Asia #36 (winner of Best Bar Design & Bartenders\' Bartender 2026), pairing sculptural sunlit-to-moody interiors with expressive, art-inspired cocktails and effortless warmth.',
      the50Url: 'https://www.mius.hk/',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 6469 8966',
        whatsapp: '+852 6469 8966',
        instagram: '@mius.hk',
        instagramUrl: 'https://www.instagram.com/mius.hk/',
        website: 'https://www.mius.hk/',
        note: 'Walk-ins prioritized on Gough Street; message WhatsApp (+852 6469 8966) or @mius.hk for group inquiries.'
      },
      alcohol: {
        specialties: {
          gin: 'Aromatic Hong Kong & craft gins (Perfume Trees, Two Moons) in clarified art-inspired cocktails',
          amaro: 'Layered aperitivo builds, herbal vermouths & bittersweet citrus spritzes',
          sake: 'Expressive Cantonese & Asian rice-spirit infusions and silky sake builds'
        },
        serves: {
          whisky: 'Japanese & Scottish whisky signatures with delicate tea smoke',
          tequila: 'Bright botanical agave cocktails & mezcal sours',
          champagne: 'Crisp sparkling wine & champagne aperitifs',
          mocktails: 'Architectural zero-proof botanical infusions & tea distillates'
        }
      }
    },
    {
      id: 'hk-savory-project',
      country: 'hk',
      name: 'The Savory Project',
      source: 'the50',
      worldRank: 96,
      asiaRank: 60,
      ribbon: 'World #96 · Asia #60',
      area: 'Central & SoHo',
      landmark: 'SoHo · 4 Staunton Street',
      address: '4 Staunton Street, SoHo, Central, Hong Kong (中環蘇豪士丹頓街4號)',
      lat: 22.28156,
      lng: 114.15319,
      style: 'Umami & Savoury-Focused Cocktail Bar (by COA Founders)',
      cats: ['top50', 'world', 'toprated'],
      photo: 'hk-savory-project',
      googleRating: 4.6,
      reviewCount: 232,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Sun 6:00 PM–1:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 1am',
      signature: 'Thai Beef Salad cocktail, Teriyaki Old Fashioned, Cold Cut Martini & inventive savoury zero-proof drinks',
      summary: 'COA founders Jay Khan and Ajit Gurung\'s wildly original SoHo hit (World #96 · Asia #60), reimagining culinary umami, meat-washed spirits, mushrooms, and brine into astonishingly balanced savoury cocktails and non-alcoholic pours.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Hong-Kong/Hong-Kong/The-Savory-Project.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2318 1588',
        instagram: '@thesavoryprojecthk',
        instagramUrl: 'https://www.instagram.com/thesavoryprojecthk/',
        website: 'https://www.thesavoryproject.com/',
        note: 'Walk-in friendly on Staunton Street; call +852 2318 1588 or DM @thesavoryprojecthk for group seating. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          vodka: 'Clarified Thai Beef Salad, Cold Cut Martini & culinary savoury vodka builds',
          whisky: 'Umami-washed bourbon & Teriyaki Old Fashioned signatures',
          mocktails: 'Equal-billing savoury zero-proof cocktails (miso, lacto-fermented tomato & botanical shrubs)'
        },
        serves: {
          gin: 'Briny olive, botanical & spiced savoury gin martinis',
          tequila: 'Earthy mezcal & chili-umami agave builds',
          rum: 'Savory spiced rum & clarified culinary punches',
          sake: 'Junmai sake & dashi-inspired umami cocktails'
        }
      }
    },
    {
      id: 'hk-the-opposites',
      country: 'hk',
      name: 'The Opposites',
      source: 'the50',
      worldRank: null,
      asiaRank: 54,
      ribbon: 'Asia #54 · Dual Mixology',
      area: 'Central & SoHo',
      landmark: 'Central · Hilltop Plaza, 49 Hollywood Rd',
      address: 'LG/F, Hilltop Plaza, 49 Hollywood Road, Central, Hong Kong (中環荷李活道49號鴻豐商業中心地庫)',
      lat: 22.28265,
      lng: 114.15318,
      style: 'Avant-Garde vs Classic Dual-Bartender Cocktail Bar',
      cats: ['top50', 'world'],
      photo: 'hk-the-opposites',
      googleRating: 4.4,
      reviewCount: 114,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Sun–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Paired "Opposite" takes on classics by Antonio Lai (multisensory modernist) & Samuel Kwok (classic precision)',
      summary: 'Co-founded by Hong Kong cocktail veterans Antonio Lai and Samuel Kwok (Asia #54), The Opposites pits two contrasting styles on every page — modernist culinary technique vs purist classic craft — across a lively Hollywood Road room.',
      the50Url: 'https://www.the50.com/discovery/Establishments/Indonesia/Jakarta/The-Opposites.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2711 0038',
        instagram: '@theoppositeshk',
        instagramUrl: 'https://www.instagram.com/theoppositeshk/',
        website: 'https://www.theopposites.hk/',
        note: 'Walk-ins welcome; call +852 2711 0038 or DM @theoppositeshk to reserve booths on Fri–Sat.'
      },
      alcohol: {
        specialties: {
          gin: 'Contrasting classic vs rotary-distilled modern gin martinis & Hong Kong botanical builds',
          whisky: 'Smoked & fat-washed Old Fashioneds alongside crisp purist whisky highballs',
          amaro: 'Dual-style Negronis & herbal aperitivo pairings'
        },
        serves: {
          vodka: 'Clarified & aromatic modernist vodka serves',
          rum: 'Tropical clarified punches & aged Caribbean rums',
          tequila: 'Bright agave sours & smoky mezcal riffs',
          mocktails: 'Paired modernist zero-proof classics'
        }
      }
    },
    {
      id: 'hk-tell-camellia',
      country: 'hk',
      name: 'Tell Camellia',
      source: 'the50',
      worldRank: null,
      asiaRank: 81,
      ribbon: 'Asia #81 · Tea Mixology',
      area: 'Central & SoHo',
      landmark: 'Central · H Code LG/F, 45 Pottinger St',
      address: 'Shop 2, LG/F, H Code, 45 Pottinger Street, Central, Hong Kong (中環砵典乍街45號H Code地庫2號舖)',
      lat: 22.28335,
      lng: 114.15596,
      style: 'World-Origin Tea-Infused Cocktail Bar & Teatail Salon',
      cats: ['top50', 'world', 'toprated', 'speakeasy'],
      photo: 'hk-tell-camellia',
      googleRating: 4.6,
      reviewCount: 319,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Tue–Thu 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · from 6pm',
      signature: 'T-Tonic, Kenya Purple Tea, Masala Chai Teatail & global single-estate tea redistillations',
      summary: 'Gagan Gurung and Sandeep Hathiramani\'s pioneering tea-cocktail sanctuary hidden behind H Code (Asia #81, 4.6★), distilling rare Camellia sinensis leaves from Japan, Kenya, Turkey, and China into silky, aromatic "Teatails".',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Tell-Camellia.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 5511 4049',
        whatsapp: '+852 5511 4049',
        instagram: '@tellcamellia',
        instagramUrl: 'https://www.instagram.com/tellcamellia/',
        note: 'Walk-ins welcome; book via WhatsApp (+852 5511 4049) or IG @tellcamellia. Closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          gin: 'Single-origin tea-distilled gins, T-Tonic (earl grey & botanical) & crisp matcha/oolong builds',
          whisky: 'Hojicha, lapsang souchong & pu-erh tea-infused whisky cocktails',
          mocktails: 'Artisanal zero-proof cold-brew tea elixirs & sparkling botanical teatails'
        },
        serves: {
          vodka: 'Clarified masala chai & jasmine tea vodka signatures',
          rum: 'Spiced Ceylon & Darjeeling tea rum builds',
          sake: 'Japanese sencha & gyokuro infused sake cocktails',
          amaro: 'Bitter botanical tea aperitifs & vermouth blends'
        }
      }
    },
    {
      id: 'hk-kinsman',
      country: 'hk',
      name: 'Kinsman',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Best Menu 2026',
      area: 'Central & SoHo',
      landmark: 'SoHo · 65 Peel Street',
      address: '65 Peel Street, Central, Hong Kong (中環卑利街65號)',
      lat: 22.28230,
      lng: 114.15213,
      style: 'Wong Kar-wai Cantonese Spirits Salon & Heritage Cocktail Bar',
      cats: ['top50', 'toprated', 'heritage'],
      photo: 'hk-kinsman',
      googleRating: 4.7,
      reviewCount: 576,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Mon–Thu & Sun 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM',
      shortHours: 'Daily · from 6pm',
      signature: 'Kowloon Dairy (Yuk Bing Siu Cantonese rice spirit), Silk Stocking milk tea cocktail & Cantonese bar snacks',
      summary: 'Winner of Siete Misterios Best Cocktail Menu 2026 & 50 Best Discovery (4.7★), Gavin Yeung\'s atmospheric Peel Street salon revives historic Cantonese spirits — Yuk Bing Siu, Wing Lee Wai rose wine, and herbal distillates — in cinema-worthy interiors.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Kinsman.html',
      reservation: {
        url: 'https://book.bistrochat.com/kinsman',
        platform: 'Bistrochat',
        phone: '+852 2865 5011',
        instagram: '@kinsman.hk',
        instagramUrl: 'https://www.instagram.com/kinsman.hk/',
        note: 'Online reservation via Bistrochat recommended (especially Fri–Sat); walk-ins welcome at the counter.'
      },
      alcohol: {
        specialties: {
          sake: 'Cantonese heritage spirits (Yuk Bing Siu pork-fat-aged rice wine, Mui Kwai Lo rose liqueur, Shaoxing huangjiu & Chinese baijiu)',
          gin: 'Hong Kong craft gins (Perfume Trees, Two Moons, N.I.P) infused with Cantonese botanicals',
          whisky: 'Hong Kong milk-tea & preserved-plum whisky creations'
        },
        serves: {
          rum: 'Spiced herbal & pandan rum builds',
          amaro: 'Cantonese herbal bitters, Fernet Hunter & bitter aperitivo twists',
          cognac: 'Classic Hong Kong XO Cognac & nostalgic brandy builds',
          mocktails: 'Cantonese-inspired zero-proof herbal teas & citrus sodas'
        }
      }
    },
    {
      id: 'hk-quinary',
      country: 'hk',
      name: 'Quinary',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Multisensory Icon',
      area: 'Central & SoHo',
      landmark: 'Central · 56–58 Hollywood Road',
      address: 'G/F, 56–58 Hollywood Road, Central, Hong Kong (中環荷李活道56-58號地下)',
      lat: 22.28273,
      lng: 114.15285,
      style: 'Pioneering Multisensory Molecular Cocktail Bar',
      cats: ['top50', 'toprated'],
      photo: 'hk-quinary',
      googleRating: 4.6,
      reviewCount: 1038,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Mon–Sat 5:00 PM–1:00 AM · Sun 5:00 PM–12:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Earl Grey Caviar Martini, Lavender Meringue Pie, Charcoal Martini & multisensory aroma cocktails',
      summary: 'Antonio Lai\'s landmark Hollywood Road institution (50 Best Discovery, 4.6★ across 1,000+ reviews), famous across Asia for its Earl Grey Caviar Martini and playful multisensory cocktail laboratory.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Quinary.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2851 3223',
        instagram: '@quinaryhk',
        instagramUrl: 'https://www.instagram.com/quinaryhk/',
        website: 'https://www.quinary.hk/',
        note: 'Walk-ins welcome; call +852 2851 3223 or visit quinary.hk for group bookings.'
      },
      alcohol: {
        specialties: {
          vodka: 'Iconic Earl Grey Caviar Martini with molecular tea caviar & airy bergamot foam',
          gin: 'Aromatic rotary-distilled botanical gins & clarified sours',
          whisky: 'Smoked & slow-cooked whisky signatures'
        },
        serves: {
          rum: 'Clarified tropical & spiced rum builds',
          tequila: 'Botanical agave & smoky mezcal creations',
          champagne: 'Celebratory champagne cocktails & bubbly pours',
          mocktails: 'Multisensory zero-proof foam & aromatic elixirs'
        }
      }
    },
    {
      id: 'hk-the-old-man',
      country: 'hk',
      name: 'The Old Man',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Hemingway Icon',
      area: 'Central & SoHo',
      landmark: 'SoHo · 37–39 Aberdeen Street',
      address: 'LG/F, 37–39 Aberdeen Street, Central, Hong Kong (中環鴨巴甸街37-39號地庫)',
      lat: 22.28278,
      lng: 114.15165,
      style: 'Ernest Hemingway-Inspired Culinary Cocktail Speakeasy',
      cats: ['top50', 'toprated', 'speakeasy'],
      photo: 'hk-the-old-man',
      googleRating: 4.6,
      reviewCount: 933,
      price: '$$$',
      avgDrink: 'HK$140',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm – 2am',
      signature: 'The Sun Also Rises (curry-leaf gin), Islands in the Stream (salted grapefruit) & brass ice-strip counter',
      summary: 'A former Asia #1 legend tucked down an Aberdeen Street alley (50 Best Discovery, 4.6★), honoring Ernest Hemingway around a chilled brass I-shaped bar with rotovap distillates, sous-vide infusions, and brisk late-night hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/The-Old-Man.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2703 1899',
        instagram: '@theoldman_hk',
        instagramUrl: 'https://www.instagram.com/theoldman_hk/',
        note: 'Strictly walk-in only (no reservations). Open daily from 5:00 PM until 2:00 AM.'
      },
      alcohol: {
        specialties: {
          gin: 'The Sun Also Rises (curry-leaf & applejack gin), rotary-distilled botanical martinis',
          rum: 'Hemingway-inspired Papa Doble twists, clarified coconut & tropical rums',
          whisky: 'Fat-washed bourbon & smoked Scotch literary tributes'
        },
        serves: {
          vodka: 'Crisp salted-grapefruit & botanical distilled vodka serves',
          tequila: 'Clarified chili & citrus agave cocktails',
          amaro: 'Bitter Italian vermouth & absinthe-rinsed classics',
          mocktails: 'Zero-proof botanical & clarified fruit highballs'
        }
      }
    },
    {
      id: 'hk-the-pontiac',
      country: 'hk',
      name: 'The Pontiac',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Rock & Roll Dive',
      area: 'Central & SoHo',
      landmark: 'SoHo · 13 Old Bailey Street',
      address: '13 Old Bailey Street, Central, Hong Kong (中環奧卑利街13號)',
      lat: 22.28158,
      lng: 114.15354,
      style: 'High-Energy Craft Cocktail Dive Bar & Rock Jukebox Hangout',
      cats: ['top50', 'toprated'],
      photo: 'hk-the-pontiac',
      googleRating: 4.7,
      reviewCount: 350,
      price: '$$',
      avgDrink: 'HK$120',
      hours: 'Sun–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Hobnail (ginger-spiced whisky), Rainbow Shot, Boiler Makers & electric rock-and-roll dive hospitality',
      summary: 'Beckaly Franks\'s beloved Old Bailey Street craft dive bar (50 Best Discovery, 4.7★), uniting punk jukebox anthems, fierce inclusivity, serious cocktail chops, and Hong Kong\'s warmest no-pretense party energy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/The-Pontiac.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2521 3855',
        instagram: '@thepontiac',
        instagramUrl: 'https://www.instagram.com/thepontiac/',
        note: 'Walk-in only (no reservations). High-energy craft dive bar open daily from 5:00 PM.'
      },
      alcohol: {
        specialties: {
          whisky: 'Signature Hobnail, American bourbons, rye boilermakers & punchy whisky sours',
          beer: 'Cold cans, craft beers & shot-and-beer boilermaker pairings',
          tequila: 'No-nonsense Margaritas, Palomas & agave shots'
        },
        serves: {
          gin: 'Crisp house gin sours & brisk martinis',
          rum: 'High-proof daiquiris & spiced rum builds',
          vodka: 'House Espresso Martinis & crowd-pleasing highballs',
          mocktails: 'Zero-proof ginger coolers & spiced sodas'
        }
      }
    },
    {
      id: 'hk-dead-poets',
      country: 'hk',
      name: 'Dead Poets',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Barber & Bar',
      area: 'Central & SoHo',
      landmark: 'SoHo · 41–49 Aberdeen Street',
      address: 'G/F, 41–49 Aberdeen Street, Central, Hong Kong (中環鴨巴甸街41-49號地舖)',
      lat: 22.28271,
      lng: 114.15154,
      style: 'Daytime Barbershop-by-Day, Rock-Inspired Cocktail Bar by Night',
      cats: ['top50', 'toprated', 'listening'],
      photo: 'hk-dead-poets',
      googleRating: 4.6,
      reviewCount: 160,
      price: '$$$',
      avgDrink: 'HK$135',
      hours: 'Daily 5:00 PM–2:00 AM',
      shortHours: 'Daily · 5pm – 2am',
      signature: '27-Club music-tribute cocktails (Amy Winehouse, Jimi Hendrix, Kurt Cobain), crisp highballs & ice cream sandwiches',
      summary: 'A 2026 50 Best Discovery favourite (4.6★) from the Draft Land & Coa alumni team — an Aberdeen Street barbershop by day that transforms at 5 PM into a buzzing, neon-lit homage to iconic musicians with inventive cocktails and vinyl beats.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Dead-Poets.html',
      reservation: {
        url: null,
        platform: null,
        instagram: '@deadpoets.hk',
        instagramUrl: 'https://www.instagram.com/deadpoets.hk/',
        note: 'Walk-in friendly; message @deadpoets.hk on Instagram for small-group seating.'
      },
      alcohol: {
        specialties: {
          gin: 'Playful 27-Club botanical gin twists, clarified citrus highballs & aromatic fizz builds',
          whisky: 'Smoky rock-inspired bourbon & Japanese whisky riffs',
          tequila: 'Bright agave sours & chili-pineapple mezcal serves'
        },
        serves: {
          rum: 'Tropical clarified rum punches & dark rum builds',
          vodka: 'Coffee-laced martinis & crisp vodka sodas',
          amaro: 'Herbal aperitivo spritzes & bittersweet shots',
          mocktails: 'Playful zero-proof fruit & tea highballs'
        }
      }
    },
    {
      id: 'hk-artifact',
      country: 'hk',
      name: 'Artifact',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Aged-Spirit Vault',
      area: 'Central & SoHo',
      landmark: 'Central · BaseHall 02, Jardine House',
      address: 'Shop 5 & 7, LG/F, Jardine House, 1 Connaught Place, Central, Hong Kong (中環康樂廣場1號怡和大廈地庫5及7號舖)',
      lat: 22.28306,
      lng: 114.15923,
      style: 'Subterranean Sculptural Cistern Bar Focusing on Aged Brown Spirits',
      cats: ['top50', 'toprated', 'speakeasy'],
      photo: 'hk-artifact',
      googleRating: 4.6,
      reviewCount: 128,
      price: '$$$$',
      avgDrink: 'HK$165',
      hours: 'Tue–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–1:00 AM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · from 5pm',
      signature: 'Oak-aged brown spirit flights, refined Cognac & whisky cocktails in a futuristic white-stone vault',
      summary: 'Hidden inside BaseHall 02 beneath Jardine House (50 Best Discovery, 4.6★), Artifact Bar by Beckaly Franks & Ezra Star evokes a serene subterranean cistern dedicated to aged brown spirits — Cognac, whisky, aged rum, and rare brandy.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Artifact.html',
      reservation: {
        url: 'https://reserve.notadining.com/artifactbar',
        platform: 'Nota Dining',
        phone: '+852 6468 8762',
        instagram: '@artifactbarhk',
        instagramUrl: 'https://www.instagram.com/artifactbarhk/',
        website: 'https://www.artifactbar.com/',
        note: 'Online booking via Nota Dining (2-hour booth seating; 1 drink min per guest). Closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          cognac: 'Rare vintage Cognac, Armagnac, Calvados & aged eau-de-vie spirit-forward cocktails',
          whisky: 'Aged single malts, rye, bourbon & oak-driven tasting flights',
          rum: 'Cask-aged dark rums & contemplative stirred rum classics'
        },
        serves: {
          gin: 'Barrel-aged gin martinis & botanical builds',
          champagne: 'Fine Champagne & caviar pairings',
          amaro: 'Vintage amari, sherry & fortified wine digests',
          mocktails: 'Complex smoked-wood & spiced zero-proof serves'
        }
      }
    },
    {
      id: 'hk-socio',
      country: 'hk',
      name: 'Socio',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Sustainable SoHo',
      area: 'Central & SoHo',
      landmark: 'SoHo · 17 Staunton Street',
      address: '17 Staunton Street, SoHo, Central, Hong Kong (中環蘇豪士丹頓街17號)',
      lat: 22.28199,
      lng: 114.15291,
      style: 'Eco-Conscious Asia-Pacific Botanical Cocktail Bar',
      cats: ['top50', 'sustainable'],
      photo: 'hk-socio',
      googleRating: 4.4,
      reviewCount: 181,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Sun–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Zero-waste Asia-Pacific regional cocktails, sustainable garnishes & lively Staunton Street hospitality',
      summary: 'Amir Javaid\'s warm, sustainability-driven Staunton Street cocktail hub (50 Best Discovery), spotlighting small-batch spirits and hyper-seasonal ingredients sourced across the Asia-Pacific region with eco-friendly lab techniques.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Socio.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9799 3652',
        whatsapp: '+852 9799 3652',
        instagram: '@socio.hk',
        instagramUrl: 'https://www.instagram.com/socio.hk/',
        note: 'Walk-ins welcome; message WhatsApp (+852 9799 3652) or @socio.hk to book tables.'
      },
      alcohol: {
        specialties: {
          gin: 'Asia-Pacific craft gins (Perfume Trees, Ki No Bi, Tanglin) & zero-waste citrus highballs',
          rum: 'Regional sugarcane rums & clarified tropical sustainability builds',
          mocktails: 'Upcycled fruit-peel cordials & sparkling botanical zero-proof serves'
        },
        serves: {
          whisky: 'Asian single malts & smoky sustainable whisky sours',
          tequila: 'Bright agave builds with pickled Asian fruits',
          vodka: 'Clean botanical vodka & coffee liqueur riffs',
          wine: 'Eco-minded organic wines by the glass'
        }
      }
    },
    {
      id: 'hk-the-diplomat',
      country: 'hk',
      name: 'The Diplomat',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Gastropub & Den',
      area: 'Central & SoHo',
      landmark: 'Central · H Code LG/F, 45 Pottinger St',
      address: 'Shop 1, LG/F, H Code, 45 Pottinger Street, Central, Hong Kong (中環砵典乍街45號H Code地庫1號舖)',
      lat: 22.28317,
      lng: 114.15578,
      style: 'New York-Style Cocktail Tavern & Hidden Back-Room Speakeasy',
      cats: ['top50', 'speakeasy'],
      photo: 'hk-the-diplomat',
      googleRating: 4.5,
      reviewCount: 208,
      price: '$$$',
      avgDrink: 'HK$155',
      hours: 'Mon–Sat 6:00 PM–1:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 1am',
      signature: 'Irish Coffee, Diplomatico Martini, Cubano & quarter-pounder truffle burger in the secret Social Club',
      summary: 'John Nugent\'s swaggering H Code cocktail tavern (50 Best Discovery), pairing razor-sharp classic cocktails and one of Hong Kong\'s finest Irish Coffees with iconic burgers and a velvet-draped hidden Social Club back room.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/The-Diplomat.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 3619 0302',
        instagram: '@thediplomathk',
        instagramUrl: 'https://www.instagram.com/thediplomathk/',
        website: 'https://www.thediplomat.hk/',
        note: 'Main tavern room is walk-in only; call +852 3619 0302 or visit thediplomat.hk for Social Club back-room inquiries. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Signature hot/iced Irish Coffee, Old Fashioneds & rare American bourbon/rye pours',
          gin: 'Ice-cold Gibson & classic Diplomatico Martinis',
          wine: 'Old-world French & Californian cellar selections'
        },
        serves: {
          champagne: 'Classic Champagne cocktails & crisp brut pours',
          rum: 'Aged Venezuelan & Caribbean sipping rums',
          amaro: 'Negronis, Manhattans & vintage vermouths',
          beer: 'Cold draft lagers & stout pairings',
          mocktails: 'Zero-proof classics & spiced ginger builds'
        }
      }
    },
    {
      id: 'hk-honky-tonks',
      country: 'hk',
      name: 'Honky Tonks Tavern',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · 4.7★ Dive & Pizza',
      area: 'Central & SoHo',
      landmark: 'SoHo · Man Hing Lane (off Peel St)',
      address: 'Man Hing Lane, Central, Hong Kong (中環文興里)',
      lat: 22.28331,
      lng: 114.15281,
      style: 'Southern-Inspired Alleyway Cocktail Tavern, Fried Chicken & Pizza',
      cats: ['top50', 'toprated'],
      photo: 'hk-honky-tonks',
      googleRating: 4.7,
      reviewCount: 420,
      price: '$$',
      avgDrink: 'HK$120',
      hours: 'Mon–Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM · Sun 5:00 PM–12:00 AM',
      shortHours: 'Daily · from 5pm',
      signature: 'Frozen Aperol Spritz, Slushie Margaritas, pickleback shots, Nashville hot chicken & Tavern pies',
      summary: 'A roaring Man Hing Lane alleyway favourite (50 Best Discovery, 4.7★) from the Shady Acres team, pouring serious frozen cocktails, cold draft beer, natural wines, and Nashville hot chicken beneath neon signs.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Honky-Tonks-Tavern.html',
      reservation: {
        url: null,
        platform: null,
        instagram: '@honkytonkstavern',
        instagramUrl: 'https://www.instagram.com/honkytonkstavern/',
        website: 'https://www.honkytonkstavern.com/',
        note: 'Walk-in friendly alleyway tavern; check honkytonkstavern.com or IG @honkytonkstavern for live country nights.'
      },
      alcohol: {
        specialties: {
          amaro: 'Frozen Aperol Spritz, Campari slushies & playful Italian-Southern spritzes',
          tequila: 'Frozen Margaritas, Palomas & bright agave pitchers',
          beer: 'Ice-cold craft beers, crisp lagers & pickleback pairings'
        },
        serves: {
          whisky: 'Bourbon highballs, picklebacks & Southern whiskey sours',
          wine: 'Fun chilled natural wines & pét-nat bottles',
          gin: 'Crisp G&Ts & refreshing citrus coolers',
          mocktails: 'House lemonades, iced teas & zero-proof slushies'
        }
      }
    },
    {
      id: 'hk-the-aubrey',
      country: 'hk',
      name: 'The Aubrey',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · 25/F Izakaya Bar',
      area: 'Central & SoHo',
      landmark: 'Central · Mandarin Oriental HK 25/F',
      address: '25/F, Mandarin Oriental, Hong Kong, 5 Connaught Road Central, Central, Hong Kong (中環干諾道中5號香港文華東方酒店25樓)',
      lat: 22.28189,
      lng: 114.15940,
      style: 'Eccentric Sky-High Japanese Izakaya, Omakase Cocktail Bar & Champagne Room',
      cats: ['top50', 'hotel', 'rooftop', 'ginza'],
      photo: 'hk-the-aubrey',
      googleRating: 4.4,
      reviewCount: 338,
      price: '$$$$',
      avgDrink: 'HK$180',
      hours: 'Daily 12:00 PM–1:00 AM (Fri–Sat until 2:00 AM)',
      shortHours: 'Daily · 12pm – 1am+',
      signature: 'Omakase Cocktail Bar (shochu & sake craftsmanship), Champagne Room & Victoria Harbour skyline views',
      summary: 'A decadent 25th-floor eccentric Japanese izakaya crowning Mandarin Oriental Hong Kong (50 Best Discovery), boasting three distinct bars — Main Bar, intimate Omakase Cocktail Room, and Champagne Bar — overlooking Victoria Harbour.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/The-Aubrey.html',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/theaubreymohkg/reservations',
        platform: 'SevenRooms',
        phone: '+852 2825 4001',
        instagram: '@theaubreyhk',
        instagramUrl: 'https://www.instagram.com/theaubreyhk/',
        note: 'Online booking via SevenRooms (Main Bar, Omakase Cocktail Bar & Dining). Smart elegant dress code.'
      },
      alcohol: {
        specialties: {
          sake: 'Dedicated Omakase Cocktail Room spotlighting rare honkaku shochu, awamori & premium junmai daiginjo sake',
          champagne: 'Curated Champagne Room pouring grower & prestige cuvée bubbles overlooking the harbour',
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Hibiki, Chichibu) & silky highballs'
        },
        serves: {
          gin: 'Japanese craft gins (Ki No Bi, Roku) & yuzu/sansho martinis',
          wine: 'Sommelier-selected Burgundy, Champagne & Japanese wines',
          vodka: 'Crisp caviar-ready vodka martinis',
          mocktails: 'Bespoke Japanese seasonal fruit & tea zero-proof omakase pours'
        }
      }
    },
    {
      id: 'hk-caprice-bar',
      country: 'hk',
      name: 'Caprice Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · French Haute Bar',
      area: 'Central & SoHo',
      landmark: 'Central · Four Seasons Hotel HK 6/F',
      address: '6/F, Four Seasons Hotel Hong Kong, 8 Finance Street, Central, Hong Kong (中環金融街8號四季酒店6樓)',
      lat: 22.28681,
      lng: 114.15684,
      style: '3-Michelin-Starred French Wine, Cheese & Terroir Cocktail Lounge',
      cats: ['top50', 'hotel'],
      photo: 'hk-caprice-bar',
      googleRating: 4.5,
      reviewCount: 30,
      price: '$$$$',
      avgDrink: 'HK$190',
      hours: 'Daily 5:00 PM–12:00 AM',
      shortHours: 'Daily · 5pm – 12am',
      signature: 'French terroir cocktails, artisanal aged cheeses from the Caprice cellar & rare Burgundy/Champagne by the glass',
      summary: 'Adjacent to three-Michelin-starred Caprice at Four Seasons Hong Kong (50 Best Discovery), this intimate chandelier-lit lounge pairs French gastronomic cocktails with iconic artisanal cheeses and Coravin pours of grand cru wines.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Caprice-Bar.html',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 3196 8882',
        email: 'capricebar.hkg@fourseasons.com',
        instagram: '@capricebarhk',
        instagramUrl: 'https://www.instagram.com/capricebarhk/',
        note: 'Walk-in seating with limited tables; call +852 3196 8882 or email capricebar.hkg@fourseasons.com for inquiries. Smart elegant dress code.'
      },
      alcohol: {
        specialties: {
          wine: 'Grand cru Burgundy, Bordeaux & rare French terroir wines poured by Coravin alongside artisanal cheese',
          champagne: 'Prestige & grower Champagne list curated by Caprice head sommeliers',
          cognac: 'Hors d\'âge Cognac, Bas-Armagnac, Calvados & French eau-de-vie digestifs'
        },
        serves: {
          gin: 'French botanical gins & refined herb-garden martinis',
          whisky: 'Aged single malts & cellar-curated drams',
          amaro: 'French aperitifs (Chartreuse, Suze, Lillet, Pineau des Charentes)',
          mocktails: 'Haute-cuisine botanical & vineyard-grape zero-proof pairings'
        }
      }
    },
    {
      id: 'hk-lobster-bar',
      country: 'hk',
      name: 'Lobster Bar and Grill',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Grand Hotel Icon',
      area: 'Admiralty, Wan Chai & Causeway Bay',
      landmark: 'Admiralty · Island Shangri-La Level 6',
      address: 'Level 6, Island Shangri-La, Pacific Place, Supreme Court Road, Admiralty, Hong Kong (金鐘法院道太古廣場港島香格里拉6樓)',
      lat: 22.27720,
      lng: 114.16447,
      style: 'Classic Grand Hotel Cocktail Lounge, Live Jazz & Seafood Grill',
      cats: ['top50', 'hotel', 'heritage'],
      photo: 'hk-lobster-bar',
      googleRating: 4.4,
      reviewCount: 300,
      price: '$$$$',
      avgDrink: 'HK$180',
      hours: 'Mon–Thu 12:00 PM–12:00 AM · Fri–Sat 12:00 PM–1:00 AM · Sun 11:45 AM–12:00 AM',
      shortHours: 'Daily · 12pm – 12am+',
      signature: 'Hong Kong-storyline craft cocktails, Classic Martini trolley, lobster bisque & live jazz six nights a week',
      summary: 'One of Asia\'s most storied hotel cocktail lounges inside Island Shangri-La (50 Best Discovery), famed for clubby mahogany elegance, nightly live jazz bands, impeccable hospitality, and timeless classics.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Lobster-Bar.html',
      reservation: {
        url: 'https://resy.com/cities/hong-kong/venues/lobster-bar-and-grill',
        platform: 'Resy',
        phone: '+852 2820 8560',
        email: 'lbandgrill.isl@shangri-la.com',
        instagram: '@lobsterbarhk',
        instagramUrl: 'https://www.instagram.com/lobsterbarhk/',
        note: 'Online booking via Resy (24h advance recommended) or call +852 2820 8560. Smart casual dress code (covered shoes & collared shirts for gentlemen).'
      },
      alcohol: {
        specialties: {
          gin: 'Iconic bespoke tableside Martinis, botanical Hong Kong gins & classic gin fizzes',
          whisky: 'Deep library of Scotch single malts, Japanese whiskies & classic Rob Roys',
          champagne: 'Classic Champagne vintages paired with seafood & live jazz'
        },
        serves: {
          wine: 'Extensive classic old- and new-world hotel cellar wines',
          rum: 'Aged Caribbean rums & refined hotel-bar Daiquiris',
          cognac: 'Fine XO Cognac & vintage Armagnac pours',
          amaro: 'Timeless Negronis, Boulevardiers & classic digestifs',
          mocktails: 'Refined zero-proof hotel classics & botanical spritzes'
        }
      }
    },
    {
      id: 'hk-mizunara',
      country: 'hk',
      name: 'Mizunara: The Library',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Ginza Sanctuary',
      area: 'Admiralty, Wan Chai & Causeway Bay',
      landmark: 'Wan Chai · 361–363 Lockhart Road 4/F',
      address: '4/F, Kiu Yin Commercial Building, 361–363 Lockhart Road, Wan Chai, Hong Kong (灣仔駱克道361-363號僑蔭商業大廈4樓)',
      lat: 22.27858,
      lng: 114.17647,
      style: 'Authentic Ginza-Style Japanese Whisky Library & Zen Garden Bar',
      cats: ['top50', 'toprated', 'ginza', 'speakeasy'],
      photo: 'hk-mizunara',
      googleRating: 4.6,
      reviewCount: 347,
      price: '$$$$',
      avgDrink: 'HK$165',
      hours: 'Mon–Thu 6:00 PM–12:00 AM · Fri–Sat 6:00 PM–1:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · from 6pm',
      signature: 'Hand-carved crystal ice Japanese whisky pours (700+ bottles), seasonal fresh-fruit Ginza cocktails & Zen terrace',
      summary: 'Master bartender Masahiko Endo\'s hushed Wan Chai sanctuary (50 Best Discovery, 4.6★) housing 700+ rare Japanese and Scottish whiskies, an authentic karesansui Zen rock garden terrace, and razor-sharp Ginza hospitality.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Mizunara-The-Library.html',
      reservation: {
        url: 'https://www.tablecheck.com/en/mizunara-the-library/reserve/message',
        platform: 'TableCheck',
        phone: '+852 3571 9797',
        instagram: '@mizunarathelibrary',
        instagramUrl: 'https://www.instagram.com/mizunarathelibrary/',
        note: 'Online booking via TableCheck strongly recommended (intimate counter & Zen garden seats). Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: '700+ whiskies spanning Chichibu, Ichiro\'s Malt, Karuizawa, Yamazaki, Hakushu, Yoichi & rare independent Scotch bottlings',
          gin: 'Japanese craft gins (Ki No Bi, Sakurao, Komasa) & bespoke Ginza Martinis',
          sake: 'Rare artisanal honkaku shochu, awamori & aged umeshu pours'
        },
        serves: {
          cognac: 'Vintage Cognac, Calvados & fruit eau-de-vie',
          rum: 'Fine aged rums & Ginza-style Daiquiris',
          amaro: 'Classic stirred Negronis, Manhattans & Japanese herbal liqueurs',
          mocktails: 'Fresh seasonal Japanese fruit mocktails crafted to order'
        }
      }
    },
    {
      id: 'hk-qura-bar',
      country: 'hk',
      name: 'Qura Bar',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · 4.8★ Rare Spirits',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · Regent Hong Kong Lobby Floor',
      address: 'Lobby Floor, Regent Hong Kong, 18 Salisbury Road, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀梳士巴利道18號香港麗晶酒店大堂層)',
      lat: 22.29389,
      lng: 114.17384,
      style: 'Art Deco Harbourfront Rare-Spirits Drawing Room & Cigar Lounge',
      cats: ['top50', 'toprated', 'hotel'],
      photo: 'hk-qura-bar',
      googleRating: 4.8,
      reviewCount: 76,
      price: '$$$$',
      avgDrink: 'HK$185',
      hours: 'Daily 5:30 PM–1:00 AM',
      shortHours: 'Daily · 5:30pm – 1am',
      signature: 'Vintage 1960s–80s rare spirits flights, Art Deco signature cocktails & panoramic Victoria Harbour views',
      summary: 'Regent Hong Kong\'s glamorous harbourfront jewel (50 Best Discovery, 4.8★), filled with curated Art Deco antiques, a museum-grade vault of vintage rare spirits, French-accented bites, and sweeping Island skyline views.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Qura-Bar.html',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/rhkqura',
        platform: 'SevenRooms',
        phone: '+852 2313 2313',
        instagram: '@qurahongkong',
        instagramUrl: 'https://www.instagram.com/qurahongkong/',
        note: 'Online booking via SevenRooms recommended for harbour-view seating. Smart elegant dress code.'
      },
      alcohol: {
        specialties: {
          cognac: 'Museum-grade pre-1980s vintage Cognac, Armagnac & Chartreuse collector pours',
          whisky: 'Rare antique single malts, closed-distillery Japanese whiskies & luxury highballs',
          champagne: 'Rare vintage Champagne & prestige cuvées overlooking Victoria Harbour'
        },
        serves: {
          gin: 'Bespoke botanical martinis & vintage-spirit twists',
          rum: 'Collector vintage Caribbean & demerara rums',
          wine: 'Grand cru French & Italian pours from Regent cellar',
          amaro: 'Rare vintage Campari, Chartreuse & Italian aperitivi',
          mocktails: 'Refined zero-proof botanical infusions & sparkling teas'
        }
      }
    },
    {
      id: 'hk-bar-butler',
      country: 'hk',
      name: 'Bar Butler',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · TST Ginza Bar',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · Mody House 5/F & 6/F',
      address: '5/F & 6/F, Mody House, 30 Mody Road, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀麼地道30號麼地大廈5樓及6樓)',
      lat: 22.29757,
      lng: 114.17696,
      style: 'Authentic Japanese Ginza Cocktail Bar (5/F) & Whisky Bar (6/F)',
      cats: ['top50', 'ginza', 'speakeasy'],
      photo: 'hk-bar-butler',
      googleRating: 4.3,
      reviewCount: 431,
      price: '$$$',
      avgDrink: 'HK$160',
      hours: 'Mon–Thu 6:30 PM–2:00 AM · Fri–Sat 6:30 PM–3:00 AM · Sun 6:30 PM–1:00 AM',
      shortHours: 'Daily · from 6:30pm',
      signature: 'Seasonal fresh Japanese fruit cocktails, Ginza-style White Lady, hand-carved ice & 6/F single malt sanctuary',
      summary: 'Tsim Sha Tsui\'s enduring Japanese Ginza benchmark (50 Best Discovery) founded by Masayuki Uchida — split between a razor-sharp seasonal cocktail salon on 5/F and a hushed leather-lined whisky sanctuary upstairs on 6/F.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Butler.html',
      reservation: {
        url: 'https://butler-gr.com/reservation/',
        platform: 'Official Booking',
        phone: '+852 2724 3828',
        instagram: '@barbutlerhk',
        instagramUrl: 'https://www.instagram.com/barbutlerhk/',
        website: 'https://butler-gr.com/',
        note: 'Online booking via butler-gr.com/reservation/ (5/F Cocktail Bar: +852 2724 3828; 6/F Whisky Bar: +852 2723 4318).'
      },
      alcohol: {
        specialties: {
          whisky: 'Dedicated 6/F whisky sanctuary with rare Japanese single malts & independent Scotch drams',
          gin: 'Razor-sharp Ginza Martinis, White Ladies & seasonal fresh Japanese fruit gin builds'
        },
        serves: {
          sake: 'Premium Japanese shochu, umeshu & yuzu fruit liqueurs',
          cognac: 'Classic Sidecars & vintage Cognac pours',
          rum: 'Crisp Ginza-style Daiquiris & aged rums',
          amaro: 'Impeccable stirred Negronis & Manhattans',
          mocktails: 'Fresh seasonal Japanese fruit zero-proof cocktails'
        }
      }
    },
    {
      id: 'hk-darkside',
      country: 'hk',
      name: 'DarkSide',
      source: 'the50',
      worldRank: null,
      asiaRank: null,
      ribbon: '50 Best · Rosewood Jazz Bar',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · Rosewood Hong Kong 2/F',
      address: '2/F, Rosewood Hong Kong, Victoria Dockside, 18 Salisbury Road, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀梳士巴利道18號香港瑰麗酒店2樓)',
      lat: 22.29470,
      lng: 114.17581,
      style: 'Sultry Live-Jazz Luxury Hotel Bar, Vintage Spirits & Harbour Terrace',
      cats: ['top50', 'hotel'],
      photo: 'hk-darkside',
      googleRating: 4.3,
      reviewCount: 378,
      price: '$$$$',
      avgDrink: 'HK$185',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Yin-Yang & Mahjong-inspired cocktails, rare dark spirits, vintage Cognacs & nightly live jazz',
      summary: 'Rosewood Hong Kong\'s sultry tribute to Kowloon\'s "Dark Side" (50 Best Discovery, former Asia #9), blending soaring live jazz vocals, rare vintage Cognacs and tawny Ports, dark-spirit mixology, and an open harbourfront terrace.',
      the50Url: 'https://www.the50.com/discovery/Establishments/China/Hong-Kong/Darkside.html',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/darksidehk',
        platform: 'SevenRooms',
        phone: '+852 3891 8732',
        instagram: '@darksidehk',
        instagramUrl: 'https://www.instagram.com/darksidehk/',
        note: 'Online booking via SevenRooms recommended for nightly live jazz tables. Smart elegant dress code.'
      },
      alcohol: {
        specialties: {
          cognac: 'Rare vintage Cognac (back to early 1900s), aged Armagnac & dark-spirit classics',
          whisky: 'Extensive Scotch, Japanese & single-cask rare whisky collection',
          rum: 'Aged dark rums, cigar-friendly rum flights & stirred rum signatures'
        },
        serves: {
          champagne: 'Prestige Champagne vintages by the glass & bottle',
          gin: 'Elevated classic Martinis & aromatic botanical cocktails',
          amaro: 'Vintage tawny Ports, sherry, amari & velvety Negronis',
          wine: 'Sommelier-curated fine wines from Rosewood cellar',
          mocktails: 'Complex barrel-spiced & dark-tea zero-proof cocktails'
        }
      }
    },

    // ==================== TIER 3: 25 VERIFIED OPEN 4.6★–4.9★ GOOGLE MAPS HONG KONG GEMS ====================
    {
      id: 'hk-avoca',
      country: 'hk',
      name: 'AVOCA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · 38/F Sky Bar',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · Mondrian Hong Kong 38/F',
      address: '38/F, Mondrian Hong Kong, 8A Hart Avenue, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀赫德道8A號香港蒙德里安酒店38樓)',
      lat: 22.29765,
      lng: 114.17488,
      style: '38th-Floor Panoramic Harbour-View Cocktail Bar & DJ Lounge',
      cats: ['toprated', 'hotel', 'rooftop'],
      photo: 'hk-avoca',
      googleRating: 4.9,
      reviewCount: 1916,
      price: '$$$',
      avgDrink: 'HK$160',
      hours: 'Daily 12:00 PM–1:00 AM (Fri–Sat until 2:00 AM)',
      shortHours: 'Daily · 12pm – 1am+',
      signature: 'Claypot Negroni, Laksa Margarita, Hong Kong comfort-food cocktails & 38/F skyline panoramas',
      summary: 'Tsim Sha Tsui\'s highest-rated sky-high cocktail hotspot (4.9★ across 1,900+ reviews) atop Mondrian Hong Kong 38/F, pairing jaw-dropping Victoria Harbour panoramas with playful Hong Kong culinary cocktails and live DJs.',
      reservation: {
        url: 'https://www.sevenrooms.com/reservations/avoca/website',
        platform: 'SevenRooms',
        phone: '+852 3550 0338',
        instagram: '@avocahk',
        instagramUrl: 'https://www.instagram.com/avocahk/',
        note: 'Online booking via SevenRooms recommended for sunset & harbour-window seats.'
      },
      alcohol: {
        specialties: {
          amaro: 'Signature Claypot Negroni & skyline aperitivo spritzes',
          tequila: 'Playful Laksa Margarita & spicy agave creations',
          champagne: 'Harbour-view Champagne & celebratory sparkling pours'
        },
        serves: {
          gin: 'Hong Kong craft gins & crisp botanical G&Ts',
          whisky: 'Japanese & Scotch whisky highballs and sours',
          vodka: 'Espresso Martinis & clean citrus cocktails',
          wine: 'Curated modern global wines by the glass',
          mocktails: 'Panoramic zero-proof tropical & tea spritzes'
        }
      }
    },
    {
      id: 'hk-out-of-the-brew',
      country: 'hk',
      name: 'Out Of The Brew',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Indie Craft Beer',
      area: 'Central & SoHo',
      landmark: 'Central · 3 Shin Hing Street',
      address: 'G/F, 3 Shin Hing Street, Central, Hong Kong (中環善慶街3號地舖)',
      lat: 22.28405,
      lng: 114.15227,
      style: 'Boutique Craft Beer Taproom, Cider & Neighbourhood Hangout',
      cats: ['toprated'],
      photo: 'hk-out-of-the-brew',
      googleRating: 4.9,
      reviewCount: 438,
      price: '$$',
      avgDrink: 'HK$95',
      hours: 'Tue–Thu 4:00 PM–11:30 PM · Fri–Sat 3:00 PM–12:30 AM · Sun 3:00 PM–10:30 PM · Mon Closed',
      shortHours: 'Tue–Sun · from 3/4pm',
      signature: 'Rotating small-batch Hong Kong & international craft taps (hazy IPAs, sours, stouts) & artisanal ciders',
      summary: 'A beloved 4.9★ craft beer gem tucked steps from COA on Shin Hing Street, drawing rave reviews for its rotating independent HK and global taps, knowledgeable bartenders, and welcoming street-side vibe.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@outofthebrewhk',
        instagramUrl: 'https://www.instagram.com/outofthebrewhk/',
        note: 'Walk-in neighbourhood taproom (no reservations needed). Closed Mondays.'
      },
      alcohol: {
        specialties: {
          beer: '12+ rotating independent Hong Kong, Japanese, UK & US craft beer taps (hazy IPAs, fruited sours, imperial stouts, crisp pilsners) & curated cans'
        },
        serves: {
          wine: 'Selected natural wines & small-batch craft ciders',
          gin: 'Craft gin & tonic pours',
          mocktails: 'Non-alcoholic craft beers & artisanal sodas'
        }
      }
    },
    {
      id: 'hk-crushed',
      country: 'hk',
      name: 'Crushed Wine Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · Natural Wine Gem',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'Sai Ying Pun · 6–8 Second Street',
      address: 'Shop A, G/F, 6–8 Second Street, Sai Ying Pun, Hong Kong (西營盤第二街6-8號地舖A)',
      lat: 22.28605,
      lng: 114.14321,
      style: 'Female-Led Neighbourhood Natural Wine Bar & Comfort Kitchen',
      cats: ['toprated', 'sustainable'],
      photo: 'hk-crushed',
      googleRating: 4.9,
      reviewCount: 293,
      price: '$$',
      avgDrink: 'HK$110',
      hours: 'Wed–Fri 5:00 PM–11:00 PM · Sat–Sun 2:00 PM–11:00 PM · Mon–Tue Closed',
      shortHours: 'Wed–Sun · until 11pm',
      signature: 'Small-producer natural, organic & skin-contact wines by the glass, pét-nat & legendary sourdough grilled cheese',
      summary: 'Sai Ying Pun\'s warm, 4.9★ neighbourhood wine sanctuary championed by founder Ruth, celebrating low-intervention winemakers, female vintners, generous pours, and soulful small plates.',
      reservation: {
        url: 'https://book.bistrochat.com/crushed-winebar',
        platform: 'Bistrochat',
        phone: '+852 5597 8774',
        instagram: '@crushed.hk',
        instagramUrl: 'https://www.instagram.com/crushed.hk/',
        note: 'Online booking via Bistrochat recommended for weekend tables. Closed Mon–Tue.'
      },
      alcohol: {
        specialties: {
          wine: 'Small-batch natural, biodynamic, orange/skin-contact & organic wines from indie global winemakers',
          champagne: 'Pét-nat, grower Champagne & artisan sparkling wines'
        },
        serves: {
          amaro: 'Small-batch vermouths & wine-based aperitifs',
          beer: 'Selected local craft beers & natural ciders',
          mocktails: 'Artisanal non-alcoholic fermented grape teas & sparkling botanicals'
        }
      }
    },
    {
      id: 'hk-blotto',
      country: 'hk',
      name: 'Blotto',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.9★ · K-Town Cocktail Bar',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'Kennedy Town · 66–68 Catchick Street',
      address: 'G/F, 66–68 Catchick Street, Kennedy Town, Hong Kong (堅尼地城吉席街66-68號地舖)',
      lat: 22.28320,
      lng: 114.12746,
      style: 'Friendly Neighbourhood Craft Cocktail, Board-Game & Zero-Proof Bar',
      cats: ['toprated'],
      photo: 'hk-blotto',
      googleRating: 4.9,
      reviewCount: 151,
      price: '$$',
      avgDrink: 'HK$115',
      hours: 'Tue–Thu 5:00 PM–12:00 AM · Fri–Sat 4:00 PM–1:00 AM · Sun 4:00 PM–11:00 PM · Mon Closed',
      shortHours: 'Tue–Sun · from 4/5pm',
      signature: 'Creative seasonal cocktails, bespoke zero-proof mocktails, board games & Kennedy Town warmth',
      summary: 'Kennedy Town\'s radiant 4.9★ local secret on Catchick Street, beloved for inventive, thoughtfully balanced cocktails, dedicated non-alcoholic creations, friendly bartenders, and zero-pretense neighbourhood charm.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@blotto.hk',
        instagramUrl: 'https://www.instagram.com/blotto.hk/',
        note: 'Walk-in friendly; message @blotto.hk on Instagram to hold tables for groups. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          gin: 'Seasonal botanical craft gin sours & creative house G&Ts',
          mocktails: 'Standout zero-proof cocktail menu using non-alcoholic spirits & house syrups',
          rum: 'Playful tiki-inspired rum serves & crisp Daiquiris'
        },
        serves: {
          whisky: 'Approachable whisky sours, highballs & Old Fashioneds',
          tequila: 'Spicy Margaritas & refreshing Palomas',
          beer: 'Local Hong Kong craft cans & draft pours',
          wine: 'Easy-drinking house wines & sparkling pours'
        }
      }
    },
    {
      id: 'hk-whisky-and-words',
      country: 'hk',
      name: 'Whisky & Words',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 400+ Whisky Vault',
      area: 'Central & SoHo',
      landmark: 'Central · 7 Shin Hing Street',
      address: 'G/F, 7 Shin Hing Street, Central, Hong Kong (中環善慶街7號地舖)',
      lat: 22.28393,
      lng: 114.15222,
      style: 'Hidden Literary Speakeasy & 400+ Bottle Whisky Library',
      cats: ['toprated', 'speakeasy'],
      photo: 'hk-whisky-and-words',
      googleRating: 4.8,
      reviewCount: 277,
      price: '$$$',
      avgDrink: 'HK$155',
      hours: 'Mon–Thu 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · from 6pm',
      signature: '400+ single malt & independent-bottling whiskies, tailored tasting flights & bespoke classic cocktails',
      summary: 'Disguised behind a red wooden door next to COA on Shin Hing Street, this 4.8★ book-lined speakeasy houses over 400 rare Scottish, Japanese, and world whiskies poured by passionate specialists without a hint of snobbery.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9889 8590',
        whatsapp: '+852 9889 8590',
        instagram: '@whiskyandwords',
        instagramUrl: 'https://www.instagram.com/whiskyandwords/',
        note: 'Walk-ins welcome; book via WhatsApp (+852 9889 8590) for tasting flights or Fri–Sat seating. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: '400+ single malts, rare independent bottlings (Cadenhead, Gordon & MacPhail), Islay peat bombs, Japanese malts & Taiwanese Kavalan'
        },
        serves: {
          gin: 'Craft botanical gins & classic stirred martinis',
          rum: 'Independent-bottling aged Caribbean rums',
          cognac: 'Fine single-cru Cognac & Armagnac pours',
          amaro: 'Classic Boulevardiers, Manhattans & Vieux Carrés',
          mocktails: 'Artisanal zero-proof spiced & smoked teas'
        }
      }
    },
    {
      id: 'hk-silene',
      country: 'hk',
      name: 'SILÈNE',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · French Cocktail Bar',
      area: 'Central & SoHo',
      landmark: 'SoHo · 33 Aberdeen Street',
      address: 'G/F, 33 Aberdeen Street, Central, Hong Kong (中環鴨巴甸街33號地舖)',
      lat: 22.28359,
      lng: 114.15251,
      style: 'French-Inspired Botanical Cocktail Bar & Intimate Bistro',
      cats: ['toprated'],
      photo: 'hk-silene',
      googleRating: 4.8,
      reviewCount: 240,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Sat 6:00 PM–1:00 AM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 6pm – 1am',
      signature: 'Seasonal botanical French-spirit cocktails, artisanal vermouths & warm Aberdeen Street bistro charm',
      summary: 'A chic 4.8★ gem on Aberdeen Street blending Parisian aperitivo culture with Hong Kong cocktail finesse — celebrated for floral botanical builds, fine French spirits, natural wines, and attentive table service.',
      reservation: {
        url: 'https://book.bistrochat.com/silene',
        platform: 'Bistrochat',
        phone: '+852 2885 9599',
        instagram: '@silene.hk',
        instagramUrl: 'https://www.instagram.com/silene.hk/',
        note: 'Online reservation via Bistrochat recommended. Closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          gin: 'French & botanical craft gins, herbal martinis & delicate floral sours',
          amaro: 'French aperitivi (Chartreuse, Suze, Pineau, artisanal vermouths) & spritzes',
          wine: 'Boutique French natural & classic regional wines'
        },
        serves: {
          champagne: 'Grower Champagne & French Crémant pours',
          cognac: 'Artisanal Cognac, Calvados & eau-de-vie cocktails',
          whisky: 'Refined stirred whisky signatures',
          mocktails: 'Delicate French floral & citrus zero-proof infusions'
        }
      }
    },
    {
      id: 'hk-corks',
      country: 'hk',
      name: 'CORKS Wine & Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · French Wine Cellar',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'Sheung Wan · 205C Hollywood Road',
      address: 'G/F, 205C Hollywood Road, Sheung Wan, Hong Kong (上環荷李活道205C號地舖)',
      lat: 22.28515,
      lng: 114.14904,
      style: 'Cozy Boutique French Wine Bar, Charcuterie & Aperitivo Spot',
      cats: ['toprated'],
      photo: 'hk-corks',
      googleRating: 4.8,
      reviewCount: 171,
      price: '$$',
      avgDrink: 'HK$105',
      hours: 'Tue–Sun 4:00 PM–11:30 PM · Mon Closed',
      shortHours: 'Tue–Sun · 4pm – 11:30pm',
      signature: 'Independent French terroir wines by the glass & bottle, grower Champagne & authentic charcuterie boards',
      summary: 'A convivial 4.8★ Sheung Wan neighbourhood favourite on upper Hollywood Road, bringing genuine French wine-bar warmth, hand-picked independent vineyard bottles, generous pours, and artisan cheeses.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9258 5352',
        whatsapp: '+852 9258 5352',
        instagram: '@corks.hk',
        instagramUrl: 'https://www.instagram.com/corks.hk/',
        note: 'Walk-ins welcome; book tables via WhatsApp (+852 9258 5352). Closed Mondays.'
      },
      alcohol: {
        specialties: {
          wine: 'Independent French regional wines (Burgundy, Loire, Rhône, Jura, Languedoc) poured at fair retail-friendly prices',
          champagne: 'Small-grower Champagne & crisp Crémant by the glass'
        },
        serves: {
          amaro: 'Classic French vermouths, Pastis & aperitivo spritzes',
          cognac: 'Boutique Armagnac & eau-de-vie digestifs',
          beer: 'Selected artisanal French & local craft beers',
          mocktails: 'Artisanal French sparkling grape juices & sodas'
        }
      }
    },
    {
      id: 'hk-bourkes',
      country: 'hk',
      name: "Bourke's",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Melbourne Bar',
      area: 'Central & SoHo',
      landmark: 'SoHo · 46 Peel Street',
      address: 'G/F, 46 Peel Street, Central, Hong Kong (中環卑利街46號地舖)',
      lat: 22.28257,
      lng: 114.15270,
      style: 'Melbourne-Style Neighbourhood Cocktail, Natural Wine & Bar Bites Joint',
      cats: ['toprated'],
      photo: 'hk-bourkes',
      googleRating: 4.8,
      reviewCount: 151,
      price: '$$',
      avgDrink: 'HK$125',
      hours: 'Tue–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–1:00 AM · Sun 3:00 PM–11:00 PM · Mon Closed',
      shortHours: 'Tue–Sun · from 5pm (3pm Sun)',
      signature: 'Crisp Melbourne-style martinis, Australian natural wines, Sunday sessions & wood-fired flatbreads',
      summary: 'Bringing Melbourne\'s effortless wine-and-cocktail-bar hospitality to Peel Street (4.8★), Bourke\'s nails crisp signature cocktails, juicy Aussie & Euro natural wines, killer snacks, and infectious neighbourhood energy.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@bourkeshk',
        instagramUrl: 'https://www.instagram.com/bourkeshk/',
        website: 'https://bourkeshk.com/',
        note: 'Walk-in friendly Peel Street spot; visit bourkeshk.com or DM @bourkeshk for group bookings. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          wine: 'Australian & European low-intervention natural wines, chilled reds & skin-contact pours',
          gin: 'Australian craft gins (Four Pillars, Never Never) & crisp Peel Street Martinis',
          amaro: 'Melbourne-style spritzes, Marionette liqueurs & bittersweet aperitivi'
        },
        serves: {
          champagne: 'Pét-nat, Tasmanian sparkling & grower Champagne',
          whisky: 'Australian & Scotch whisky sours and highballs',
          beer: 'Crisp local & Aussie craft beers',
          mocktails: 'Bright zero-proof spritzes & house shrub sodas'
        }
      }
    },
    {
      id: 'hk-heya',
      country: 'hk',
      name: 'Heya Hong Kong',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · Hidden JP Speakeasy',
      area: 'Admiralty, Wan Chai & Causeway Bay',
      landmark: 'Causeway Bay · 401–403 Lockhart Rd 4A',
      address: 'Unit 4A, Winner Commercial Building, 401–403 Lockhart Road, Causeway Bay, Hong Kong (銅鑼灣駱克道401-403號榮華商業大廈4A室)',
      lat: 22.27868,
      lng: 114.17732,
      style: 'Hidden Upstairs Japanese Craft Spirits, Shochu & Cocktail Den',
      cats: ['toprated', 'speakeasy', 'ginza'],
      photo: 'hk-heya',
      googleRating: 4.8,
      reviewCount: 110,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Sun 7:00 PM–1:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 7pm – 1am',
      signature: 'Rare craft shochu & Japanese whisky flights, tailored Ginza-style cocktails & intimate listening-room calm',
      summary: 'A discreet 4.8★ upstairs hideaway on Lockhart Road (between Wan Chai and Causeway Bay), treasured by local spirits geeks for curated craft honkaku shochu flights, Japanese whiskies, and unhurried bespoke hospitality.',
      reservation: {
        url: null,
        platform: null,
        instagram: '@heya.hongkong',
        instagramUrl: 'https://www.instagram.com/heya.hongkong/',
        note: 'Intimate upstairs room; DM @heya.hongkong on Instagram to reserve counter seats. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          sake: 'Rare artisanal honkaku shochu (imo, mugi, kokuto), awamori & craft nihonshu tasting flights',
          whisky: 'Small-batch Japanese whiskies & smoky single malts',
          gin: 'Boutique Japanese craft gins & seasonal citrus cocktails'
        },
        serves: {
          amaro: 'Japanese herbal liqueurs & classic stirred bitters',
          rum: 'Okinawan sugarcane spirits & aged rums',
          mocktails: 'Artisanal Japanese tea & yuzu zero-proof builds'
        }
      }
    },
    {
      id: 'hk-house-welley',
      country: 'hk',
      name: 'House Welley Whisky Bar',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.8★ · 300+ Single Malts',
      area: 'Central & SoHo',
      landmark: 'Central · 97 Wellington Street 2/F',
      address: 'Unit A, 2/F, Welley Building, 97 Wellington Street, Central, Hong Kong (中環威靈頓街97號威利大廈2樓A室)',
      lat: 22.28357,
      lng: 114.15420,
      style: 'Collector\'s Single Malt Whisky Library & Independent Bottling Salon',
      cats: ['toprated', 'speakeasy'],
      photo: 'hk-house-welley',
      googleRating: 4.8,
      reviewCount: 99,
      price: '$$$',
      avgDrink: 'HK$165',
      hours: 'Mon–Sat 6:00 PM–1:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 6pm – 1am',
      signature: '300+ rare Scotch, Japanese & independent-bottling single malts, bespoke flights & quiet modern counter',
      summary: 'A sleek 4.8★ upstairs whisky sanctuary on Wellington Street, boasting an illuminated backbar of 300+ single-cask Scotch, Japanese malts, and rare independent bottlings served with encyclopaedic care.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2424 3231',
        instagram: '@housewelley',
        instagramUrl: 'https://www.instagram.com/housewelley/',
        note: 'Walk-ins welcome; call +852 2424 3231 or DM @housewelley for tasting groups. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: '300+ single malts, rare independent bottlings, vintage sherry-cask Speyside, peated Islay & Japanese malts'
        },
        serves: {
          gin: 'Small-batch craft gins & crisp martinis',
          cognac: 'Collector single-cru Cognac & Armagnac drams',
          rum: 'Single-cask aged Caribbean rums',
          amaro: 'Classic whisky-based Manhattans & Boulevardiers',
          mocktails: 'Artisanal chilled teas & sparkling botanicals'
        }
      }
    },
    {
      id: 'hk-maggie-choos',
      country: 'hk',
      name: "Maggie Choo's",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 1930s Vault Jazz',
      area: 'Central & SoHo',
      landmark: 'Central · 1 Hollywood Road',
      address: 'G/F, Chinachem Hollywood Centre, 1 Hollywood Road, Central, Hong Kong (中環荷李活道1號華懋荷李活中心地舖)',
      lat: 22.28202,
      lng: 114.15436,
      style: 'Theatrical 1930s Shanghai Bank-Vault Speakeasy & Live Jazz Bar',
      cats: ['toprated', 'speakeasy', 'heritage'],
      photo: 'hk-maggie-choos',
      googleRating: 4.7,
      reviewCount: 858,
      price: '$$$',
      avgDrink: 'HK$160',
      hours: 'Sun–Thu 6:00 PM–2:00 AM · Fri–Sat 6:00 PM–4:00 AM',
      shortHours: 'Daily · 6pm – 2am+',
      signature: 'East-meets-West opium-den signature cocktails, smoky classics & nightly live jazz, blues and funk bands',
      summary: 'Entered through an antique shopfront on 1 Hollywood Road, this dramatic 4.7★ double-height 1930s bank-vault speakeasy delivers live jazz and soul bands, velvet booths, and sultry late-night glamour until 4 AM on weekends.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 6250 6000',
        whatsapp: '+852 6250 6000',
        instagram: '@maggiechooshk',
        instagramUrl: 'https://www.instagram.com/maggiechooshk/',
        website: 'https://www.maggiechoos.com.hk/',
        note: 'Book tables via WhatsApp/phone (+852 6250 6000) or maggiechoos.com.hk. Smart elegant dress code.'
      },
      alcohol: {
        specialties: {
          whisky: 'Smoked 1930s Shanghai Old Fashioneds, Scotch single malts & bourbon sours',
          gin: 'Aromatic jasmine, spiced tea & botanical gin signatures',
          champagne: 'Late-night bottle service & vintage Champagne pours'
        },
        serves: {
          vodka: 'Silky Espresso Martinis & lychee-rose martinis',
          rum: 'Spiced dark rum builds & tropical classics',
          tequila: 'Spiced agave & mezcal signatures',
          cognac: 'Classic XO Cognac pours & Sidecars',
          mocktails: 'Theatrical spiced-tea & fruit zero-proof cocktails'
        }
      }
    },
    {
      id: 'hk-zzura',
      country: 'hk',
      name: 'ZZURA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Middle Eastern Bar',
      area: 'Central & SoHo',
      landmark: 'Central · 23 Hollywood Rd 2/F (Amber Lodge)',
      address: '2/F, Amber Lodge, 23 Hollywood Road, Central, Hong Kong (中環荷李活道23號金珀苑2樓)',
      lat: 22.28226,
      lng: 114.15416,
      style: 'Opulent Middle Eastern-Inspired Cocktail Bar & Spice Speakeasy',
      cats: ['toprated', 'speakeasy'],
      photo: 'hk-zzura',
      googleRating: 4.7,
      reviewCount: 264,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Tue–Wed & Sun 4:00 PM–12:00 AM · Thu 5:00 PM–1:00 AM · Fri–Sat 5:00 PM–2:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · until 12am+',
      signature: 'Saffron, cardamom, date & rose-infused Middle Eastern cocktails, mezze & plush jewel-toned salon',
      summary: 'A lush 4.7★ Middle Eastern cocktail escape tucked two floors above Penicillin in Amber Lodge, weaving Levantine spices, pomegranate, fig, and smoked aromatics into richly textured cocktails.',
      reservation: {
        url: 'https://book.bistrochat.com/zzura',
        platform: 'Bistrochat',
        instagram: '@zzurahk',
        instagramUrl: 'https://www.instagram.com/zzurahk/',
        note: 'Online booking via Bistrochat recommended for weekend booths. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          gin: 'Saffron, sumac & rosewater botanical gin signatures',
          whisky: 'Spiced date, fig & cardamom-infused bourbon and Scotch builds',
          tequila: 'Smoky pomegranate & za\'atar mezcal cocktails'
        },
        serves: {
          rum: 'Spiced fig & honey aged rum creations',
          vodka: 'Crisp hibiscus & citrus vodka builds',
          wine: 'Levantine & Mediterranean boutique wine pours',
          mocktails: 'Aromatic pomegranate, mint & rose zero-proof elixirs'
        }
      }
    },
    {
      id: 'hk-sake-bar-mura',
      country: 'hk',
      name: 'Sake Bar MURA',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Nihonshu Sanctuary',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · 15 Austin Avenue (Kimberley Mansion)',
      address: 'Shop D, G/F, Block B, Kimberley Mansion, 15 Austin Avenue, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀柯士甸路15號金巴利大廈B座地舖D)',
      lat: 22.30253,
      lng: 114.17509,
      style: 'Authentic Japanese Sake Sommelier Counter & Seasonal Otsumami Bar',
      cats: ['toprated', 'ginza'],
      photo: 'hk-sake-bar-mura',
      googleRating: 4.7,
      reviewCount: 189,
      price: '$$$',
      avgDrink: 'HK$130',
      hours: 'Tue–Sun 6:00 PM–12:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · 6pm – 12am',
      signature: 'Rare micro-brewery nihonshu flights (nama-zake, junmai daiginjo, aged koshu), warmed sake & refined izakaya plates',
      summary: 'Kowloon\'s premier 4.7★ sake sommelier haven on Austin Avenue, pouring rotating small-batch bottles sourced directly from boutique Japanese kura alongside artisanal shochu, yuzushu, and thoughtful otsumami.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 5589 9844',
        whatsapp: '+852 5589 9844',
        instagram: '@sakebarmura',
        instagramUrl: 'https://www.instagram.com/sakebarmura/',
        note: 'Call or WhatsApp (+852 5589 9844) to book counter seats. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          sake: 'Rare micro-brewery nihonshu (junmai daiginjo, unpasteurized nama-zake, kimoto, koshu), honkaku shochu, umeshu & yuzushu'
        },
        serves: {
          whisky: 'Selected Japanese single malts & crisp highballs',
          gin: 'Japanese botanical craft gins',
          beer: 'Japanese craft beers & draft pours',
          mocktails: 'Artisanal Japanese roasted green teas & yuzu sodas'
        }
      }
    },
    {
      id: 'hk-orchard',
      country: 'hk',
      name: 'ORCHARD',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Fruit Spirits Bar',
      area: 'Central & SoHo',
      landmark: 'Central · 28 Gage Street',
      address: 'G/F, 28 Gage Street, Central, Hong Kong (中環結志街28號地舖)',
      lat: 22.28340,
      lng: 114.15328,
      style: 'Hong Kong\'s First Fruit Spirits, Calvados & Eau-de-Vie Cocktail Bar',
      cats: ['toprated'],
      photo: 'hk-orchard',
      googleRating: 4.7,
      reviewCount: 155,
      price: '$$$',
      avgDrink: 'HK$145',
      hours: 'Tue–Thu 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · from 6pm',
      signature: 'Rare Norman Calvados, Alsace fruit eau-de-vie, Pisco, Grappa & crisp orchard-driven signature cocktails',
      summary: 'A refreshing 4.7★ Gage Street original founded by bar veterans specializing in Hong Kong\'s deepest collection of fruit brandies — Calvados, eau-de-vie, plum brandy, and crisp orchard-inspired cocktails.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9881 1984',
        whatsapp: '+852 9881 1984',
        instagram: '@orchard.hk',
        instagramUrl: 'https://www.instagram.com/orchard.hk/',
        note: 'Walk-ins welcome; WhatsApp (+852 9881 1984) or DM @orchard.hk for bookings. Closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          cognac: 'Hong Kong\'s deepest library of Calvados, pear & raspberry eau-de-vie, Pisco, Grappa, Cognac & fruit brandies',
          amaro: 'Orchard-fruit vermouths, pommeau & crisp apple-aperitivo spritzes'
        },
        serves: {
          gin: 'Orchard-botanical craft gins & crisp fruit martinis',
          whisky: 'Calvados-cask finished whiskies & stirred classics',
          champagne: 'Norman artisanal ciders, poiré & sparkling wines',
          mocktails: 'Fresh seasonal orchard-fruit shrubs & sparkling infusions'
        }
      }
    },
    {
      id: 'hk-la-cave',
      country: 'hk',
      name: 'La Cave',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · 12-Seat Jura Cellar',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'Sai Ying Pun · 56–72 Third Street',
      address: 'Shop E, G/F, Fook Moon Building, 56–72 Third Street, Sai Ying Pun, Hong Kong (西營盤第三街56-72號福滿大廈地下E舖)',
      lat: 22.28565,
      lng: 114.14249,
      style: 'Intimate 12-Seat French Jura, Savoie & Artisanal Grower Wine Cellar',
      cats: ['toprated'],
      photo: 'hk-la-cave',
      googleRating: 4.7,
      reviewCount: 147,
      price: '$$$',
      avgDrink: 'HK$120',
      hours: 'Tue–Sat 5:30 PM–11:30 PM · Sun–Mon Closed',
      shortHours: 'Tue–Sat · 5:30pm – 11:30pm',
      signature: 'Hard-to-find Jura, Savoie & Burgundy natural/classic bottles, aged Comté & intimate candlelight hospitality',
      summary: 'Sai Ying Pun\'s whispered-about 4.7★ 12-seat wine cellar on Third Street, beloved by Hong Kong sommeliers for its treasure trove of rare Jura, Savoie, and grower Champagne bottles poured in cozy Parisian warmth.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 9442 0275',
        whatsapp: '+852 9442 0275',
        instagram: '@lacavehk',
        instagramUrl: 'https://www.instagram.com/lacavehk/',
        note: 'Only 12 seats — WhatsApp (+852 9442 0275) ahead to secure a table. Closed Sun–Mon.'
      },
      alcohol: {
        specialties: {
          wine: 'Rare Jura, Savoie, Burgundy & Loire boutique terroir wines (both low-intervention & classic benchmarks)',
          champagne: 'Artisanal grower Champagnes & Jura Crémant'
        },
        serves: {
          cognac: 'Rare Jura Marc, Macvin & French eau-de-vie digestifs',
          amaro: 'Alpine French herbal liqueurs & vermouths',
          mocktails: 'Artisanal French non-alcoholic sparkling juices'
        }
      }
    },
    {
      id: 'hk-thinkwine',
      country: 'hk',
      name: 'ThinkWine',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Sommelier Wine Bar',
      area: 'Central & SoHo',
      landmark: 'SoHo · LL Tower 2/F, 2 Shelley Street',
      address: '2/F, LL Tower, 2 Shelley Street, Central, Hong Kong (中環些利街2號LL Tower 2樓)',
      lat: 22.28192,
      lng: 114.15336,
      style: 'French Sommelier-Founded Wine Bar & Terrace (700+ Labels)',
      cats: ['toprated'],
      photo: 'hk-thinkwine',
      googleRating: 4.7,
      reviewCount: 130,
      price: '$$$',
      avgDrink: 'HK$120',
      hours: 'Mon–Sat 3:00 PM–12:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 3pm – 12am',
      signature: '700+ curated wine list, Coravin fine-wine pours, outdoor Shelley Street terrace & French charcuterie',
      summary: 'Founded by former top Hong Kong sommeliers Romain Loriot and Jean-Benoit Issele, this 4.7★ Shelley Street wine haven pairs 700+ thoughtfully priced labels with relaxed terrace vibes and playful sommelier guidance.',
      reservation: {
        url: 'https://book.bistrochat.com/thinkwine',
        platform: 'Bistrochat',
        phone: '+852 2886 3121',
        instagram: '@thinkwinehk',
        instagramUrl: 'https://www.instagram.com/thinkwinehk/',
        note: 'Online booking via Bistrochat recommended for terrace & evening tables. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          wine: '700+ sommelier-curated bottles spanning Burgundy, Piedmont, Rhone, natural wines & Coravin collector pours',
          champagne: 'Extensive grower & grand marque Champagne selection by glass and bottle'
        },
        serves: {
          cognac: 'Fine French Armagnac, Cognac & Chartreuse digestifs',
          amaro: 'Italian & French vermouths and aperitifs',
          beer: 'Selected artisanal craft beers',
          mocktails: 'Non-alcoholic wine alternatives & French sparkling juices'
        }
      }
    },
    {
      id: 'hk-courtroom',
      country: 'hk',
      name: 'Courtroom',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.7★ · Top Tables 2026',
      area: 'Central & SoHo',
      landmark: 'SoHo · 52–54 Graham Street',
      address: 'G/F, 52–54 Graham Street, Central, Hong Kong (中環嘉咸街52-54號地舖)',
      lat: 22.28255,
      lng: 114.15294,
      style: 'Courtroom-Themed Storyteller Cocktail Bar & Vintage Legal Library',
      cats: ['toprated', 'speakeasy'],
      photo: 'hk-courtroom',
      googleRating: 4.7,
      reviewCount: 84,
      price: '$$$',
      avgDrink: 'HK$150',
      hours: 'Tue–Thu 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Sun 6:00 PM–12:00 AM · Mon Closed',
      shortHours: 'Tue–Sun · from 6pm',
      signature: 'Legal-case themed creative cocktails, clarified botanical builds & intimate walnut-paneled courtroom booth seating',
      summary: 'Honoured on SCMP 100 Top Tables 2026 (4.7★), Courtroom transforms Graham Street into an intimate wood-paneled legal chamber where witty case-file menus deliver razor-sharp modern cocktails and warm theatrics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 6185 1968',
        whatsapp: '+852 6185 1968',
        instagram: '@courtroom.hk',
        instagramUrl: 'https://www.instagram.com/courtroom.hk/',
        note: 'Walk-ins welcome; book via WhatsApp (+852 6185 1968) or DM @courtroom.hk. Closed Mondays.'
      },
      alcohol: {
        specialties: {
          gin: 'Clarified botanical & tea-infused gin signatures served with playful courtroom flair',
          whisky: 'Smoked & spiced single malt and bourbon verdicts',
          amaro: 'Layered herbal aperitivo & bitter vermouth builds'
        },
        serves: {
          rum: 'Clarified spiced & tropical rum cocktails',
          tequila: 'Bright agave & smoky mezcal builds',
          vodka: 'Crisp espresso & clarified citrus martinis',
          mocktails: 'Thematic zero-proof botanical "Alibi" cocktails'
        }
      }
    },
    {
      id: 'hk-barbar',
      country: 'hk',
      name: 'BÀRBAR',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Spanish Wine & Tapas',
      area: 'Admiralty, Wan Chai & Causeway Bay',
      landmark: 'Wan Chai · 9 Ship Street',
      address: 'G/F, 9 Ship Street, Wan Chai, Hong Kong (灣仔船街9號地舖)',
      lat: 22.27621,
      lng: 114.17079,
      style: 'Lively Spanish Wine, Sherry, Vermouth & Tapas Counter',
      cats: ['toprated'],
      photo: 'hk-barbar',
      googleRating: 4.6,
      reviewCount: 558,
      price: '$$$',
      avgDrink: 'HK$120',
      hours: 'Daily 12:00 PM–11:00 PM (Fri–Sat until 11:30 PM)',
      shortHours: 'Daily · 12pm – 11pm+',
      signature: 'Spanish sherry flights (Fino, Manzanilla, Amontillado), house vermouth on tap, Spanish gins & Catalan tapas',
      summary: 'A buzzing 4.6★ Ship Street gem (550+ glowing reviews) capturing Barcelona\'s wine-bar soul with rare Spanish bottles, dry Jerez sherries, vermouth on tap, Spanish G&Ts, and irresistible wood-fired tapas.',
      reservation: {
        url: 'https://book.bistrochat.com/barbar',
        platform: 'Bistrochat',
        phone: '+852 2810 0008',
        instagram: '@barbar.hongkong',
        instagramUrl: 'https://www.instagram.com/barbar.hongkong/',
        note: 'Online booking via Bistrochat recommended for evening dining & bar counter seats.'
      },
      alcohol: {
        specialties: {
          wine: 'Curated Spanish terroir wines (Rioja, Priorat, Galicia, Ribera del Duero) & vibrant Catalan bottles',
          cognac: 'Deep Jerez Sherry library (Fino, Manzanilla, Amontillado, Oloroso, PX) & Spanish brandy',
          amaro: 'House Spanish vermut on tap & Mediterranean aperitivo spritzes'
        },
        serves: {
          gin: 'Copa-glass Spanish gin & tonics (Gin Mare, Nordés)',
          champagne: 'Artisanal Corpinnat & vintage Cava sparkling pours',
          beer: 'Crisp Spanish Estrella draft & craft pours',
          mocktails: 'Citrus sangria-inspired zero-proof coolers'
        }
      }
    },
    {
      id: 'hk-captains-bar',
      country: 'hk',
      name: "Captain's Bar",
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 1963 HK Legend',
      area: 'Central & SoHo',
      landmark: 'Central · Mandarin Oriental HK G/F',
      address: 'G/F, Mandarin Oriental, Hong Kong, 5 Connaught Road Central, Central, Hong Kong (中環干諾道中5號香港文華東方酒店地下)',
      lat: 22.28171,
      lng: 114.15922,
      style: 'Historic 1963 Silver-Tankard Draft Beer, Classic Martini & Live Jazz Institution',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'hk-captains-bar',
      googleRating: 4.6,
      reviewCount: 343,
      price: '$$$',
      avgDrink: 'HK$155',
      hours: 'Mon–Sat 3:00 PM–1:00 AM · Sun 3:00 PM–12:00 AM',
      shortHours: 'Daily · 3pm – 1am',
      signature: 'Ice-cold draft beer in engraved silver tankards, classic dry Martinis, Hainanese chicken rice & nightly live jazz',
      summary: 'A living Hong Kong institution since 1963 inside Mandarin Oriental (4.6★), famous for engraved regulars\' silver beer tankards, crisp dry Martinis, warm teak-paneled clubby atmosphere, and nightly live jazz.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 2825 4006',
        instagram: '@mo_hkg',
        instagramUrl: 'https://www.instagram.com/mo_hkg/',
        note: 'Walk-in bar (classic first-come seating); call +852 2825 4006 for inquiries. Smart casual attire.'
      },
      alcohol: {
        specialties: {
          beer: 'Iconic ice-cold draft beer & craft lagers poured into chilled silver tankards',
          gin: 'Time-honoured dry Martinis & classic G&Ts',
          whisky: 'Classic Scotch single malts, blended whiskies & Old Fashioneds'
        },
        serves: {
          champagne: 'Classic Champagne flutes & hotel cellar vintages',
          wine: 'Mandarin Oriental fine wines by the glass',
          cognac: 'Classic XO Cognac & brandy snifters',
          mocktails: 'Traditional hotel mocktails & fresh citrus sodas'
        }
      }
    },
    {
      id: 'hk-coda-jazz-kissa',
      country: 'hk',
      name: 'CODA Jazz Kissa',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Vinyl Jazz Kissa',
      area: 'Sheung Wan, Sai Ying Pun & Kennedy Town',
      landmark: 'Sai Ying Pun · 112 First Street',
      address: 'G/F, 112 First Street, Sai Ying Pun, Hong Kong (西營盤第一街112號地舖)',
      lat: 22.28653,
      lng: 114.14223,
      style: 'Authentic Japanese Audiophile Vinyl Jazz Kissa & Whisky Bar',
      cats: ['toprated', 'listening'],
      photo: 'hk-coda-jazz-kissa',
      googleRating: 4.6,
      reviewCount: 228,
      price: '$$$',
      avgDrink: 'HK$135',
      hours: 'Wed–Sun 6:00 PM–12:00 AM · Mon–Tue Closed',
      shortHours: 'Wed–Sun · 6pm – 12am',
      signature: 'Vintage horn speakers, 2,000+ jazz LPs, Japanese whisky highballs & contemplative classic cocktails',
      summary: 'A soulful 4.6★ Sai Ying Pun listening sanctuary modelled on Tokyo\'s classic jazz kissa — warm tube amps, towering horn speakers spinning rare Blue Note vinyl, and unhurried Japanese whisky highballs and classics.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 6751 3493',
        whatsapp: '+852 6751 3493',
        instagram: '@codajazzkissa',
        instagramUrl: 'https://www.instagram.com/codajazzkissa/',
        note: 'Walk-ins welcome (respectful low-voice listening room); WhatsApp (+852 6751 3493) for seating. Closed Mon–Tue.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts, crisp Suntory & Nikka highballs, smoky Islay drams & classic Old Fashioneds',
          sake: 'Selected craft nihonshu, shochu highballs & umeshu on hand-cut ice'
        },
        serves: {
          gin: 'Clean Japanese craft gin martinis & G&Ts',
          amaro: 'Stirred Negronis & contemplative bitter digestifs',
          beer: 'Japanese draft & bottled craft beers',
          mocktails: 'Pour-over Japanese coffee & artisanal iced teas'
        }
      }
    },
    {
      id: 'hk-the-chinnery',
      country: 'hk',
      name: 'The Chinnery',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Heritage Whisky Bar',
      area: 'Central & SoHo',
      landmark: 'Central · Mandarin Oriental HK 1/F',
      address: '1/F, Mandarin Oriental, Hong Kong, 5 Connaught Road Central, Central, Hong Kong (中環干諾道中5號香港文華東方酒店1樓)',
      lat: 22.28207,
      lng: 114.15958,
      style: 'Heritage British-Colonial Single Malt Whisky Bar & Traditional Grill',
      cats: ['toprated', 'hotel', 'heritage'],
      photo: 'hk-the-chinnery',
      googleRating: 4.6,
      reviewCount: 199,
      price: '$$$$',
      avgDrink: 'HK$175',
      hours: 'Mon–Fri 11:30 AM–2:30 PM, 5:00 PM–11:30 PM · Sat 5:00 PM–11:30 PM · Sun Closed',
      shortHours: 'Mon–Sat · Bar from 5pm',
      signature: '120+ rare single malt whiskies, classic Pimm\'s & British cocktails, silver-tankard ale & legendary tandoori curry',
      summary: 'Named after 19th-century painter George Chinnery, Mandarin Oriental\'s wood-paneled 4.6★ heritage jewel boasts one of Hong Kong\'s finest single malt whisky collections alongside timeless British club hospitality.',
      reservation: {
        url: 'https://www.sevenrooms.com/explore/thechinnery/reservations',
        platform: 'SevenRooms',
        phone: '+852 2522 0111',
        instagram: '@mo_hkg',
        instagramUrl: 'https://www.instagram.com/mo_hkg/',
        note: 'Online booking via SevenRooms recommended. Smart casual attire (no shorts/open footwear). Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: '120+ rare Scottish single malts, aged Highland/Islay/Speyside vintages & classic whisky flights',
          beer: 'Chilled British ales & draft beer served in signature silver tankards'
        },
        serves: {
          gin: 'Classic London Dry G&Ts, Pimm\'s Cup & crisp Martinis',
          wine: 'Old-world clarets, Burgundy & vintage Port pours',
          cognac: 'Fine vintage Cognac & after-dinner digestifs',
          mocktails: 'Traditional British botanical & ginger coolers'
        }
      }
    },
    {
      id: 'hk-twenty-fifth-hour',
      country: 'hk',
      name: '25:00 Twenty Fifth Hour',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 13/F Speakeasy',
      area: 'Central & SoHo',
      landmark: 'Central · Luk Yu Bldg 13/F, 24 Stanley St',
      address: '13/F, Luk Yu Building, 24–26 Stanley Street, Central, Hong Kong (中環士丹利街24-26號陸羽大廈13樓)',
      lat: 22.28225,
      lng: 114.15558,
      style: 'Time-Inspired Elevated Cocktail Speakeasy Above Historic Luk Yu Tea House',
      cats: ['toprated', 'speakeasy'],
      photo: 'hk-twenty-fifth-hour',
      googleRating: 4.6,
      reviewCount: 175,
      price: '$$$',
      avgDrink: 'HK$155',
      hours: 'Mon–Thu 6:00 PM–1:00 AM · Fri–Sat 6:00 PM–2:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · from 6pm',
      signature: 'Time-themed sensory cocktails (Tea-Infused Milk Punch, smoky classics) in a warm curved 13/F sanctuary',
      summary: 'Floating 13 floors above iconic Luk Yu Tea House on Stanley Street, this sleek 4.6★ time-inspired speakeasy pairs glowing curved bar architecture with imaginative Hong Kong tea-and-botanical mixology.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 5546 8540',
        whatsapp: '+852 5546 8540',
        instagram: '@2500.hk',
        instagramUrl: 'https://www.instagram.com/2500.hk/',
        note: 'Book via WhatsApp (+852 5546 8540) or DM @2500.hk; walk-ins subject to counter space. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          gin: 'Aromatic Hong Kong botanical gins, tea-clarified sours & silky contemporary martinis',
          whisky: 'Aged & smoked time-inspired whisky signatures and highballs',
          rum: 'Clarified spiced milk punches & aged Caribbean rum builds'
        },
        serves: {
          tequila: 'Bright citrus & smoky mezcal creations',
          vodka: 'Clean clarified coffee & tea vodka cocktails',
          amaro: 'Layered herbal aperitivi & Negroni twists',
          mocktails: 'Artisanal zero-proof tea & botanical infusions'
        }
      }
    },
    {
      id: 'hk-bar-de-luxe',
      country: 'hk',
      name: 'Bar De Luxe',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · Ueno Ginza Bar',
      area: 'Central & SoHo',
      landmark: 'Central · H Code 7/F, 45 Pottinger St',
      address: '7/F, H Code, 45 Pottinger Street, Central, Hong Kong (中環砵典乍街45號H Code 7樓)',
      lat: 22.28353,
      lng: 114.15614,
      style: 'Hidetsugu Ueno\'s Ginza Master-Craft Cocktail Lounge',
      cats: ['toprated', 'ginza'],
      photo: 'hk-bar-de-luxe',
      googleRating: 4.6,
      reviewCount: 147,
      price: '$$$$',
      avgDrink: 'HK$180',
      hours: 'Mon–Thu 5:00 PM–12:00 AM · Fri–Sat 5:00 PM–2:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · from 5pm',
      signature: 'Diamond-carved ice, Yan Cha (Islay whisky & jasmine tea), Black Negroni, SuiU matcha-umeshu & Ginza precision',
      summary: 'Created with Tokyo legend Hidetsugu Ueno (Bar High Five), this serene 4.6★ H Code 7/F lounge brings diamond-carved crystal ice, bespoke Ginza shaking technique, and quiet luxury to the heart of Central.',
      reservation: {
        url: 'https://www.bardeluxehk.com/book-now',
        platform: 'Official Website',
        phone: '+852 3706 5716',
        instagram: '@bardeluxehk',
        instagramUrl: 'https://www.instagram.com/bardeluxehk/',
        website: 'https://www.bardeluxehk.com/',
        note: 'Online booking via bardeluxehk.com/book-now or phone (+852 3706 5716). Closed Sundays.'
      },
      alcohol: {
        specialties: {
          whisky: 'Japanese single malts (Yamazaki, Hakushu, Yoichi), Islay Yan Cha cocktail & diamond-ice pours',
          gin: 'Razor-sharp Ginza Martinis, White Ladies & floral elderflower-umeshu gin builds',
          amaro: 'Signature Black Negroni (Fernet Branca & Antica Formula) & classic stirred digestifs'
        },
        serves: {
          sake: 'Premium aged umeshu, matcha-whisky SuiU & yuzu liqueurs',
          cognac: 'Classic Sidecars & vintage Cognac pours',
          rum: 'Crisp shaken Daiquiris & aged rums',
          mocktails: 'Bespoke fresh seasonal Japanese fruit zero-proof builds'
        }
      }
    },
    {
      id: 'hk-terroirs',
      country: 'hk',
      name: 'Terroirs by LQV',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · 2,000+ Wine List',
      area: 'Central & SoHo',
      landmark: 'Central · 1 Lyndhurst Terrace 3/F',
      address: '3/F, 1 Lyndhurst Terrace, Central, Hong Kong (中環擺花街1號3樓)',
      lat: 22.28251,
      lng: 114.15415,
      style: 'Star Wine List 2026 French Grower Wine Bar & Twin Outdoor Terraces',
      cats: ['toprated', 'rooftop'],
      photo: 'hk-terroirs',
      googleRating: 4.6,
      reviewCount: 135,
      price: '$$$',
      avgDrink: 'HK$130',
      hours: 'Mon–Sat 4:00 PM–12:00 AM · Sun Closed',
      shortHours: 'Mon–Sat · 4pm – 12am',
      signature: '2,000+ French independent-winemaker bottles, rare grower Champagnes, twin terraces & farmhouse cheeses',
      summary: 'Honoured on Star Wine List 2026 (4.6★), Terroirs by LQV sits above Lyndhurst Terrace with two breezy outdoor patios and a breathtaking cellar of 2,000+ independent French estate wines and grower Champagnes.',
      reservation: {
        url: null,
        platform: null,
        phone: '+852 5239 4208',
        whatsapp: '+852 5239 4208',
        instagram: '@terroirsbylqv',
        instagramUrl: 'https://www.instagram.com/terroirsbylqv/',
        note: 'Book terrace tables via WhatsApp/phone (+852 5239 4208) or IG @terroirsbylqv. Closed Sundays.'
      },
      alcohol: {
        specialties: {
          wine: '2,000+ independent French estate labels (Burgundy, Champagne, Rhône, Loire, Jura, Bordeaux) & Coravin rare pours',
          champagne: 'One of Hong Kong\'s finest grower Champagne selections by the glass & bottle'
        },
        serves: {
          cognac: 'Artisanal French Cognac, Bas-Armagnac & Calvados digestifs',
          amaro: 'Small-batch French vermouths & Chartreuse pours',
          mocktails: 'Artisanal French non-alcoholic sparkling vineyard juices'
        }
      }
    },
    {
      id: 'hk-bar-camillo',
      country: 'hk',
      name: 'Bar Camillo',
      source: 'google_top',
      worldRank: null,
      asiaRank: null,
      ribbon: '4.6★ · New by Bar Leone',
      area: 'Tsim Sha Tsui & Kowloon',
      landmark: 'TST · Rosewood Hong Kong',
      address: 'Rosewood Hong Kong, Victoria Dockside, 18 Salisbury Road, Tsim Sha Tsui, Kowloon, Hong Kong (尖沙咀梳士巴利道18號香港瑰麗酒店)',
      lat: 22.29488,
      lng: 114.17599,
      style: 'Italian Salotto Cocktail Bar & Tableside Negroni Trolley (by Lorenzo Antinori)',
      cats: ['toprated', 'hotel'],
      photo: 'hk-bar-camillo',
      googleRating: 4.6,
      reviewCount: 10,
      price: '$$$$',
      avgDrink: 'HK$180',
      hours: 'Daily 5:00 PM–1:00 AM',
      shortHours: 'Daily · 5pm – 1am',
      signature: 'Tableside Negroni Trolley, Italian salotto aperitivi, vintage vermouths & artisanal Piedmontese bites',
      summary: 'Opened late 2026 inside Rosewood Hong Kong by World #1 Bar Leone founder Lorenzo Antinori (4.6★), Bar Camillo channels classic Milanese & Florentine salotto elegance with a signature tableside Negroni trolley and rare Italian spirits.',
      reservation: {
        url: 'https://www.sevenrooms.com/experiences/barcamillohk',
        platform: 'SevenRooms',
        phone: '+852 3891 8732',
        instagram: '@barcamillohk',
        instagramUrl: 'https://www.instagram.com/barcamillohk/',
        note: 'Online booking via SevenRooms strongly recommended for Hong Kong\'s hottest new 2026 Italian bar opening.'
      },
      alcohol: {
        specialties: {
          amaro: 'Signature tableside Negroni Trolley, rare Italian vermouths, vintage Campari, artisanal amari & Milanese aperitivi',
          gin: 'Italian botanical craft gins & razor-sharp salotto Martinis',
          champagne: 'Franciacorta, vintage Italian sparkling & prestige Champagne'
        },
        serves: {
          wine: 'Collector Italian Piedmont & Tuscan cellar wines',
          whisky: 'Refined stirred Boulevardiers & luxury hotel drams',
          cognac: 'Fine Italian grappa & vintage digestif spirits',
          mocktails: 'Artisanal zero-proof Italian bitter spritzes & botanical sodas'
        }
      }
    }
  );

  Object.assign(DATA.presets, {
    'hk-world-top-central': {
      country: 'hk',
      title: 'Central World\'s 50 Best Icons',
      subtitle: '5 stops · Bar Leone, Montana, COA, Penicillin & Gokan',
      stops: ['hk-bar-leone', 'hk-montana', 'hk-coa', 'hk-penicillin', 'hk-gokan']
    },
    'hk-soho-speakeasies': {
      country: 'hk',
      title: 'SoHo & Peel St Cocktail Crawl',
      subtitle: '5 stops · Kinsman, The Savory Project, The Old Man, Tell Camellia & The Diplomat',
      stops: ['hk-kinsman', 'hk-savory-project', 'hk-the-old-man', 'hk-tell-camellia', 'hk-the-diplomat']
    },
    'hk-harbour-luxury-tst': {
      country: 'hk',
      title: 'TST Harbourfront Luxury & Ginza',
      subtitle: '5 stops · Qura Bar, Bar Camillo, DarkSide, AVOCA & Bar Butler',
      stops: ['hk-qura-bar', 'hk-bar-camillo', 'hk-darkside', 'hk-avoca', 'hk-bar-butler']
    },
    'hk-wine-vinyl-syp': {
      country: 'hk',
      title: 'Sheung Wan & SYP Wine & Vinyl',
      subtitle: '5 stops · Mius, CORKS, Crushed, La Cave & CODA Jazz Kissa',
      stops: ['hk-mius', 'hk-corks', 'hk-crushed', 'hk-la-cave', 'hk-coda-jazz-kissa']
    }
  });

  Object.assign(DATA.areaCoords, {
    'Central & SoHo': [22.2828, 114.1536],
    'Sheung Wan, Sai Ying Pun & Kennedy Town': [22.2855, 114.1435],
    'Admiralty, Wan Chai & Causeway Bay': [22.2778, 114.1725],
    'Tsim Sha Tsui & Kowloon': [22.2970, 114.1750]
  });
})();
