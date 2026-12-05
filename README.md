# SG 50 — Singapore, Kuala Lumpur, Shanghai, Tokyo & Osaka Cocktail Bar Guide (iPhone PWA)

An Airbnb-inspired Progressive Web App (PWA) to explore and track **282 curated top bars across 5 Asian cities** — defaulting to **Singapore (79 bars)** with a one-tap **Country Flag Switcher** in the top-right header to switch to **Kuala Lumpur (44 bars)**, **Shanghai (41 bars)**, **Tokyo (68 bars)**, or **Osaka (50 bars)**.

- **Singapore (79 bars)**: All **34 active bars** from [the50.com](https://www.the50.com/) (2026 World's 50 Best Bars, Asia's 50 Best Bars 1–100, and The 50 Discovery) **plus 45 verified Central Area bars rated `4.6★–5.0★` on Google Maps**.
- **Kuala Lumpur (44 bars)**: All **10 active Kuala Lumpur bars** from [the50.com](https://www.the50.com/) **plus 34 verified Central KL bars rated `4.6★–5.0★` & 2026 acclaimed venues** across Chinatown & Petaling St, KLCC & TRX, Bukit Bintang, Bangsar & Damansara, and Chow Kit & KL Sentral.
- **Shanghai (41 bars)**: All **10 active Shanghai bars** from [the50.com](https://www.the50.com/) **plus 31 verified Central Shanghai bars rated `4.6★–5.0★` & 2026 acclaimed venues** across the Former French Concession, Jing'an, Xintiandi & Fuxing Park, The Bund, and Lujiazui & West Bund.
- **Tokyo (68 bars)**: All **32 active Tokyo bars** from [the50.com](https://www.the50.com/) (World's 50 Best, Asia's 50 Best 1–100 & 50 Best Discovery) **plus 36 verified Central Tokyo bars rated `4.6★–5.0★` on Google Maps** across Ginza, Marunouchi/Hibiya, Shinjuku, Shibuya, Ebisu/Daikanyama, Roppongi/Azabu, Akasaka/Aoyama, and Ikebukuro.
- **Osaka (50 bars)**: All **7 active Osaka bars** from [the50.com](https://www.the50.com/) (Asia's 50 Best 51–100 & 50 Best Discovery) **plus 43 verified Central Osaka bars rated `4.6★–5.0★` on Google Maps** across Kitashinchi & Dojima, Umeda/Nakazakicho, Kitahama/Honmachi, Shinsaibashi, Amerikamura/Horie, Dotonbori/Namba, and Osaka Castle/Tennoji.

## Design Highlights
- **Top-Right Country Flag Picker**: Crisp circular SVG flag button in the top-right header (mobile & desktop), defaulting to **Singapore**, with a scrollable dropdown to switch cleanly between **Singapore**, **Kuala Lumpur, Malaysia**, **Shanghai, China**, **Tokyo, Japan**, and **Osaka, Japan** — dynamically updating listings, districts, Alcohol Search, Crawl presets, Passport progress, and the interactive map.
- **Alcohol Search (List & Map Synced)**: Tap the dedicated **Alcohol** button in the top bar (mobile & desktop) to search any drink or spirit (e.g., *champagne*, *Japanese whisky*, *Ichiro's Malt*, *Ki No Bi*, *shochu*, *umeshu*, *natural wine*, *mezcal*, *tuak*, *baijiu*, *zero-proof*) or pick from one-tap spirit chips. Results rank **"★ Specializes in..."** venues first followed by **"Also serves..."**, showing venue-specific pour notes on Explore cards, Map preview cards, and Detail sheets — with gold specialist markers synced directly onto the map.
- **Photo-first Airbnb layout**: Borderless rounded-2xl real bar photography cards (all **282 verified real venue photos**, zero AI-generated placeholders), top-left ranking & specialty ribbons, floating heart wishlist buttons, and clean typography.
- **Floating search pill & monochrome icon rail**: Filter instantly across *All bars*, *50 Best*, *4.6★+ Top*, *Speakeasy*, *Hotel bars*, *Ginza*, *Listening*, *Rooftop*, *Heritage*, *Sustainable*, and *World's Best*.
- **Full-screen interactive free maps & native navigation**: Floating dark **Show map** pill toggles a 100% free, zero-API-key interactive map via Leaflet with **Default / Night** mode, live **GPS blue-dot** location, and toggleable overlays for **Crawl route**, **♥ Wishlist**, **✓ Visited**, and active **Alcohol Search** filtering:
  - **Singapore**: Official **OneMap Singapore (SLA)** raster tiles + native **Google Maps** links, walking directions & crawl routes.
  - **Kuala Lumpur, Tokyo & Osaka**: **OpenFreeMap** vector tiles via MapLibre GL (`liberty` + `dark` styles, OSM fallback) + native **Google Maps** embeds, place links, walking directions & crawl routes.
  - **Shanghai**: **OpenFreeMap** vector tiles via MapLibre GL (`liberty` + `dark` styles, bilingual English + Chinese labels, OSM fallback) + native **Amap (高德地图)** place pins, walking directions & crawl routes with automatic WGS-84 → GCJ-02 coordinate conversion.
- **Full-screen listing detail sheet & one-tap Reservations**: Hero photography, ranking/Google rating laurel box, interactive **"What they pour"** drink pills (tap any spirit to search), location mini-map (Google Maps for Singapore, Kuala Lumpur, Tokyo & Osaka; interactive OpenFreeMap mini-map for Shanghai), one-tap native **Google Maps** or **Amap (高德地图)** pins & walking navigation, tasting log, and a sticky bottom **Reserve** + **Check in** bar. Tapping **Reserve** routes directly to the bar's verified online reservation page (TableCheck, Tabelog EN, SevenRooms, Chope, Inline, UMAI, FunNow, Eatigo, SAVOR JAPAN, etc.) — or opens a clean **Contact for Reservation** sheet with one-tap Call, Copy number, WhatsApp, WeChat ID, Instagram DM, Email, and opening hours.
- **City-Aware Bar Passport & Crawl Planner**: Track your progress per destination in Passport, build custom or curated multi-stop bar crawls with shortest-walk optimization (21 curated walkable routes across 5 cities), and export to `.kml`, CSV, or JSON backup from Settings.

## Installing on Your iPhone (PWA)

Because iOS Safari requires **HTTPS** to install a Progressive Web App on your Home Screen:

1. Open the live site (`https://howowi.github.io/sg-cocktail-tracker/`) in **Safari** on your iPhone.
2. Tap the **Share** button (square with upward arrow) → **Add to Home Screen** → **Add**.
3. Launch **SG 50 Bars** from your Home Screen — it opens full-screen with a custom coral-crimson coupe app icon, iOS safe-area bottom tab bar, and offline caching via `sw.js`.

## Project Files
- `index.html` — iOS PWA shell, Country Flag Switcher, Alcohol Search, Reservation Contact & Filter sheets, and map overlay controls
- `manifest.webmanifest` — Standalone PWA manifest + maskable/standard icons
- `sw.js` — Offline service worker caching app shell, city data modules, bar photographs, OneMap Singapore tiles, and OpenFreeMap/OSM resources
- `styles.css` — Airbnb-inspired responsive CSS
- `bars-data.js`, `bars-tokyo.js`, `bars-osaka.js` — Verified 2026 catalog of 282 bars (79 Singapore + 44 Kuala Lumpur + 41 Shanghai + 68 Tokyo + 50 Osaka) with country metadata, verified reservation links, contact details, and structured alcohol specialties
- `app.js` — Country switcher, Alcohol Search engine, Reservation routing & contact sheet, OneMap + OpenFreeMap map engines, Google Maps + Amap navigation, crawl optimizer, and KML/JSON/CSV exports
- `assets/photos/` — 282 verified real photographs of the actual Singapore, Kuala Lumpur, Shanghai, Tokyo, and Osaka bars
- `assets/icons/` — Full-bleed iPhone `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`, and `icon-maskable-512.png`
