# SG 50 — Singapore & Shanghai Cocktail Bar Guide (iPhone PWA)

An Airbnb-inspired Progressive Web App (PWA) to explore and track **120 curated top bars across Singapore and Shanghai** — defaulting to **Singapore (79 bars)** with a one-tap **Country Flag Switcher** in the top-right header to switch to **Shanghai, China (41 bars)**.

- **Singapore (79 bars)**: All **34 active bars** from [the50.com](https://www.the50.com/) (2026 World's 50 Best Bars, Asia's 50 Best Bars 1–100, and The 50 Discovery) **plus 45 verified Central Area bars rated above 4.5★ (`4.6★–5.0★`) on Google Maps**.
- **Shanghai (41 bars)**: All **10 active Shanghai bars** from [the50.com](https://www.the50.com/) (Asia's 50 Best Bars, World's 50 Best Bars, and 50 Best Discovery) **plus 31 verified Central Shanghai bars rated `4.6★–5.0★` & 2026 acclaimed venues** across the Former French Concession, Jing'an, Xintiandi & Fuxing Park, The Bund, and Lujiazui & West Bund.

## Design Highlights
- **Top-Right Country Flag Picker**: Crisp circular flag button in the top-right header (mobile & desktop), defaulting to **Singapore**, with a dropdown to switch cleanly between **Singapore** and **Shanghai, China** — dynamically updating listings, districts, Alcohol Search, Crawl presets, Passport progress, and the interactive map.
- **Alcohol Search (List & Map Synced)**: Tap the dedicated **Alcohol** button in the top bar (mobile & desktop) to search any drink or spirit (e.g., *champagne*, *Japanese whisky*, *baijiu*, *natural wine*, *mezcal*, *umeshu*, *negroni*) or pick from one-tap spirit chips. Results rank **"★ Specializes in..."** venues first followed by **"Also serves..."**, showing venue-specific pour notes on Explore cards, Map preview cards, and Detail sheets — with gold specialist markers synced directly onto the map.
- **Photo-first Airbnb layout**: Borderless rounded-2xl real bar photography cards (all **120 verified real venue photos**, zero AI-generated placeholders), top-left ranking & specialty ribbons, floating heart wishlist buttons, and clean typography.
- **Floating search pill & monochrome icon rail**: Filter instantly across *All bars*, *50 Best*, *4.6★+ Top*, *Speakeasy*, *Hotel bars*, *Ginza*, *Listening*, *Rooftop*, *Heritage*, *Sustainable*, and *World's Best*.
- **Full-screen interactive dual free map**: Floating dark **Show map** pill toggles a 100% free, zero-API-key interactive map via Leaflet with **Default / Night** mode, live **GPS blue-dot** location, and toggleable overlays for **Crawl route**, **♥ Wishlist**, **✓ Visited**, and active **Alcohol Search** filtering:
  - **Singapore**: Official **OneMap Singapore (SLA)** raster tiles.
  - **Shanghai**: **OpenFreeMap** vector tiles via MapLibre GL (`liberty` + `dark` styles, bilingual English + Chinese labels, WGS-84 accurate) with automatic fallback to OpenStreetMap Standard tiles on non-WebGL browsers. Place pins, walking directions, and bar crawl routes open natively in **Amap (高德地图)** with automatic WGS-84 → GCJ-02 coordinate conversion.
- **Full-screen listing detail sheet & one-tap Reservations**: Hero photography, ranking/Google rating laurel box, interactive **"What they pour"** drink pills (tap any spirit to search), location mini-map (Google Maps for Singapore; interactive OpenFreeMap mini-map for Shanghai), one-tap native **Google Maps** (Singapore) or **Amap / 高德地图** (Shanghai) pins & walking navigation, tasting log, and a sticky bottom **Reserve** + **Check in** bar. Tapping **Reserve** routes directly to the bar's verified online reservation page (SevenRooms, Chope, Inline, OpenTable, TableCheck, Oddle, Bistrochat, Shangri-La, MGM, etc.) — or opens a clean **Contact for Reservation** sheet with one-tap Call, Copy number, Copy WeChat ID, WhatsApp, Instagram DM, Email, and opening hours.
- **City-Aware Bar Passport & Crawl Planner**: Track your progress per destination in Passport, build custom or curated multi-stop bar crawls with shortest-walk optimization (4 curated routes per city, plus leg-by-leg Amap / Google Maps walking links), and export to `.kml`, CSV, or JSON backup from Settings.

## Installing on Your iPhone (PWA)

Because iOS Safari requires **HTTPS** to install a Progressive Web App on your Home Screen:

1. Open the live site (`https://howowi.github.io/sg-cocktail-tracker/`) in **Safari** on your iPhone.
2. Tap the **Share** button (square with upward arrow) → **Add to Home Screen** → **Add**.
3. Launch **SG 50 Bars** from your Home Screen — it opens full-screen with a custom coral-crimson coupe app icon, iOS safe-area bottom tab bar, and offline caching via `sw.js`.

## Project Files
- `index.html` — iOS PWA shell, Country Flag Switcher, Alcohol Search, Reservation Contact & Filter sheets, and map overlay controls
- `manifest.webmanifest` — Standalone PWA manifest + maskable/standard icons
- `sw.js` — Offline service worker caching app shell, bar photographs, OneMap Singapore tiles, and OpenFreeMap/OSM resources
- `styles.css` — Airbnb-inspired responsive CSS
- `bars-data.js` — Verified 2026 catalog of 120 bars (79 Singapore + 41 Shanghai) with country metadata, verified reservation links, contact details (including WeChat IDs), and structured alcohol specialties
- `app.js` — Country switcher, Alcohol Search engine, Reservation routing & contact sheet, OneMap Singapore + OpenFreeMap Shanghai dual map engine, crawl optimizer, and KML/JSON/CSV exports
- `assets/photos/` — 120 verified real photographs of the actual Singapore and Shanghai bars
- `assets/icons/` — Full-bleed iPhone `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`, and `icon-maskable-512.png`
