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
