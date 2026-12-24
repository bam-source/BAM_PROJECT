# 📄 Changelog & Dokumentasi Update Proyek

## Update Terbaru (Desember 2026)
R2. **Grid Preview Thumbnail — Max 5 Per Baris**:
   - Strip thumbnail di modal preview: flex + scroll horizontal → CSS Grid `repeat(5, minmax(0, 72px))`, center, wrap otomatis ke baris baru (max 5 per baris).
   - Scroll horizontal dihapus (`overflow-x` + rule scrollbar dibuang); thumb `width: 100%` (dulu fixed 72px) supaya kolom bisa nyusut di layar sempit tanpa overflow.
   - Verifikasi: produk 9 preview (mytimeatportia) → baris 1 = 5 thumb, baris 2 = 4 thumb, computed `grid-template-columns: 72px ×5`, tanpa scrollbar.
   - Cache buster: `style.css?v=38`.

Q. **Rapih Hero + CTA + Stats (sesi 20 Des)**:
   - Tombol social (Discord/TikTok/YouTube) sekarang sejajar satu baris dengan tombol WhatsApp di section CTA (masuk ke `.cta-actions`, bukan baris terpisah).
   - Background card stat "4.9★ Rating" disamakan dengan "Total Pembeli" & "Respon Cepat" (`--card-2` → `--card`, ketiganya putih; border aksen per card tetap).
   - Panel "Informasi Update" digeser ~100px ke kiri: blok hero+panel dipersempit max-width 1000px → 800px, komposisi hero-kiri + panel-kanan lebih center (midpoint komposisi 736 vs center halaman 720).
   - Verifikasi: computed bg ketiga stat card identik `rgb(255,255,255)`; judul hero tetap 1 baris; mobile stack tetap center.
   - Cache buster: `style.css?v=37`.

R. **Jarak Card Produk Direnggangkan**:
   - Gap grid produk 8px → 16px (desktop & mobile) — card gak rapat lagi.
   - Cache buster: `style.css?v=36`.

S. **Panel Informasi Update (Hero Split)**:
   - Hero jadi 2 kolom: konten hero kiri, panel "Informasi Update" kanan (340px), rata tengah vertikal; mobile stack ke bawah.
   - Sumber manual: `config/updates.json` — array {tanggal, judul, isi}. Max 6 entri tampil, scroll internal.
   - Styling neo-brutalist light: card putih, border hitam, header kuning, item rounded dengan shadow-sm.
   - Alignment: hero + panel Update = satu blok max-width 1000px di-center halaman (hero kiri, panel kanan berdampingan); mobile stack.
   - Cache buster: `style.css?v=35`, `home.js?v=10`.

T. **Fix Celah Cover Produk (Judul 1 vs 2 Baris)**:
   - Card lebih pendek dalam satu baris grid ikut ketarik tinggi → sisa ruang ngambang jadi celah di cover.
   - Fix: `.product-card` flex column + `.product-media` `flex: 1 1 auto` — ruang ekstra diserap cover gambar (object-fit cover), gak ada celah media/body maupun bawah card.
   - Verifikasi terukur: `gapMediaBody: 0`, `gapBottom: 2` (border saja).
   - Cache buster: `style.css?v=32`.

U. **Light Neo-Brutalism — Seluruh Website (Cream)**:
   - Palet di-invert: bg cream `#FAF5EC`, card putih, teks `#111827`, border solid hitam, shadow hard offset (6px/3px/2px) — classic neo-brutalism terang.
   - Aksen: kuning `#FFD23F`, coral, mint gelap, navy. `--yellow` lama (biru langit) diganti kuning asli.
   - Overlay gelap `.hero-deco` (rgba 10,10,10,.25 full-screen) → transparan — penyebab background tadi abu.
   - Badge produk (labelBottomRight) hitam → putih+teks hitam; 15 nilai white-alpha → dark-alpha.
   - Modal: judul/metaValue putih → `var(--ink)`; eyebrow kuning → hitam; chip tersedia/proses pakai teks gelap (kontras AA di bg terang).
   - Cache buster: `style.css?v=31`.

V. **Soft Brutalism — Modal Preview Dilembutkan**:
   - Sudut modal dibulatkan (14-20px), elemen interaktif (close, nav, badge, thumb, chip, price box, CTA) rounded 10px — shape language konsisten tapi gak kaku.
   - Animasi buka halus: overlay fade + modal slide-up scale (cubic-bezier), hormati `prefers-reduced-motion`.
   - Shadow dilembutkan (8px 8px 0, alpha 0.55), spacing content dilebarkan (24px).
   - Bottom sheet mobile: sudut atas rounded 16px.
   - Split-screen desktop dipertahankan (pilihan user).
   - Cache buster: `style.css?v=30`.

W. **Cleanup Modal Preview Produk (Neo-Brutalist)**:
   - Tombol close: bulat → kotak square (border hitam, bg coral), konsisten shape language; 2 blok override disatukan.
   - Badge "GAMBAR"/video di tengah gambar → dipindah ke pojok kiri-atas (gak nimpa subjek).
   - Sudut modal mobile: rounded 16px → 0 (neo-brutalist).
   - CTA WhatsApp mobile: sticky di bawah + safe-area inset — gak kepotong viewport.
   - Price box mobile: padding dikurangi. Eyebrow kategori: jarak ke judul dibesarkan (12px).
   - Cache buster: `style.css?v=29`.

