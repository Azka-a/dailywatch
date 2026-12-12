# Daily Watch — Landing Page

Landing page responsif untuk **Daily Watch (Every Second Counts)** bergaya modern editorial e-commerce (inspirasi layout FORZIVA) yang fleksibel di desktop, tablet, dan mobile.

## Fitur Utama
- **Header & Live Search**: Navigasi sticky dengan pencarian koleksi real-time, filter favorit (wishlist tersimpan di `localStorage`), dan drawer responsif untuk mobile/tablet.
- **Full-Bleed Editorial Hero Slider**: 3 slide koleksi utama dengan kontrol prev/next, indikator dots, dan auto-advance.
- **Product Showcase & Quick Order**: Carousel/grid interaktif untuk seluruh 11 koleksi jam tangan Daily Watch, filter kategori (`Chrono`, `Square`, `Edisi`, `Favorit`), dan modal detail + tombol order ke TikTok & WhatsApp.
- **Bento Grid & Mix & Match Interaktif**: Kartu Bento kategori dan pemilih 11 gaya jam tangan dengan pratinjau langsung.
- **About & Cara Memesan**: Akordeon keunggulan Daily Watch serta 4 langkah pemesanan ke TikTok (`@dailyy.watchh`), Instagram (`@thedailywatch_`), dan WhatsApp (`0882-2582-7454`).

## Struktur File
- `index.html` — Markup landing page semantik & responsif
- `styles.css` — Desain sistem (palette alabaster `#F4F3EF`, ink `#111111`, aksen `#FA5A2A`) dan breakpoint multi-platform
- `app.js` — Interaktivitas slider, filter/pencarian, wishlist, Mix & Match, akordeon, dan modal order
- `assets/images/` — Aset foto produk dan logo resmi Daily Watch
- `vercel.json` — Konfigurasi static hosting Vercel
