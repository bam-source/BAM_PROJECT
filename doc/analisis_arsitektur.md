# 📊 Analisis Arsitektur BAM DIGITAL Web

## 1. Ringkasan Sistem
BAM DIGITAL Web adalah platform web statis (Single Page Application / Static Multi-page hybrid) berbasis Vanilla JavaScript, HTML5, dan CSS3 yang berfungsi sebagai katalog produk digital (Macro Game, Translation Game, Template Hotspot Mikrotik).

## 2. Struktur Komponen Inti
- **`index.html`**: Halaman utama (Homepage) yang merender hero section, daftar produk dari semua kategori (`product-groups`), dan footer kontak.
- **`config.js`**: Menyimpan konfigurasi global (`window.BAM_CONFIG`), termasuk link social media (WhatsApp, Discord, TikTok, YouTube), navigasi utama, dan referensi sumber testimoni GitHub.
- **`projects.json`**: Sumber data daftar proyek/produk digital utama yang dimuat secara asinkron (fetch) oleh script home.
- **`home.js`**: Logika homepage untuk memuat `projects.json` + `product.json` tiap kategori, merender grid produk per kategori (`product-groups`), lalu membuka modal detail produk dari `product-modal.js`.
- **`common.js`**: Modul helper global (navigasi dinamis, modal kontak, utilitas umum).
- **`category-page.js`**: Logika halaman sub-kategori/detail produk.
- **`style.css`**: Styling global (desain modern, responsif, dark/tech vibe).

## 3. Sub-Proyek di `/projects/`
1. **`macro-game`**: Produk makro/game control (`pubg-software`, `delta-force-software`), konfigurasi lokal `product.json`, `data.json`.
2. **`template-hotspot-mikrotik`**: Template login page Mikrotik (`neo-brutalism`, `neo-dark`), preview gambar, dan `product.json`.
3. **`translation-game`**: Mod terjemahan game bahasa Indonesia (`HarvestMoon-LOH`, `cities-skylines-subtitle`, `it-takes-two-subtitle`, `mytimeatportia-subtitle`, `sos-gb-subtitle`, `watch-dogs-subtitle`).

## 4. Cara Kerja & Alur Data
1. Browser membuka `index.html`.
2. `home.js` dijalankan, melakukan `fetch('/projects.json')`.
3. Daftar proyek dirender dinamis ke `#project-list`.
4. Navigasi atas digenerate otomatis dari `window.BAM_CONFIG.nav` oleh `common.js`.

## 5. Pengembangan Lokal
- Jalankan server lokal: `python3 -m http.server 8766 --bind 0.0.0.0` di root folder `/mnt/flashdisk/PROJECT/BAM_DIGITAL_Web`.
- Akses via browser: `http://<IP_STB>:8766`.
- Folder `testimoni/` dikecualikan saat commit/deploy ke GitHub karena ukuran aset gambar yang besar (>180MB).
