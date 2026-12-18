(function () {
  "use strict";

  var EMOJI_MAP = {
    "\uD83D\uDE0A": {
      label: "Senyum",
      hi: "#FFE785", mid: "#F5A623", lo: "#C96512", base: "#8F4209",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><ellipse cx="14.5" cy="27.2" rx="3.4" ry="2.2" fill="#FF7B54" opacity="0.58"/><ellipse cx="33.5" cy="27.2" rx="3.4" ry="2.2" fill="#FF7B54" opacity="0.58"/><path d="M14.2 21.6c1.2-2.8 4.4-2.8 5.6 0" fill="none" stroke="#4D2608" stroke-width="3.2" stroke-linecap="round"/><path d="M28.2 21.6c1.2-2.8 4.4-2.8 5.6 0" fill="none" stroke="#4D2608" stroke-width="3.2" stroke-linecap="round"/><path d="M15.8 29.4c2.1 4.4 14.3 4.4 16.4 0" fill="none" stroke="#FFF4C9" stroke-width="4.4" stroke-linecap="round" opacity="0.45"/><path d="M15.8 28.6c2.1 4.4 14.3 4.4 16.4 0" fill="none" stroke="#4D2608" stroke-width="3.4" stroke-linecap="round"/></svg>'
    },
    "\uD83C\uDF93": {
      label: "Wisuda",
      hi: "#86709B", mid: "#4A355B", lo: "#261A31", base: "#160E1D",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 24.5V31c0 3 4.3 5 9.5 5s9.5-2 9.5-5v-6.5L24 29l-9.5-4.5z" fill="#E5DEEE"/><path d="M24 12.5L7.5 20.5 24 28.5l16.5-8L24 12.5z" fill="#FFFFFF"/><path d="M24 12.5L7.5 20.5 24 24.2l16.5-3.7L24 12.5z" fill="#F2ECF9" opacity="0.55"/><path d="M36.5 22.3v8.2" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="20.2" r="2.1" fill="#FFD166"/><path d="M34.7 32.8l1.8-4 1.8 4c-1.1.8-2.5.8-3.6 0z" fill="#FFB703"/></svg>'
    },
    "\uD83C\uDF38": {
      label: "Sakura",
      hi: "#FFDAE6", mid: "#ED759B", lo: "#BC3A66", base: "#822143",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g transform="translate(24 24)"><g fill="#FFF7FA"><path d="M0-2.5C-4.5-6-6.2-12.5-3.2-15.4c1.5-1.4 2.5.2 3.2 1.8.7-1.6 1.7-3.2 3.2-1.8 3 2.9 1.3 9.4-3.2 12.9z"/><path transform="rotate(72)" d="M0-2.5C-4.5-6-6.2-12.5-3.2-15.4c1.5-1.4 2.5.2 3.2 1.8.7-1.6 1.7-3.2 3.2-1.8 3 2.9 1.3 9.4-3.2 12.9z"/><path transform="rotate(144)" d="M0-2.5C-4.5-6-6.2-12.5-3.2-15.4c1.5-1.4 2.5.2 3.2 1.8.7-1.6 1.7-3.2 3.2-1.8 3 2.9 1.3 9.4-3.2 12.9z"/><path transform="rotate(216)" d="M0-2.5C-4.5-6-6.2-12.5-3.2-15.4c1.5-1.4 2.5.2 3.2 1.8.7-1.6 1.7-3.2 3.2-1.8 3 2.9 1.3 9.4-3.2 12.9z"/><path transform="rotate(288)" d="M0-2.5C-4.5-6-6.2-12.5-3.2-15.4c1.5-1.4 2.5.2 3.2 1.8.7-1.6 1.7-3.2 3.2-1.8 3 2.9 1.3 9.4-3.2 12.9z"/></g><circle r="4.1" fill="#F05988"/><circle r="2.2" fill="#FFE08A"/></g></svg>'
    },
    "\uD83E\uDD8A": {
      label: "Rubah",
      hi: "#FFC794", mid: "#EC6E2D", lo: "#AE3B12", base: "#752208",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M12.2 11.2L11 23l10-5.4-8.8-6.4z" fill="#FFF7F0"/><path d="M35.8 11.2L37 23l-10-5.4 8.8-6.4z" fill="#FFF7F0"/><path d="M13.5 14.3l-.7 6.2 5.4-2.8-4.7-3.4z" fill="#C94B1A"/><path d="M34.5 14.3l.7 6.2-5.4-2.8 4.7-3.4z" fill="#C94B1A"/><path d="M10.8 23.6c0-5.6 5.4-9.2 13.2-9.2s13.2 3.6 13.2 9.2c0 6.5-7.6 12-13.2 14.4-5.6-2.4-13.2-7.9-13.2-14.4z" fill="#FFE6D1"/><path d="M10.8 23.6c0 6.5 7.6 12 13.2 14.4 0-5.4-2.5-8.4-6.2-9.2-3.4-.7-5.6-2.4-7-5.2z" fill="#FFFFFF"/><path d="M37.2 23.6c0 6.5-7.6 12-13.2 14.4 0-5.4 2.5-8.4 6.2-9.2 3.4-.7 5.6-2.4 7-5.2z" fill="#FFFFFF"/><path d="M24 14.4c-5.6 0-10.3 2.3-12.2 6.2 3.6 1.2 6.8 3.8 12.2 12.2 5.4-8.4 8.6-11 12.2-12.2-1.9-3.9-6.6-6.2-12.2-6.2z" fill="#F06A24" opacity="0.22"/><circle cx="18.3" cy="24.2" r="2.1" fill="#3B1D0E"/><circle cx="29.7" cy="24.2" r="2.1" fill="#3B1D0E"/><circle cx="17.6" cy="23.5" r="0.7" fill="#FFFFFF"/><circle cx="29" cy="23.5" r="0.7" fill="#FFFFFF"/><ellipse cx="24" cy="31.3" rx="2.7" ry="1.9" fill="#3B1D0E"/></svg>'
    },
    "\uD83C\uDFA7": {
      label: "Musik",
      hi: "#BBC4FF", mid: "#5C67DA", lo: "#2E3385", base: "#1B1E57",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M13 25.5v-2.2c0-6.5 4.9-11.3 11-11.3s11 4.8 11 11.3v2.2" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/><path d="M15.6 24.5h-2.1a3.2 3.2 0 0 0-3.2 3.2v5a3.2 3.2 0 0 0 3.2 3.2h2.1a2.6 2.6 0 0 0 2.6-2.6v-6.2a2.6 2.6 0 0 0-2.6-2.6z" fill="#FFFFFF"/><path d="M34.5 24.5h-2.1a2.6 2.6 0 0 0-2.6 2.6v6.2a2.6 2.6 0 0 0 2.6 2.6h2.1a3.2 3.2 0 0 0 3.2-3.2v-5a3.2 3.2 0 0 0-3.2-3.2z" fill="#FFFFFF"/><rect x="14.2" y="26.8" width="2.2" height="6.8" rx="1.1" fill="#B4BEFF"/><rect x="31.6" y="26.8" width="2.2" height="6.8" rx="1.1" fill="#B4BEFF"/></svg>'
    },
    "\u2615": {
      label: "Kopi",
      hi: "#ECC59E", mid: "#A1633B", lo: "#59301A", base: "#371C0D",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M18.8 14.5c0-1.6 1.6-2.1 1.6-3.7" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.82"/><path d="M24.2 14.5c0-1.6 1.6-2.1 1.6-3.7" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.82"/><path d="M32 21.2h2.4a3.8 3.8 0 1 1 0 7.6H32" fill="none" stroke="#FFF4E8" stroke-width="3.2" stroke-linecap="round"/><path d="M13 18.8h19.6v7.4c0 4.6-3.6 8.2-8.2 8.2h-3.2c-4.6 0-8.2-3.6-8.2-8.2v-7.4z" fill="#FFFFFF"/><ellipse cx="22.8" cy="18.8" rx="9.8" ry="2.2" fill="#EBD7C5"/><ellipse cx="22.8" cy="18.8" rx="7.6" ry="1.3" fill="#5A2E14"/><rect x="10.8" y="34.8" width="24" height="3.1" rx="1.55" fill="#F2E2D4"/></svg>'
    },
    "\u26A1": {
      label: "Kilat",
      hi: "#FFF29E", mid: "#F5A60A", lo: "#C76300", base: "#873F00",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M27.4 10.5L13.5 26.2h9.3l-2.2 12.2 13.9-15.8h-9.3l2.2-12.1z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/><path d="M26.8 12.5l-10.2 12.2h6.8l-1.5 9.2" fill="none" stroke="#FFF3B0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/></svg>'
    },
    "\uD83E\uDD8B": {
      label: "Kupu-kupu",
      hi: "#A0F0E7", mid: "#22A39E", lo: "#125E66", base: "#093B42",
      svg: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M23.2 22.8C19 14 9.5 11.2 9 18.8c-.4 5.5 6.8 7.5 14.2 5.4z" fill="#FFFFFF"/><path d="M24.8 22.8C29 14 38.5 11.2 39 18.8c.4 5.5-6.8 7.5-14.2 5.4z" fill="#FFFFFF"/><path d="M23.1 25.4c-5.6-1-11.2 2.4-9.8 7.6 1.2 4.6 7.8 3.6 9.8-2.4z" fill="#E6FFFC"/><path d="M24.9 25.4c5.6-1 11.2 2.4 9.8 7.6-1.2 4.6-7.8 3.6-9.8-2.4z" fill="#E6FFFC"/><circle cx="15.2" cy="18.6" r="2.1" fill="#7CE3DA" opacity="0.85"/><circle cx="32.8" cy="18.6" r="2.1" fill="#7CE3DA" opacity="0.85"/><rect x="22.3" y="16.4" width="3.4" height="15.2" rx="1.7" fill="#0F4D54"/><path d="M22.8 16.8c-1.2-2.2-2.6-3.2-3.8-3.4" fill="none" stroke="#0F4D54" stroke-width="1.6" stroke-linecap="round"/><path d="M25.2 16.8c1.2-2.2 2.6-3.2 3.8-3.4" fill="none" stroke="#0F4D54" stroke-width="1.6" stroke-linecap="round"/></svg>'
    }
  };

  var MONO_MAP = {
    FL: { hi: "#5E5358", mid: "#2C2528", lo: "#151213", base: "#090708" },
    A0: { hi: "#A8E6C3", mid: "#3D9E72", lo: "#1F5E43", base: "#123D2A" },
    A1: { hi: "#97E2E0", mid: "#2D9A9F", lo: "#16575D", base: "#0B373B" },
    B1: { hi: "#A9CEFF", mid: "#467EE0", lo: "#20428A", base: "#112554" },
    B2: { hi: "#D3B3F2", mid: "#854DB5", lo: "#45226A", base: "#281140" },
    C1: { hi: "#E89CA9", mid: "#9C324A", lo: "#5A1727", base: "#380B16" },
    TM: { hi: "#CED5DE", mid: "#6D7787", lo: "#3A404B", base: "#23272F" }
  };

  var FALLBACK = { hi: "#FFFFFF", mid: "#F1EAE0", lo: "#D8CEBE", base: "#B8AC99" };

  function norm(v) {
    return String(v || "").replace(/\uFE0F/g, "").trim();
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function buildBadge(raw, sizeCls) {
    var key = norm(raw);
    var em = EMOJI_MAP[key];
    if (em) {
      return '<span class="fl-av3d ' + sizeCls + '" style="--av-hi:' + em.hi + ';--av-mid:' + em.mid + ';--av-lo:' + em.lo + ';--av-base:' + em.base + ';" aria-hidden="true">' + em.svg + '</span>';
    }
    var mn = MONO_MAP[key];
    if (mn) {
      return '<span class="fl-av3d fl-av3d-mono ' + sizeCls + '" style="--av-hi:' + mn.hi + ';--av-mid:' + mn.mid + ';--av-lo:' + mn.lo + ';--av-base:' + mn.base + ';" aria-hidden="true"><b>' + escHtml(key) + '</b></span>';
    }
    return '<span class="fl-av3d fl-av3d-fb ' + sizeCls + '" style="--av-hi:' + FALLBACK.hi + ';--av-mid:' + FALLBACK.mid + ';--av-lo:' + FALLBACK.lo + ';--av-base:' + FALLBACK.base + ';" aria-hidden="true"><b>' + escHtml(raw) + '</b></span>';
  }

  function directText(el) {
    var out = "";
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3) out += el.childNodes[i].nodeValue;
    }
    return out.trim();
  }

  function upgradeEl(el, sizeCls, strictKnown) {
    if (!el) return;
    var dt = directText(el);
    var raw = el.getAttribute("data-av") || el.getAttribute("data-pav") || dt;
    if (!raw) return;
    var key = norm(raw);
    if (strictKnown && !EMOJI_MAP[key] && !MONO_MAP[key]) return;
    if (!dt && el.dataset.flAvDone === raw && el.querySelector(".fl-av3d")) return;

    el.dataset.flAvDone = raw;
    el.classList.add("fl-has-av3d");
    var em = EMOJI_MAP[key];
    if (em && !el.getAttribute("title")) {
      el.setAttribute("title", em.label);
      el.setAttribute("aria-label", em.label);
    }
    el.innerHTML = buildBadge(raw, sizeCls);
  }

  function enhanceAll() {
    var i, list;
    list = document.querySelectorAll("#reg-avatars .av-opt, #prof-avatars .av-opt");
    for (i = 0; i < list.length; i++) upgradeEl(list[i], "sz-pick", false);

    upgradeEl(document.getElementById("side-avatar"), "sz-fill", false);

    list = document.querySelectorAll("#saved-accounts-list .sa-av");
    for (i = 0; i < list.length; i++) upgradeEl(list[i], "sz-fill", false);

    list = document.querySelectorAll("#leaderboard-list .lr-left > span");
    for (i = 0; i < list.length; i++) upgradeEl(list[i], "sz-sm", false);

    list = document.querySelectorAll("#shop-grid .shop-ico");
    for (i = 0; i < list.length; i++) upgradeEl(list[i], "sz-lg", true);
  }

  var syncing = false;
  function safeEnhance() {
    if (syncing) return;
    syncing = true;
    try {
      enhanceAll();
    } finally {
      syncing = false;
    }
  }

  function init() {
    safeEnhance();
    if (typeof MutationObserver !== "undefined" && document.body) {
      var obs = new MutationObserver(safeEnhance);
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();