X. **Judul Card Produk Center + Tinggi Card Rata**:
   - Judul produk di-center (`text-align: center`); subtitle/harga/link tetap di posisi lama.
   - Tinggi card dalam satu baris grid otomatis rata (grid stretch) — judul multi-baris tidak menggeser card lain; gambar tetap sejajar.
   - Cache buster: `style.css?v=28`.

Y. **Custom Baris Judul Produk**:
   - `name` di `product.json` bisa mengandung `\n` untuk ganti baris manual (max 3 baris di card, clamp 3).
   - Modal detail juga menghormati `\n` (`white-space: pre-line` pada `.modal-title`).
   - Cache buster: `style.css?v=27`, `home.js?v=9`.

Z. **Hint Scroll Kontras + Testi ke Root + Config Baris**:
   - Hint "scroll ke samping" sekarang high-contrast (bg kuning, teks hitam, border 2px hitam + shadow) dan lebarnya fixed mengikuti lebar grid produk.
   - `assets/testi/` dipindah ke root `testi/`; folder `assets/` dihapus. Referensi `common.js` & `site-config.js` ikut diupdate. 4 entry gambar rusak dibuang dari `images.json` (211→207).
   - `product.json` kini mendukung `"baris": M` (grid-row) selain `"kolom": N` (grid-column). Tidak ada batasan jumlah kolom ke samping.
   - Kontras teks card produk: subtitle dinaikkan dari `--dim` (#6B7280) ke `--muted` (#9CA3AF); judul tetap putih, harga badge kuning/hitam.
   - Field `image` mati di `categories.json` dihapus (file GK_* tidak pernah ada).
   - Cache buster: `style.css?v=26`, `site-config.js?v=9`, `common.js?v=7`, `home.js?v=8`.

A. **Restrukturisasi Data + Konfigurasi Kolom**:
   - Semua produk pindah ke `data/<kategori>/produk/<nama>/` (1 folder kategori = folder produk mandiri berisi `product.json` + asset).
   - `config/products.json` & `assets/products/` dihapus (digantikan struktur `data/`).
   - Field `"kolom": N` di `product.json` = pin produk ke kolom N. Tanpa field = auto-urut.
   - Link sosial/kontak dipindah ke `config/social.json` (satu tempat edit). `site-config.js` hanya fallback.
   - `js/site-config.js` → `productLayout.rowsPerColumn` mengatur jumlah card per kolom (mobile/desktop).
   - Cache buster: `site-config.js?v=8`, `home.js?v=7`.

0. **Rapikan Preview Semua Produk**:
   - Semua `product.json` divalidasi ulang (JSON valid, komentar dihapus) dan entry preview kosong dibuang.
   - Deskripsi + subtitle ringkas diisi untuk 10 produk (sebelumnya kosong/`-`).
   - Semua cover & gambar preview diunduh lokal ke `products/<id>/img/` (tidak lagi hotlink Pinterest/Bing/cdn).
   - Modal produk menampilkan deskripsi singkat di bawah judul; grid kolom diperbaiki (`minmax(0, …)`) agar teks tidak terpotong; tombol close tidak menimpa judul; harga tidak wrap; scrollbar thumbnail disembunyikan.
   - Gambar preview di modal tidak lagi `loading="lazy"` agar selalu tampil saat modal dibuka.
   - Cache buster: `style.css?v=9`, `product-modal.js?v=7`.

1. **Homepage Grid Produk per Kategori**:
   - `index.html` kini menampilkan semua produk dari seluruh kategori dalam satu halaman (section `#product-groups`).
   - Setiap kategori dirender secara vertikal dengan judul + jumlah produk + tombol "Buka Halaman" ke proyek.
   - Grid produk menggunakan `.product-grid--compact` (2–5 kolom responsif, card kecil 1:1) untuk tampil ringkas.
   - Klik card produk membuka modal detail (`product-modal.js`) yang sama persis dengan modal di halaman project.
   - Modal di-share: `product-modal.js` baru, `category-page.js` dipangkas, `common.js` tambah `loadJson`.
   - Cache buster di `index.html` dinaikkan ke `?v=5`.
2. **Dokumentasi & Struktur** (perubahan sebelumnya):
1. **Penghapusan Produk Tidak Dipakai**: Menghapus `linknetvoucher` dan `freeslot1` dari `projects.json`. Katalog utama kini fokus ke 3 produk inti:
   - Macro Game
   - Translation Game
   - Template Hotspot MikroTik
2. **Penyempurnaan Tampilan (UI/UX)**:
   - Grid katalog produk diubah dari 5 kolom menjadi 3 kolom agar lebih luas dan proporsional.
   - Ukuran banner card produk diperbesar (`160px`) dengan ikon dan font judul yang lebih menonjol.
   - Animasi background angka/kode (matrix float) diperluas menjadi *full-screen* melingkupi seluruh halaman (`position: fixed; inset: 0;`).
   - Penyesuaian kontras dan kejelasan teks deskripsi produk dan subtext testimonial agar sangat jelas terbaca.
3. **Optimasi Asset & Git**:
   - Gambar testimoni disimpan lokal di `assets/testi/` (5 gambar) sehingga tidak bergantung pada GitHub API/CDN dan bebas lag.
   - `renderTestimonials` di `common.js` langsung merender daftar gambar lokal (tanpa placeholder Unsplash).
   - Cache buster `?v=3` dipasang di `index.html` untuk `config.js`, `common.js`, `home.js`.
