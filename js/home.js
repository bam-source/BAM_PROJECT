// ============================================================
// HOME.JS — Logic Khusus Halaman Utama
// Render: hero, semua produk per kategori, testimoni
// Detail produk dibuka lewat modal (product-modal.js)
// ============================================================


  let groups = [];

  // ============================================================
  // HERO
  // ============================================================

  async function renderUpdates() {
    const el = document.getElementById("updates-list");
    if (!el) return;
    try {
      const list = await window.BAM.loadJson("/config/updates.json");
      const items = Array.isArray(list) ? list : [];
      el.innerHTML = items.length
        ? items.slice(0, 6).map(u => `
          <div class="update-item">
            <div class="update-date">${window.BAM.escapeHtml(u.tanggal || "")}</div>
            <div class="update-title">${window.BAM.escapeHtml(u.judul || "")}</div>
            ${u.isi ? `<div class="update-body">${window.BAM.escapeHtml(u.isi)}</div>` : ""}
          </div>`).join("")
        : '<div class="update-empty">Belum ada update.</div>';
    } catch (err) {
      console.warn("Gagal load config/updates.json:", err);
      el.innerHTML = '<div class="update-empty">Belum ada update.</div>';
    }
  }

  function renderHero() {
    // Clean hero background without random floating characters (anti-slop recommendation 1)
    const sides = ["hero-deco-left", "hero-deco-right"];
    sides.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = "";
    });
  }

  // ============================================================
  // PRODUK — semua produk dari semua project, dikelompokkan per kategori
  // ============================================================

  function dirOf(path) {
    const clean = String(path || "").split("?")[0];
    return clean.replace(/\/[^/]*$/, "");
  }

  function optimizeThumb(src) {
    if (!src) return "";
    if (!/^https?:\/\//i.test(src)) return src;
    if (/img\.youtube\.com/i.test(src)) return src;
    return "https://images.weserv.nl/?url=" + encodeURIComponent(src) + "&w=800&h=600&fit=cover";
  }

  function productThumb(product, data) {
    if (data?.productThumbnail === "image") return optimizeThumb(product.image);
    const firstVideo = (product.previews || []).find(item => item.type !== "image") || (product.videos || [])[0];
    return optimizeThumb(window.BAM.videoThumb(firstVideo?.src, product.image));
  }

  function resolveLocalPaths(product, dir) {
    if (product.image && product.image.startsWith("./")) {
      product.image = `${dir}/${product.image.substring(2)}`;
    }
    (product.previews || []).forEach(preview => {
      if (preview.type === "image" && preview.src && preview.src.startsWith("./")) {
        preview.src = `${dir}/${preview.src.substring(2)}`;
      }
    });
    return product;
  }

  async function loadCategory(project) {
    const cid = project.id;
    const data = { productThumbnail: "image" };
    try {
      // Struktur: data/<kategori>/produk.json (daftar) + data/<kategori>/produk/<nama>/product.json + asset
      const index = await window.BAM.loadJson(`/data/${cid}/produk.json`);
      const names = Array.isArray(index?.produk) ? index.produk : [];
      const products = (await Promise.all(names.map(name => {
        const dir = `/data/${cid}/produk/${encodeURIComponent(name)}`;
        return window.BAM.loadJson(`${dir}/product.json`)
          .then(p => resolveLocalPaths(p, dir))
          .catch(err => { console.warn(`Gagal load produk ${cid}/${name}:`, err); return null; });
      }))).filter(Boolean);
      // "kolom" di product.json = posisi kolom (1, 2, 3...). Tanpa field ini = urut otomatis di akhir.
      products.sort((a, b) => (Number(a.kolom) || Infinity) - (Number(b.kolom) || Infinity));
      return { ...project, products, data };
    } catch (err) {
      console.warn(`Gagal load kategori ${cid}:`, err);
      return { ...project, products: [], data };
    }
  }
  
  function renderProductCard(group, groupIndex, product, productIndex) {
    const label = product.name;
    // Config posisi di product.json: "kolom": N (grid-column), "baris": M (grid-row).
    // Tanpa field = posisi otomatis (mengalir ke bawah, lalu kolom berikutnya).
    const pos = [];
    if (Number(product.kolom) >= 1) pos.push(`grid-column:${Math.floor(Number(product.kolom))}`);
    if (Number(product.baris) >= 1) pos.push(`grid-row:${Math.floor(Number(product.baris))}`);
    const colStyle = pos.length ? ` style="${pos.join(";")}"` : "";
    return `
      <button class="product-card" type="button" data-group="${groupIndex}" data-product="${productIndex}"${colStyle}>
        <div class="product-media">
          <img src="${window.BAM.escapeHtml(productThumb(product, group.data))}" alt="${window.BAM.escapeHtml(label)}" loading="lazy" decoding="async">
          ${product.labelTopLeft ? `<span class="product-label tl">${window.BAM.escapeHtml(product.labelTopLeft)}</span>` : ""}
          ${product.labelBottomRight ? `<span class="product-label br">${window.BAM.escapeHtml(product.labelBottomRight)}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-title">${window.BAM.escapeHtml(label).replace(/\n/g, "<br>")}</div>
          <div class="product-subtitle">${window.BAM.escapeHtml(product.subtitle || product.tag || "")}</div>
          <div class="product-foot">
            <span class="product-price">${window.BAM.escapeHtml(product.price && product.price !== "-" ? product.price : "Info")}</span>
            <span class="product-link">Detail <i class="fa-solid fa-chevron-right"></i></span>
          </div>
        </div>
      </button>`;
  }

  function renderProductGroups(list) {
    const target = document.getElementById("product-groups");
    if (!target) return;
    target.innerHTML = list
      .filter(group => group.products.length)
      .map((group, groupIndex) => `
        <div class="home-cat-block">
          <div class="home-cat-head">
            <h2 class="home-cat-title">${window.BAM.escapeHtml(group.name)}</h2>
            <span class="home-cat-count">${group.products.length} Produk</span>
          </div>
          <div class="product-grid product-grid--compact">
            ${group.products.map((product, productIndex) => renderProductCard(group, groupIndex, product, productIndex)).join("")}
          </div>
          <div class="cat-scroll-hint" hidden><i class="fa-solid fa-arrows-left-right"></i> Geser ke samping untuk melihat produk lain</div>
        </div>`)
      .join("");
    updateScrollHints();
  }

  // Tampilkan hint hanya jika grid benar-benar bisa di-scroll ke samping
  function updateScrollHints() {
    document.querySelectorAll(".home-cat-block").forEach(block => {
      const grid = block.querySelector(".product-grid");
      const hint = block.querySelector(".cat-scroll-hint");
      if (!grid || !hint) return;
      hint.hidden = !(grid.scrollWidth > grid.clientWidth + 1);
    });
  }
  window.addEventListener("resize", updateScrollHints);

  function bindProductEvents() {
    document.addEventListener("click", event => {
      const card = event.target.closest("[data-group][data-product]");
      if (!card) return;
      const group = groups[Number(card.dataset.group)];
      const product = group?.products[Number(card.dataset.product)];
      if (product) window.BAM.openProduct(product, group.name);
    });
  }

  // ============================================================
  // CTA — render tombol & sosial dari config
  // ============================================================

  function renderCTA() {
    const whatsapp = document.getElementById("cta-whatsapp");
    if (whatsapp) {
      const url = window.BAM.config.social?.whatsapp;
      if (url) whatsapp.href = url;
    }
    const container = document.getElementById("cta-socials");
    if (!container) return;
    const links = (window.BAM.config.socialLinks || []).filter(item => item.id !== 'whatsapp');
    container.innerHTML = links.map(item => {
      const url = window.BAM.config.social?.[item.id];
      if (!url) return "";
      return `<a class="social-pill" href="${window.BAM.escapeHtml(url)}" target="_blank" rel="noopener" aria-label="${window.BAM.escapeHtml(item.label)}">
        <i class="fa-brands ${item.icon}" style="color:${item.color};"></i> ${window.BAM.escapeHtml(item.label)}
      </a>`;
    }).join("");
  }

  // ============================================================
  // INIT
  // ============================================================

  async function initHome() {
    // Ambil daftar project dari /projects.json (via common.js)
    const projects = await window.BAM.getCategories();

    // Render komponen
    try { window.BAM.initCommon(); } catch (err) { console.warn("initCommon gagal:", err); }

    // Terapkan konfigurasi layout produk (jumlah baris per kolom) dari site-config.js
    const layout = window.BAM.config?.productLayout?.rowsPerColumn;
    if (layout) {
      const root = document.documentElement.style;
      if (layout.mobile) root.setProperty("--grid-rows-mobile", layout.mobile);
      if (layout.desktop) root.setProperty("--grid-rows-desktop", layout.desktop);
    }

    // Muat semua link sosial/kontak dari config/social.json (satu tempat edit)
    try {
      const social = await window.BAM.loadJson("/config/social.json");
      if (!window.BAM.config.social) window.BAM.config.social = {};
      Object.assign(window.BAM.config.social, social);
    } catch (err) {
      console.warn("Gagal load config/social.json:", err);
    }

    renderHero();
    renderUpdates();
    renderCTA();
    bindProductEvents();

    groups = (await Promise.all(projects.map(project => loadCategory(project).catch(err => {
      console.warn(`Gagal memuat kategori ${project.id}:`, err);
      return null;
    })))).filter(Boolean);
    renderProductGroups(groups);

    // Update stats otomatis
    const totalCategories = groups.length;
    const totalProducts = groups.reduce((acc, g) => acc + g.products.length, 0);
    const catEl = document.getElementById("stat-categories");
    const prodEl = document.getElementById("stat-products");
    if (catEl) catEl.textContent = totalCategories;
    if (prodEl) prodEl.textContent = totalProducts + "+";

    await window.BAM.renderTestimonials();
  }

  window.addEventListener("DOMContentLoaded", initHome);
