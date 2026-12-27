// Shared logic for every page: WhatsApp links (with email fallback), footer year, SEO tags.
(function () {
  const C = typeof MY_CONFIG !== "undefined" ? MY_CONFIG : {}; // const globals are not on window
  const brand = C.brand || "GRADE A DIGITAL";
  const ready = /^\d{10,15}$/.test(C.whatsapp || "");
  if (!ready) console.warn("[" + brand + "] Set a real WhatsApp number in config.js (digits only, with country code).");

  // Builds a WhatsApp link; falls back to email until a real number is set.
  function link(msg) {
    return ready
      ? "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg)
      : "mailto:" + (C.email || "") + "?subject=" + encodeURIComponent(brand + " enquiry") + "&body=" + encodeURIComponent(msg);
  }
  const base = "Hello,\nI need online document assistance from " + brand + ".\nService & details: ";
  window.DAD = {
    brand, link,
    ask: s => window.open(link("Hello,\nI need help from " + brand + ' related to "' + s + '".\nDetails: '), "_blank", "noopener")
  };

  // SEO: canonical + Open Graph built from the page's own title/description and its real address.
  function meta(attr, key, val) {
    let m = document.head.querySelector("meta[" + attr + '="' + key + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
    if (!m.content) m.content = val;
  }
  if (/^https?:$/.test(location.protocol)) {
    const url = location.origin + location.pathname.replace(/index\.html$/, "");
    if (!document.head.querySelector('link[rel="canonical"]')) {
      const l = document.createElement("link"); l.rel = "canonical"; l.href = url; document.head.appendChild(l);
    }
    meta("property", "og:url", url);
  }
  const d = document.head.querySelector('meta[name="description"]');
  meta("property", "og:title", document.title);
  if (d) meta("property", "og:description", d.content);
  meta("property", "og:site_name", brand);

  function init() {
    document.querySelectorAll("#year").forEach(e => e.textContent = new Date().getFullYear());
    document.querySelectorAll("[data-wa], #waFloat").forEach(a => {
      a.href = link(a.dataset.wa || base);
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();

// Share button for every page: above the WhatsApp button, or inside the header on tool pages.
(function () {
  const icon = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M14 4l8 7.5-8 7.5v-4.5c-6 0-9.500 2-12 5.500.5-6.500 4-11 12-11.500z"/></svg>';

  function init() {
    const wa = document.getElementById("waFloat");
    const bar = document.querySelector("header .tl") || document.querySelector("header");
    if (!wa && !bar) return;

    const style = document.createElement("style");
    style.textContent =
      ".share-btn{display:inline-grid;place-items:center;flex:none;width:36px;height:36px;padding:0;border:1px solid #ffb34766;border-radius:50%;background:#101828;color:#fff;cursor:pointer;vertical-align:middle}" +
      ".share-btn.floating{position:fixed;z-index:99;width:48px;height:48px;box-shadow:0 6px 18px rgba(0,0,0,.35)}" +
      ".share-note{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:1000;padding:8px 14px;border-radius:8px;background:#101828;color:#fff;font:14px system-ui,sans-serif}" +
      "@media print{.share-btn,.share-note{display:none!important}}";
    document.head.appendChild(style);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "share-btn";
    btn.title = "Share this page";
    btn.setAttribute("aria-label", "Share this page");
    btn.innerHTML = icon;
    btn.onclick = share;

    if (wa) {
      btn.classList.add("floating");
      document.body.appendChild(btn);
      // Keep it centred just above the WhatsApp button, whatever that button's size is.
      const place = () => {
        const s = getComputedStyle(wa);
        btn.style.right = parseFloat(s.right) + (wa.offsetWidth - 48) / 2 + "px";
        btn.style.bottom = parseFloat(s.bottom) + wa.offsetHeight + 12 + "px";
      };
      place();
      addEventListener("resize", place);
    } else {
      bar.appendChild(btn);
    }
  }

  async function share() {
    const data = { title: document.title, url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(data.url); note("Link copied"); }
    catch (e) { note("Copy the link from the address bar"); }
  }

  function note(text) {
    const n = document.createElement("div");
    n.className = "share-note";
    n.setAttribute("role", "status");
    n.textContent = text;
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 2500);
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
