// ========================================================
// GRADE A DIGITAL — LIVE NOTICE TICKER
// Edit the notices below. An item is plain text, or { text: "...", url: "https://..." } to make it a link.
// Visitors can touch/drag to stop it and move left or right. It restarts by itself.
// ========================================================

const NOTICE_CONFIG = {
  isVisible: true,
  label: "LIVE",
  speed: 60, // seconds for one full loop (lower = faster)
  items: [
    "Aadhaar PVC card orders open",
    "PAN card correction and reprint service available",
    "New voter registration and e-EPIC download",
    "Driving licence: learner licence slot booking help",
    "GST and Udyam (MSME) registration service",
    "New passport application and PCC slot booking",
    "Job and exam form fill-up: SSC, Railway, PSC, Banking",
    "Banglarbhumi land record and khajna status check",
    "Income, domicile and caste certificate applications"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  if (!NOTICE_CONFIG.isVisible || !NOTICE_CONFIG.items.length) return;
  const header = document.querySelector("header");
  if (!header) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const one = i => {
    const o = typeof i === "string" ? { text: i } : i, t = esc(o.text);
    return o.url ? `<a href="${esc(o.url)}" target="_blank" rel="noopener">${t}</a>` : `<span>${t}</span>`;
  };
  const set = NOTICE_CONFIG.items.map(one).join("");

  const css = document.createElement("style");
  css.textContent = `
    #newsTicker{display:flex;align-items:center;gap:12px;padding:9px 16px;background:linear-gradient(90deg,rgba(255,179,71,.10),rgba(91,124,255,.10));border-bottom:1px solid rgba(255,179,71,.25);position:relative;z-index:99;font-family:'DM Sans',system-ui,sans-serif}
    #newsTicker .nt-label{flex:none;display:inline-flex;align-items:center;gap:7px;background:#ffb347;color:#1b1304;font-weight:800;font-size:.72rem;letter-spacing:1px;padding:5px 12px;border-radius:20px}
    #newsTicker .nt-label i{width:7px;height:7px;border-radius:50%;background:#e5322d;animation:ntDot 1.2s infinite}
    #ntView{flex:1;min-width:0;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none;-webkit-overflow-scrolling:touch;cursor:grab;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent)}
    #ntView::-webkit-scrollbar{display:none}
    #ntTrack{display:inline-flex}
    #ntTrack>*{position:relative;padding:0 34px;color:#e8eef6;font-size:.88rem;font-weight:500}
    #ntTrack>*::after{content:"";position:absolute;right:0;top:50%;width:5px;height:5px;margin-top:-2px;border-radius:50%;background:#ffb347;opacity:.6}
    #ntTrack a:hover{color:#ffb347}
    @keyframes ntDot{50%{opacity:.35;transform:scale(1.3)}}`;
  document.head.appendChild(css);

  header.insertAdjacentHTML("afterend",
    `<div id="newsTicker" role="region" aria-label="Live notices"><span class="nt-label"><i></i>${esc(NOTICE_CONFIG.label || "LIVE")}</span><div id="ntView" tabindex="0"><div id="ntTrack"></div></div></div>`);
  const view = document.getElementById("ntView"), track = document.getElementById("ntTrack");

  // Repeat the notices until one "copy" is wider than the screen, then use 3 copies for endless scrolling both ways.
  track.innerHTML = set;
  const setW = track.scrollWidth || 1;
  const copy = set.repeat(Math.min(8, Math.max(1, Math.ceil((view.clientWidth + 40) / setW))));
  track.innerHTML = copy + copy + copy;
  let copyW = track.scrollWidth / 3;
  view.scrollLeft = copyW;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = false, timer = 0, last = 0, acc = 0, drag = null;
  const stop = () => { paused = true; clearTimeout(timer); };
  const resume = ms => { clearTimeout(timer); timer = setTimeout(() => { paused = false; }, ms); };
  ["touchstart", "wheel", "mouseenter", "focusin"].forEach(e => view.addEventListener(e, stop, { passive: true }));
  ["touchend", "touchcancel"].forEach(e => view.addEventListener(e, () => resume(2500), { passive: true }));
  view.addEventListener("mouseleave", () => resume(800));
  view.addEventListener("focusout", () => resume(1500));
  view.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    drag = { x: e.clientX, s: view.scrollLeft }; view.setPointerCapture(e.pointerId); view.style.cursor = "grabbing";
  });
  view.addEventListener("pointermove", e => { if (drag) view.scrollLeft = drag.s - (e.clientX - drag.x); });
  ["pointerup", "pointercancel"].forEach(e => view.addEventListener(e, () => { drag = null; view.style.cursor = ""; }));
  window.addEventListener("resize", () => { copyW = track.scrollWidth / 3; });

  (function tick(t) {
    if (!paused && !drag && !reduce) {
      acc += copyW / (NOTICE_CONFIG.speed * 1000) * Math.min(t - last, 50);
      const whole = Math.floor(acc);
      if (whole) { view.scrollLeft += whole; acc -= whole; }
    }
    last = t;
    if (view.scrollLeft >= copyW * 2) view.scrollLeft -= copyW;
    else if (view.scrollLeft <= 1) view.scrollLeft += copyW;
    requestAnimationFrame(tick);
  })(0);
});
