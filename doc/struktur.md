# 📁 Struktur Folder Web

Semua produk tampil di satu homepage (`index.html`) dan dibuka lewat modal shared (`product-modal.js`).

```
.
├── data/                           # ⭐ SEMUA PRODUK DI SINI (1 folder = 1 kategori)
│   ├── macro-game/
│   │   ├── produk.json             # Daftar produk kategori (urutan = urutan tampil)
│   │   └── produk/
│   │       ├── delta-force-software/
│   │       │   ├── product.json    # Data produk + asset dalam folder yang sama
│   │       │   ├── cover.jpg
│   │       │   └── p1.jpg
│   │       └── pubg-software/
│   │           ├── product.json
│   │           └── cover.jpg
│   └── translation-game/
│       ├── produk.json
│       └── produk/
│           ├── sos-gb-subtitle/    (product.json + cover.jpg)
│           ├── watch-dogs-subtitle/
│           ├── mytimeatportia-subtitle/   (cover.jpg + myptr_1..9.png)
│           ├── cities-skylines-subtitle/
│           ├── it-takes-two-subtitle/
│           └── Harvestmoon-LOH-subtitle/  (cover.jpg + 1..4.jpg)
├── config/
│   ├── categories.json             # Registry kategori (id, nama, label, ikon)
│   └── social.json                 # ⭐ SEMUA LINK SOSIAL/KONTAK (WA, Discord, TikTok, YouTube)
├── testi/                         # Gambar testimoni + images.json (dulu assets/testi)
├── css/
│   └── style.css                   # Style utama (Neo-Brutalism)
├── js/
│   ├── site-config.js              # Konfigurasi brand/nav/layout (bukan link sosial)
│   ├── common.js                   # Helper umum (loadJson, video, testimoni)
│   ├── product-modal.js            # Modal detail produk + preview & lightbox
│   └── home.js                     # Render homepage (grid produk per kategori)
├── doc/                            # Dokumentasi proyek
├── index.html                      # Halaman utama (hero + katalog per kategori)
└── CNAME                           # Domain custom (bamdigital.web.id)
```

## Cara Menambah Produk
1. Buat folder baru: `data/<kategori>/produk/<nama-produk>/`
2. Taruh `product.json` + semua gambar/asset di folder itu (path relatif `./cover.jpg`).
3. Daftarkan nama folder di `data/<kategori>/produk.json` (array `produk`).
4. Selesai — website otomatis menampilkan.

## Cara Mengatur Posisi Card (Kolom & Baris)
Di `product.json` tambahkan field opsional:
- `"kolom": N` — pin produk ke kolom ke-N (1, 2, 3, dst).
- `"baris": M` — pin produk ke baris ke-M dalam kolomnya.

Tidak ada batasan jumlah kolom — produk baru otomatis membuat kolom baru
(scroll ke samping). Tanpa field ini, posisi otomatis berurutan.
Jumlah baris default per kolom diatur di `js/site-config.js` → `productLayout.rowsPerColumn`.

## Cara Ganti Link Sosial Media
Edit `config/social.json` saja — satu tempat untuk WhatsApp, Discord, TikTok, YouTube.

## Aturan product.json
- Format JSON valid (komentar `//` dan `/* */` diperbolehkan via loadJson).
- `image` & preview image pakai file lokal relatif `./cover.jpg` (tidak hotlink).
- Preview video cukup isi URL TikTok/YouTube atau ID YouTube.
- Jangan sisakan entry preview kosong (`src: ""`).
- `name` bisa pakai `\n` untuk ganti baris manual (max 3 baris di card, modal full).
- Field opsional: `kolom` (posisi kolom), `baris` (posisi baris), `labelTopLeft`, `labelBottomRight`, `status`.
