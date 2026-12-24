// ============================================================
// PRODUCT-MODAL.JS — Modal Detail Produk (Shared)
// Dipakai oleh homepage & semua halaman project.
// Pemakaian: window.BAM.openProduct(product, categoryName)
// ============================================================

(function () {
  "use strict";

  let previews = [];
  let previewIndex = 0;

  function esc(value) {
    return window.BAM.escapeHtml(value);
  }

  function productPrice(product) {
    if (!product.price || product.price === "-") return "Info";
    return product.price;
  }

  function getProductPreviews(product) {
    let raw = Array.isArray(product.previews)
      ? product.previews
      : (Array.isArray(product.videos) ? product.videos.map(item => ({ type: "video", ...item })) : []);
    // Saring: jangan tampilkan gambar cover di preview
    raw = raw.filter(item => item.src !== product.image);
    return raw.map((item, index) => {
      if (item.type === "image") {
        if (!item.src) return null;
        return { index, type: "image", src: item.src, label: item.label || "Preview" };
      }
      const video = window.BAM.normalizeVideo(item.src);
      if (!video) return null;
      return {
        index,
        type: "video",
        src: item.src,
        label: item.label || "Cek Video",
        video,
        thumbnail: window.BAM.videoThumb(item.src, item.thumbnail || product.image || window.BAM.config.brand.logo)
      };
    }).filter(Boolean);
  }

  // ── LIGHTBOX ──

  function ensurePreviewLightbox() {
    if (document.getElementById("preview-lightbox")) return;
    const lightbox = document.createElement("div");
    lightbox.id = "preview-lightbox";
    lightbox.className = "preview-lightbox";
    lightbox.innerHTML = `
      <button class="modal-close preview-lightbox-close" type="button" data-preview-lightbox-close aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
      <div id="preview-lightbox-media" class="preview-lightbox-media"></div>`;
    document.body.appendChild(lightbox);
  }

  function openMediaImage(src, alt = "") {
    const lightbox = document.getElementById("preview-lightbox");
    const media = document.getElementById("preview-lightbox-media");
    if (!lightbox || !media) return;
    media.innerHTML = `<img src="${esc(src)}" alt="${esc(alt)}">`;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closePreviewLightbox() {
    const lightbox = document.getElementById("preview-lightbox");
    if (!lightbox) return;
    lightbox.classList.remove("open");
    const media = document.getElementById("preview-lightbox-media");
    if (media) media.innerHTML = "";
    if (!document.querySelector(".modal-overlay.open")) {
      document.body.style.overflow = "";
    }
  }

  function showPreviewInLightbox(item) {
    if (item.type === "video" && item.video?.platform !== "youtube") {
      closePreviewLightbox();
      window.open(item.video.url, "_blank", "noopener");
      return;
    }
    if (item.type === "image") {
      openMediaImage(item.src, item.label);
      return;
    }
    const lightbox = document.getElementById("preview-lightbox");
    const media = document.getElementById("preview-lightbox-media");
    if (!lightbox || !media) return;
    media.innerHTML = `<iframe src="https://www.youtube.com/embed/${item.video.youtubeId}?autoplay=1&rel=0" title="${esc(item.label)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  // ── STAGE ──

  function renderPreviewStage() {
    const wrap = document.getElementById("preview-stage-wrap");
    if (!wrap) return;
    const item = previews[previewIndex];
    if (!item) {
      wrap.innerHTML = `
        <div class="preview-stage is-empty">
          <i class="fa-solid fa-clapperboard"></i>
          <strong>Preview Tambahan</strong>
          <span>Tersedia via WhatsApp</span>
        </div>`;
      return;
    }
    let typeBadge = "GAMBAR";
    if (item.type === "video") {
      typeBadge = item.video?.platform ? item.video.platform.toUpperCase() : "VIDEO";
    }

    const media = item.type === "image"
      ? `<img src="${esc(item.src)}" alt="${esc(item.label)}">
         <span class="preview-badge img-center">${esc(typeBadge)}</span>`
      : item.video?.platform === "youtube"
        ? `<img src="${esc(item.thumbnail)}" alt="${esc(item.label)}">
           <span class="preview-play" data-preview-play>
             <span class="preview-badge">${esc(typeBadge)}</span>
             <i class="fa-solid fa-circle-play"></i>
           </span>`
        : `<img src="${esc(item.thumbnail)}" alt="${esc(item.label)}">
           <span class="preview-play">
             <span class="preview-badge">${esc(typeBadge)}</span>
             <i class="fa-solid fa-circle-play"></i>
           </span>`;

    const nav = previews.length > 1
      ? `
        <button class="preview-nav prev" type="button" data-preview-prev aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
        <button class="preview-nav next" type="button" data-preview-next aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>`
      : "";

    const thumbStrip = previews.length > 1
      ? `<div class="preview-thumbs">
           ${previews.map((p, index) => `
             <button class="preview-thumb ${index === previewIndex ? 'active' : ''}" type="button" data-preview-index="${index}" title="${esc(p.label)}">
               <img src="${esc(p.type === 'image' ? p.src : p.thumbnail)}" alt="${esc(p.label)}">
               ${p.type === 'video' ? '<i class="fa-solid fa-play"></i>' : ''}
             </button>
           `).join("")}
         </div>`
      : "";

    wrap.innerHTML = `
      <div class="preview-stage" data-preview-zoom title="${esc(item.label)}">
        ${media}
        ${nav}
        <span class="preview-zoom-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
      </div>
      <div class="preview-label-bar">
        <span><i class="fa-solid fa-eye"></i> ${esc(item.label)}</span>
        ${previews.length > 1 ? `<span class="preview-count">${previewIndex + 1} / ${previews.length}</span>` : ""}
      </div>
      ${thumbStrip}`;
  }

  function playPreviewVideo() {
    const item = previews[previewIndex];
    if (!item || item.type !== "video" || !item.video?.youtubeId) return;
    const wrap = document.getElementById("preview-stage-wrap");
    const stage = wrap?.querySelector(".preview-stage");
    if (!stage || stage.querySelector("iframe")) return;
    stage.querySelectorAll("img, .preview-play, .preview-badge.img-center").forEach(node => node.remove());
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${item.video.youtubeId}?autoplay=1&rel=0`;
    iframe.title = item.label;
    iframe.frameBorder = "0";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    stage.appendChild(iframe);
  }

  function stepPreview(dir) {
    if (!previews.length) return;
    previewIndex = (previewIndex + dir + previews.length) % previews.length;
    if (document.getElementById("preview-lightbox")?.classList.contains("open")) {
      showPreviewInLightbox(previews[previewIndex]);
    } else {
      renderPreviewStage();
    }
  }

  // ── MODAL ──

  function renderProductLink(product) {
    const linkUrl = (product.link || "").trim();
    if (!/^https?:\/\//i.test(linkUrl)) return "";
    return `
      <a class="modal-link" href="${esc(linkUrl)}" target="_blank" rel="noopener">
        ${esc(product.linkText || "Klik Saya")} <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>`;
  }

  function ensureProductOverlay() {
    if (document.getElementById("product-modal-overlay")) return;
    const overlay = document.createElement("div");
    overlay.id = "product-modal-overlay";
    overlay.className = "modal-overlay";
    overlay.innerHTML = `<div id="product-modal" class="product-modal"></div>`;
    document.body.appendChild(overlay);
  }

  function openProduct(product, categoryName) {
    if (!product) return;
    ensureProductOverlay();
    ensurePreviewLightbox();
    const modal = document.getElementById("product-modal");
    if (!modal) return;
    const details = product.details?.length ? product.details : [product.description].filter(Boolean);
    const specs = product.specs || [];
    previews = getProductPreviews(product);
    previewIndex = 0;
    const statusChip = product.status === "soon"
      ? `<span class="chip chip-wip"><i class="fa-solid fa-clock"></i> Dalam Proses</span>`
      : `<span class="chip chip-ready"><i class="fa-solid fa-circle-check"></i> Tersedia</span>`;
    modal.innerHTML = `
      <button class="modal-close" type="button" data-close-product aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
      <div class="product-modal-media">
        <div id="preview-stage-wrap"></div>
      </div>
      <div class="product-modal-content">
        <div class="modal-head">
          <span class="modal-eyebrow">${esc(categoryName || "Produk")}</span>
          <h2 class="modal-title">${esc(product.name)}</h2>
          ${statusChip}
        </div>
        ${product.description && product.description.trim() && product.description.trim() !== "-" ? `<p class="modal-desc">${esc(product.description)}</p>` : ""}
        <div class="modal-price-box">
          <span class="modal-meta-label">Harga</span>
          <span class="modal-meta-value modal-price">${esc(productPrice(product))}</span>
        </div>
        ${details.length ? `
        <div class="modal-section">
          <span class="modal-section-label"><i class="fa-solid fa-list-check"></i> Detail</span>
          <ul class="modal-list">
            ${details.map(item => `<li><i class="fa-solid fa-check"></i><span>${esc(item)}</span></li>`).join("")}
          </ul>
        </div>` : ""}
        ${specs.length ? `
        <div class="modal-section">
          <span class="modal-section-label"><i class="fa-solid fa-star"></i> Spesifikasi</span>
          <ul class="modal-list">
            ${specs.map(item => `<li><i class="fa-solid fa-circle-check"></i><span>${esc(item)}</span></li>`).join("")}
          </ul>
        </div>` : ""}
        ${renderProductLink(product)}
        <div class="modal-actions">
          <a class="btn-primary" href="${esc(window.BAM.config.social?.whatsapp || "#")}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Chat WhatsApp</a>
        </div>
      </div>`;
    renderPreviewStage();
    document.getElementById("product-modal-overlay")?.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProduct() {
    closePreviewLightbox();
    document.getElementById("product-modal-overlay")?.classList.remove("open");
    previews = [];
    if (!document.querySelector(".modal-overlay.open")) {
      document.body.style.overflow = "";
    }
  }

  // ── EVENTS (sekali bind) ──

  let bound = false;
  function bindEvents() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", event => {
      if (event.target.closest("[data-close-product]")) { closeProduct(); return; }
      if (event.target.id === "product-modal-overlay") { closeProduct(); return; }
      if (event.target.closest("[data-preview-next]")) { stepPreview(1); return; }
      if (event.target.closest("[data-preview-prev]")) { stepPreview(-1); return; }
      if (event.target.closest("[data-preview-play]")) { playPreviewVideo(); return; }
      if (event.target.closest("[data-preview-zoom]")) {
        const item = previews[previewIndex];
        if (item) showPreviewInLightbox(item);
        return;
      }
      const thumb = event.target.closest("[data-preview-index]");
      if (thumb) {
        previewIndex = Number(thumb.dataset.previewIndex);
        renderPreviewStage();
        return;
      }
      if (event.target.closest("[data-preview-lightbox-close]")) { closePreviewLightbox(); return; }
      if (event.target.id === "preview-lightbox") { closePreviewLightbox(); return; }
      const video = event.target.closest("[data-video-url]");
      if (video) {
        const normalized = window.BAM.normalizeVideo(video.dataset.videoUrl);
        if (normalized) window.open(normalized.url, "_blank", "noopener");
        return;
      }
      const mediaImage = event.target.closest("[data-media-image]");
      if (mediaImage) { openMediaImage(mediaImage.dataset.mediaImage); return; }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closePreviewLightbox();
      }
      if (document.getElementById("product-modal-overlay")?.classList.contains("open")) {
        if (event.key === "ArrowLeft") { stepPreview(-1); event.preventDefault(); }
        if (event.key === "ArrowRight") { stepPreview(1); event.preventDefault(); }
      }
    });
  }

  bindEvents();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindEvents);
  }

  window.BAM = window.BAM || {};
  window.BAM.openProduct = openProduct;
  window.BAM.closeProduct = closeProduct;
})();
