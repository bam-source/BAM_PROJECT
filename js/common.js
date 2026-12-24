// ============================================================
// COMMON.JS — Fungsi Bersama (Shared) untuk Semua Halaman
// Berisi: navbar, modal, testimoni, utility
// Dipakai oleh homepage & semua halaman project.
// ============================================================

(function () {
  "use strict";

  const config = window.BAM_CONFIG;

  // ============================================================
  // UTILITY
  // ============================================================

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function hasVideoValue(value) {
    const text = String(value ?? "").trim();
    return Boolean(text && text !== "-");
  }

  function getYoutubeIdFromUrl(url) {
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }
    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const queryId = url.searchParams.get("v");
      if (queryId) return queryId;
      const parts = url.pathname.split("/").filter(Boolean);
      const marker = parts.findIndex(part => ["embed", "shorts", "live"].includes(part));
      if (marker >= 0 && parts[marker + 1]) return parts[marker + 1];
    }
    return "";
  }

  function getVideoPlatform(url) {
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be" || host.includes("youtube.com") || host.includes("youtube-nocookie.com")) return "youtube";
    if (host.includes("tiktok.com")) return "tiktok";
    if (host.includes("instagram.com")) return "instagram";
    return "link";
  }

  function videoIcon(platform) {
    if (platform === "youtube")    return "fa-brands fa-youtube";
    if (platform === "tiktok")     return "fa-brands fa-tiktok";
    if (platform === "instagram")  return "fa-brands fa-instagram";
    return "fa-solid fa-play";
  }

  function normalizeVideo(value) {
    if (!hasVideoValue(value)) return null;
    const raw = String(value).trim();
    const withProtocol = raw.startsWith("www.") ? `https://${raw}` : raw;
    const knownHostWithoutProtocol = /^(youtube\.com|youtu\.be|tiktok\.com|instagram\.com)\//i.test(withProtocol);
    const candidate = knownHostWithoutProtocol ? `https://${withProtocol}` : withProtocol;

    if (/^https?:\/\//i.test(candidate)) {
      try {
        const parsed = new URL(candidate);
        if (!["http:", "https:"].includes(parsed.protocol)) return null;
        const platform = getVideoPlatform(parsed);
        const youtubeId = getYoutubeIdFromUrl(parsed);
        return { raw, url: parsed.href, platform, youtubeId, icon: videoIcon(platform) };
      } catch { return null; }
    }

    if (!/^[A-Za-z0-9_-]{6,}$/.test(raw)) return null;
    return {
      raw, url: `https://youtube.com/watch?v=${raw}`,
      platform: "youtube", youtubeId: raw, icon: videoIcon("youtube")
    };
  }

  function isValidVideoId(videoId) {
    return Boolean(normalizeVideo(videoId));
  }

  function videoThumb(source, fallback = "") {
    const video = normalizeVideo(source);
    if (video?.youtubeId) return `https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`;
    return fallback || config.brand.logo || "";
  }

  function youtubeThumb(videoId, fallback = "") {
    return videoThumb(videoId, fallback);
  }

  // ============================================================
  // JSON LOADER — dukung komentar `//` & `/* */` sebagai pembatas section
  // ============================================================

  function stripJsonComments(text) {
    let out = "";
    let inString = false;
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      if (inString) {
        out += ch;
        if (ch === "\\") { out += text[i + 1] || ""; i += 2; continue; }
        if (ch === '"') inString = false;
        i++;
        continue;
      }
      if (ch === '"') { inString = true; out += ch; i++; continue; }
      if (ch === "/" && text[i + 1] === "/") {
        while (i < text.length && text[i] !== "\n") i++;
        continue;
      }
      if (ch === "/" && text[i + 1] === "*") {
        i += 2;
        while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i++;
        i += 2;
        continue;
      }
      out += ch;
      i++;
    }
    return out;
  }

  async function loadJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} (${url})`);
    return JSON.parse(stripJsonComments(await res.text()));
  }

  // ============================================================
  // PROJECTS — Baca daftar project dari /projects.json
  // ============================================================

  let _cachedProjects = null;

  /**
   * getCategories() — Mengambil daftar project dari /projects.json
   * Hasil di-cache setelah fetch pertama.
   * @returns {Promise<Array>} Array of project objects
   */
  async function getCategories() {
    if (_cachedProjects) return _cachedProjects;
    try {
      const res = await fetch("/config/categories.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      _cachedProjects = list.filter(p => p.id);
      return _cachedProjects;
    } catch (err) {
      console.warn("Gagal load /config/categories.json, mencoba fallback:", err);
      try {
        const res = await fetch("/projects.json");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const list = await res.json();
        _cachedProjects = list.filter(p => p.id);
        return _cachedProjects;
      } catch (err2) {
        console.error("Gagal total memuat kategori:", err2);
        return [];
      }
    }
  }

  function initCommon() {
    renderNav();
    renderGlobalModals();
    bindCommonEvents();
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  
  
  function renderSocialPills() {}
function renderNav() {
    const nav = document.getElementById("site-nav");
    if (!nav) return;
    nav.innerHTML = `
      <div class="nav-container">
        <a class="nav-logo" href="/index.html">
          <img src="${config.brand.logo}" alt="Logo">
          <span class="logo-text">${config.brand.name}</span>
        </a>
        <div class="nav-links">
          <a class="btn-primary" href="#produk">Produk</a>
        </div>
        <button class="nav-menu-btn" type="button" aria-label="Menu" onclick="document.querySelector('.nav-links').classList.toggle('is-open')">
          <i class="fa-solid fa-bars"></i>
        </button>
      </div>`;
  }

  function renderGlobalModals() {}
  function bindCommonEvents() {
    document.querySelectorAll("[data-open-contact]").forEach(btn => {
      btn.addEventListener("click", openContact);
    });
  }
  async function renderTestimonials() {
    const el = document.getElementById("testi-scroll-container");
    if (!el) return;
    try {
      const list = await loadJson("/testi/images.json");
      el.innerHTML = list.map(f => `
        <div class="testi-card">
          <img src="/testi/${encodeURIComponent(f)}" alt="Testimoni" loading="lazy" decoding="async">
          <div class="testi-overlay"></div>
        </div>`).join("");
    } catch (err) {
      console.warn("Gagal render testimoni:", err);
    }
  }
  function openContact() {
    const url = config.social?.whatsapp;
    if (url) {
      window.open(url, "_blank");
    } else {
      alert("Silakan hubungi admin via WhatsApp yang tertera di bawah.");
    }
  }
  function closeContact() {}
  function goTo(id) { window.location.hash = id; }

window.BAM = {
    config,
    escapeHtml,
    isValidVideoId,
    normalizeVideo,
    videoThumb,
    youtubeThumb,
    getCategories,       // async — returns Promise
    loadJson,
    renderNav,
    renderSocialPills,
    renderTestimonials,
    initCommon,
    openContact,
    closeContact,
    goTo
  };
})();
