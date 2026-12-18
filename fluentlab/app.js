/* =====================================================================
   FluentLab Studio — Core App Engine (app.js)
   Multi-account Auth, 18-Unit Sequential Curriculum, 5-Type Quiz Engine,
   13.340+ Bank & V1–V2–V3 Vault, Analytics, Backup JSON, Audio & FX
   ===================================================================== */

(function () {
  "use strict";

  const ACCOUNTS_KEY = "fl_accounts_v2";
  const SESSION_KEY = "fl_session_v2";
  const GUEST_KEY = "fl_guest_state";
  const SPEEDS = [0.7, 0.9, 1.1];
  const PAGE_SIZE = 20;
  const DEFAULT_AVATAR = "FL";
  const DEFAULT_BANK_EST = 13340;

  // Crisp editorial SVG icons matching index.html (replacing raw emojis)
  const ICONS = {
    bell: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    bellOff:
      '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    eye: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff:
      '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    volume:
      '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    star: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starFill:
      '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    lock: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    repeat:
      '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    book: '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  };

  // ===================================================================
  // HELPERS
  // ===================================================================
  const $ = (id) => document.getElementById(id);
  const setText = (id, val) => {
    const el = $(id);
    if (el) el.textContent = val;
  };
  const setHtml = (id, html) => {
    const el = $(id);
    if (el) el.innerHTML = html;
  };
  const fmtNum = (n) => Number(n || 0).toLocaleString("id-ID");

  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const norm = (s) =>
    String(s ?? "")
      .toLowerCase()
      .replace(/[.,!?;:"'\u2018\u2019`]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const todayKey = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  };

  const shuffle = (arr) => {
    const a = Array.isArray(arr) ? arr.slice() : [];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const genRefCode = (username) => {
    const clean =
      String(username || "FL")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 5) || "USER";
    return `FL-${clean}${Math.floor(10 + Math.random() * 89)}`;
  };

  // Fallback clipboard copy for file:// origins
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast(successMsg);
        return;
      }
    } catch (_) {
      /* fallback below */
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast(successMsg);
    } catch (_) {
      toast("Gagal menyalin otomatis. Silakan blok dan salin manual.");
    }
  }

  const isRegularVerbEntry = (item) => {
    if (!item || item.cat !== "Verb V1-V2-V3") return false;
    return (
      String(item.v2 || "").endsWith("ed") &&
      String(item.v3 || "").endsWith("ed")
    );
  };

  // Local password hashing (SHA-256 on secure origins, deterministic fallback for file://)
  async function hashPw(pw) {
    const raw = "fl_studio_salt_v2::" + String(pw);
    try {
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        const buf = await window.crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(raw),
        );
        return (
          "s256_" +
          Array.from(new Uint8Array(buf))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("")
        );
      }
    } catch (_) {
      /* fallback below */
    }
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 =
      Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
      Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 =
      Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
      Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (
      "f32_" +
      (h2 >>> 0).toString(16).padStart(8, "0") +
      (h1 >>> 0).toString(16).padStart(8, "0")
    );
  }

  // ===================================================================
  // CURRICULUM BUILDER (8 Foundation + 10 Core)
  // ===================================================================
  function buildAllUnits() {
    const list = [];
    if (
      typeof FOUNDATION_UNITS !== "undefined" &&
      Array.isArray(FOUNDATION_UNITS)
    ) {
      FOUNDATION_UNITS.forEach((u) => {
        list.push({
          ...u,
          uid: String(u.id),
          isFoundation: true,
          questions: Array.isArray(u.questions) ? u.questions.slice() : [],
        });
      });
    }
    if (typeof UNITS !== "undefined" && Array.isArray(UNITS)) {
      UNITS.forEach((u) => {
        const uid = String(u.id);
        const lesson =
          (typeof ORIG_UNIT_LESSONS !== "undefined" &&
            ORIG_UNIT_LESSONS[u.id]) ||
          null;
        const extras =
          (typeof EXTRA_UNIT_QUESTIONS !== "undefined" &&
            EXTRA_UNIT_QUESTIONS[uid]) ||
          [];
        const baseQs = (Array.isArray(u.questions) ? u.questions : []).map(
          (q) => ({
            ...q,
            label:
              q.label ||
              (q.type === "listen"
                ? "Listening"
                : q.type === "build"
                  ? "Susun Kalimat"
                  : q.type === "typing"
                    ? "Ketik"
                    : "Pilihan Ganda"),
          }),
        );
        list.push({
          uid,
          id: u.id,
          stepLabel: `Unit ${u.id}`,
          cefr: u.cefr,
          stage: "Kurikulum Utama FluentLab",
          title: u.title,
          xp: (u.xp || 40) + 15,
          coins: 25 + u.id * 2,
          desc: u.desc,
          isFoundation: false,
          lessonTitle: lesson
            ? lesson.lessonTitle
            : `Pemanasan Unit ${u.id}: ${u.title}`,
          lessonIntro: lesson ? lesson.lessonIntro : u.desc,
          lessonCards: lesson ? lesson.lessonCards : [],
          questions: baseQs.concat(extras),
        });
      });
    }
    return list;
  }

  const ALL_UNITS = buildAllUnits();
  const FOUNDATION_IDS = ALL_UNITS.filter((u) => u.isFoundation).map(
    (u) => u.uid,
  );

  // ===================================================================
  // STORAGE HELPERS (safe against private mode / quota errors)
  // ===================================================================
  function loadAccounts() {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveAccounts(accs) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs));
      return true;
    } catch (_) {
      toast("Penyimpanan browser penuh atau diblokir.");
      return false;
    }
  }

  function detectLegacyData() {
    try {
      return Boolean(
        localStorage.getItem("fl10k_xp") ||
        localStorage.getItem("fl10k_done") ||
        localStorage.getItem("fl10k_state"),
      );
    } catch (_) {
      return false;
    }
  }

  function readLegacyProgress() {
    const out = { xp: 0, done: [], streak: 1 };
    try {
      const rawState = localStorage.getItem("fl10k_state");
      if (rawState) {
        const s = JSON.parse(rawState);
        if (typeof s.xp === "number") out.xp = s.xp;
        if (Array.isArray(s.completedUnits))
          out.done = s.completedUnits.map(String);
        if (typeof s.streak === "number") out.streak = Math.max(1, s.streak);
      }
      const xp = parseInt(localStorage.getItem("fl10k_xp") || "0", 10);
      if (xp > out.xp) out.xp = xp;
      const done = JSON.parse(localStorage.getItem("fl10k_done") || "[]");
      if (Array.isArray(done) && done.length > out.done.length)
        out.done = done.map(String);
    } catch (_) {
      /* ignore */
    }
    return out;
  }

  function defaultState(startPath = "zero") {
    const today = todayKey();
    const state = {
      xp: 0,
      coins: 20,
      streak: 1,
      lastStudyDate: today,
      streakFreezes: 0,
      extraHearts: 0,
      completedUnits: [],
      freeMode: startPath === "verbs",
      answered: 0,
      correct: 0,
      flashKnown: 0,
      gamesPlayed: 0,
      storiesDone: [],
      dictCorrect: 0,
      roleplaysDone: [],
      favs: [],
      remedial: [],
      notes: [],
      badges: ["b_start"],
      ownedAvatars:
        typeof AVATAR_OPTIONS !== "undefined"
          ? AVATAR_OPTIONS.slice()
          : ["FL", "A0"],
      ownedThemes: ["plum-pastel", "krem", "sakura"],
      theme: "plum-pastel",
      speechRate: 0.9,
      sfxEnabled: true,
      dailyDate: today,
      daily: {
        unitsToday: 0,
        storiesToday: 0,
        gamesToday: 0,
        flashToday: 0,
        dictToday: 0,
        claimed: [],
      },
      xpHistory: { [today]: 0 },
    };
    if (startPath === "tobe") {
      state.completedUnits = ["f1", "f2", "f3", "f4"];
      state.xp = 60;
    }
    return state;
  }

  function ensureStateShape(st) {
    const base = defaultState("zero");
    const merged = { ...base, ...(st || {}) };
    merged.daily = { ...base.daily, ...((st && st.daily) || {}) };
    if (merged.dailyDate !== todayKey()) {
      merged.dailyDate = todayKey();
      merged.daily = {
        unitsToday: 0,
        storiesToday: 0,
        gamesToday: 0,
        flashToday: 0,
        dictToday: 0,
        claimed: [],
      };
    }
    if (!Array.isArray(merged.completedUnits)) merged.completedUnits = [];
    if (!Array.isArray(merged.favs)) merged.favs = [];
    if (!Array.isArray(merged.remedial)) merged.remedial = [];
    if (!Array.isArray(merged.notes)) merged.notes = [];
    if (!Array.isArray(merged.badges)) merged.badges = ["b_start"];
    if (!Array.isArray(merged.storiesDone)) merged.storiesDone = [];
    if (!Array.isArray(merged.roleplaysDone)) merged.roleplaysDone = [];
    if (!Array.isArray(merged.ownedThemes))
      merged.ownedThemes = ["plum-pastel", "krem", "sakura"];
    if (!Array.isArray(merged.ownedAvatars)) merged.ownedAvatars = ["FL", "A0"];
    if (!merged.xpHistory || typeof merged.xpHistory !== "object")
      merged.xpHistory = {};
    return merged;
  }

  // ===================================================================
  // RUNTIME STATE
  // ===================================================================
  let currentAccount = null;
  let selectedRegAvatar = DEFAULT_AVATAR;
  let selectedProfAvatar = DEFAULT_AVATAR;
  let toastTimer = null;
  let autoAudioTimer = null;
  let curFilter = "all";
  let bankPage = 1;
  let bankFiltered = [];
  let activeView = "view-dashboard";
  let activeLessonUnit = null;
  let quizCtx = null;

  function clearAutoAudio() {
    if (autoAudioTimer) {
      clearTimeout(autoAudioTimer);
      autoAudioTimer = null;
    }
  }

  // ===================================================================
  // AUDIO SPEECH & SOUND FX
  // ===================================================================
  function speak(text, overrideRate = null) {
    if (!text) return;
    try {
      if (!("speechSynthesis" in window)) {
        toast("Browser tidak mendukung audio suara.");
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "en-US";
      u.rate =
        overrideRate ||
        (currentAccount ? currentAccount.state.speechRate : 0.9);
      const voices = window.speechSynthesis.getVoices();
      const en =
        voices.find((v) => /en[-_]US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (en) u.voice = en;
      window.speechSynthesis.speak(u);
    } catch (_) {
      /* ignore */
    }
  }

  function playSfx(kind) {
    if (!currentAccount || !currentAccount.state.sfxEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      if (kind === "ok") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (kind === "err") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.18);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (kind === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = "triangle";
          o.frequency.value = f;
          o.connect(g);
          g.connect(ctx.destination);
          const t = now + idx * 0.08;
          g.gain.setValueAtTime(0.09, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
          o.start(t);
          o.stop(t + 0.26);
        });
      }
      setTimeout(() => {
        try {
          ctx.close();
        } catch (_) {}
      }, 700);
    } catch (_) {
      /* ignore */
    }
  }

  function fireConfetti() {
    const layer = $("confetti-layer");
    if (!layer) return;
    // Muted editorial tones matching the 5 paper themes
    const colors = [
      "#8c2d41",
      "#c96473",
      "#a64625",
      "#205e43",
      "#1e4b85",
      "#d4a85a",
    ];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = 1.5 + Math.random() * 1.0 + "s";
      p.style.animationDelay = Math.random() * 0.22 + "s";
      layer.appendChild(p);
      setTimeout(() => p.remove(), 2800);
    }
  }

  function toast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2700);
  }

  // ===================================================================
  // PROGRESSION, STREAK, BADGES & THEME
  // ===================================================================
  function saveCurrent() {
    if (!currentAccount) return;
    currentAccount.state = ensureStateShape(currentAccount.state);
    if (currentAccount.isGuest) {
      try {
        sessionStorage.setItem(GUEST_KEY, JSON.stringify(currentAccount));
      } catch (_) {
        /* ignore */
      }
      return;
    }
    const accs = loadAccounts();
    accs[currentAccount.username] = currentAccount;
    saveAccounts(accs);
  }

  function updateStreak() {
    if (!currentAccount) return;
    const st = currentAccount.state;
    const today = todayKey();
    if (st.lastStudyDate === today) return;
    const yesterday = todayKey(-1);
    if (st.lastStudyDate === yesterday) {
      st.streak = (st.streak || 0) + 1;
    } else if (st.streakFreezes > 0 && st.lastStudyDate) {
      st.streakFreezes -= 1;
      toast("Streak Freeze aktif. Streak kamu terselamatkan.");
    } else {
      st.streak = 1;
    }
    st.lastStudyDate = today;
    saveCurrent();
  }

  function addXP(xp = 0, coins = 0, silent = false) {
    if (!currentAccount) return;
    const st = currentAccount.state;
    updateStreak();
    st.xp = (st.xp || 0) + xp;
    st.coins = (st.coins || 0) + coins;
    if (!st.xpHistory || typeof st.xpHistory !== "object") st.xpHistory = {};
    const tk = todayKey();
    st.xpHistory[tk] = (st.xpHistory[tk] || 0) + xp;
    checkBadges(!silent);
    saveCurrent();
    refreshHUD();
  }

  function computeLevelInfo() {
    if (!currentAccount) return { code: "A0", label: "Pemula Nol" };
    const done = currentAccount.state.completedUnits;
    const allFound = FOUNDATION_IDS.every((id) => done.includes(id));
    if (done.includes("9") || done.includes("10"))
      return { code: "C1", label: "Mahir Native" };
    if (done.includes("7") || done.includes("8"))
      return { code: "B2", label: "Profesional" };
    if (done.includes("5") || done.includes("6"))
      return { code: "B1", label: "Lancar Ngobrol" };
    if (done.includes("3") || done.includes("4"))
      return { code: "A2", label: "Harian Mantap" };
    if (
      allFound ||
      done.includes("1") ||
      done.includes("2") ||
      done.includes("f5")
    ) {
      return { code: "A1", label: "Dasar Aktif" };
    }
    return { code: "A0", label: "Pemula Nol" };
  }

  function checkBadges(announce = true) {
    if (!currentAccount || typeof BADGES === "undefined") return;
    const st = currentAccount.state;
    const unlocked = new Set(st.badges || []);
    const allFound = FOUNDATION_IDS.every((id) =>
      st.completedUnits.includes(id),
    );
    const allUnits = ALL_UNITS.every((u) => st.completedUnits.includes(u.uid));
    const newly = [];

    BADGES.forEach((b) => {
      if (unlocked.has(b.id)) return;
      let ok = false;
      if (b.cond === "login") ok = true;
      else if (b.cond.startsWith("unit_"))
        ok = st.completedUnits.includes(b.cond.slice(5));
      else if (b.cond === "all_foundation") ok = allFound;
      else if (b.cond === "all_units") ok = allUnits;
      else if (b.cond === "xp_100") ok = st.xp >= 100;
      else if (b.cond === "xp_500") ok = st.xp >= 500;
      else if (b.cond === "xp_1000") ok = st.xp >= 1000;
      else if (b.cond === "games_1") ok = st.gamesPlayed >= 1;
      else if (b.cond === "story_1") ok = st.storiesDone.length >= 1;
      else if (b.cond === "dict_3") ok = st.dictCorrect >= 3;
      else if (b.cond === "fav_3") ok = st.favs.length >= 3;
      else if (b.cond === "rp_1") ok = st.roleplaysDone.length >= 1;
      else if (b.cond === "note_1") ok = st.notes.length >= 1;
      if (ok) {
        unlocked.add(b.id);
        newly.push(b);
      }
    });

    st.badges = Array.from(unlocked);
    if (newly.length && announce) {
      toast(`Lencana baru terbuka: ${newly[0].name}`);
      fireConfetti();
    }
  }

  function applyTheme(theme) {
    const t = theme || "plum-pastel";
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll(".t-dot").forEach((dot) => {
      const name = dot.dataset.themeSet;
      const owned =
        !currentAccount || currentAccount.state.ownedThemes.includes(name);
      dot.classList.toggle("active", name === t);
      dot.classList.toggle("locked-t", !owned);
    });
  }

  function refreshHUD() {
    if (!currentAccount) return;
    const st = currentAccount.state;
    const lvl = computeLevelInfo();
    const total = ALL_UNITS.length;
    const doneCount = ALL_UNITS.filter((u) =>
      st.completedUnits.includes(u.uid),
    ).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    const firstName = String(currentAccount.name || "Learner")
      .trim()
      .split(/\s+/)[0];

    setText("side-avatar", currentAccount.avatar || DEFAULT_AVATAR);
    setText("side-name", currentAccount.name);
    setText("side-level", `Level ${lvl.code} · ${lvl.label}`);
    setText("greeting-title", `Halo, ${firstName}!`);
    setText("coin-val", st.coins);
    setText("streak-val", st.streak);
    setText("xp-val", st.xp);
    setText("freeze-val", st.streakFreezes || 0);
    setText("speed-label", `${st.speechRate}x`);
    setHtml("sfx-toggle", st.sfxEnabled ? ICONS.bell : ICONS.bellOff);

    const gb = $("guest-banner");
    if (gb) gb.classList.toggle("hidden", !currentAccount.isGuest);

    const bankCount =
      typeof ENGLISH_BANK !== "undefined"
        ? ENGLISH_BANK.length
        : DEFAULT_BANK_EST;
    setText("kpi-bank-count", `${fmtNum(bankCount)}+`);
    setText("kpi-xp", fmtNum(st.xp));
    setText(
      "kpi-coins-sub",
      `${fmtNum(st.coins)} Koin · Streak ${st.streak} hr`,
    );
    setText("kpi-units", `${doneCount}/${total}`);
    setText("kpi-level", lvl.code);
    setText("kpi-level-sub", lvl.label);

    setText("hero-pct", `${pct}%`);
    const ring = $("hero-ring-visual");
    if (ring) {
      ring.style.background = `conic-gradient(var(--hero-ring) ${pct}%, rgba(255,255,255,0.16) ${pct}%)`;
    }

    const nextU =
      ALL_UNITS.find((u) => !st.completedUnits.includes(u.uid)) ||
      ALL_UNITS[ALL_UNITS.length - 1];
    if (doneCount === total && total > 0) {
      setText("hero-headline", "Luar biasa! Semua 18 Unit sudah tamat.");
      setText(
        "hero-next-desc",
        "Terus asah skill di Listening Gym, Arena Game, dan Vault 13K+.",
      );
      setText("continue-btn", "Ulangi Unit Favorit →");
    } else if (nextU) {
      setText(
        "hero-headline",
        doneCount === 0
          ? "Pelan-pelan aja, mulai dari langkah pertamamu!"
          : `Mantap! Lanjut ke ${nextU.stepLabel} (${nextU.cefr}).`,
      );
      setText(
        "hero-next-desc",
        `Berikutnya: ${nextU.title} — ${nextU.questions.length} soal (ada Listening & Dikte).`,
      );
      setText("continue-btn", `Buka ${nextU.stepLabel} →`);
    }

    if (typeof DAILY_TIPS !== "undefined" && DAILY_TIPS.length) {
      const idx = new Date().getDate() % DAILY_TIPS.length;
      const tip = DAILY_TIPS[idx];
      setText("dt-en", tip.en);
      setText("dt-id", tip.id);
      setText("dt-tip", tip.tip);
      const dtSpeak = $("dt-speak");
      if (dtSpeak) dtSpeak.onclick = () => speak(tip.en);
    }

    setText("fav-cnt", st.favs.length);
    setText("rem-cnt", st.remedial.length);
    setText("note-cnt", st.notes.length);

    applyTheme(st.theme);
  }

  // ===================================================================
  // NAVIGATION
  // ===================================================================
  function showView(viewId) {
    if (viewId !== "view-quiz") clearAutoAudio();
    activeView = viewId;

    document
      .querySelectorAll(".view")
      .forEach((v) => v.classList.remove("active"));
    const target = $(viewId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn, .m-nav").forEach((b) => {
      if (b.dataset.view)
        b.classList.toggle("active", b.dataset.view === viewId);
    });
    const drawer = $("mobile-drawer");
    if (drawer) drawer.classList.add("hidden");

    if (viewId === "view-dashboard") renderDashboardPreview();
    if (viewId === "view-curriculum") renderCurriculum();
    if (viewId === "view-bank") renderBank(false);
    if (viewId === "view-analytics") renderAnalytics();
    if (window.FLFeatures) {
      if (viewId === "view-poster") window.FLFeatures.renderPosterTab();
      if (viewId === "view-listening") window.FLFeatures.renderListeningTab();
      if (viewId === "view-flashcards") window.FLFeatures.renderFlashcard();
      if (viewId === "view-speaking") window.FLFeatures.renderSpeakingTab();
      if (viewId === "view-quests") window.FLFeatures.renderQuestsTab();
      if (viewId === "view-collection") window.FLFeatures.renderCollectionTab();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================================================================
  // AUTH GATE
  // ===================================================================
  function showAuthAlert(msg, isOk = false) {
    const el = $("auth-alert");
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("ok", isOk);
    el.classList.remove("hidden");
  }

  function hideAuthAlert() {
    const el = $("auth-alert");
    if (el) el.classList.add("hidden");
  }

  function renderAuthAvatars() {
    const opts =
      typeof AVATAR_OPTIONS !== "undefined" && AVATAR_OPTIONS.length
        ? AVATAR_OPTIONS
        : ["FL", "A0", "A1", "B1", "B2", "C1"];
    if (!opts.includes(selectedRegAvatar)) selectedRegAvatar = opts[0];
    const box = $("reg-avatars");
    if (!box) return;
    box.innerHTML = opts
      .map(
        (av) =>
          `<button type="button" class="av-opt ${av === selectedRegAvatar ? "active" : ""}" data-av="${esc(av)}">${esc(av)}</button>`,
      )
      .join("");
    box.querySelectorAll(".av-opt").forEach((b) => {
      b.onclick = () => {
        selectedRegAvatar = b.dataset.av;
        renderAuthAvatars();
      };
    });
  }

  function renderSavedAccounts() {
    const list = Object.values(loadAccounts());
    const box = $("saved-accounts-box");
    const container = $("saved-accounts-list");
    if (!box || !container) return;
    if (!list.length) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    container.innerHTML = list
      .map(
        (a) => `
      <button type="button" class="sa-chip" data-user="${esc(a.username)}">
        <div class="sa-av">${esc(a.avatar || DEFAULT_AVATAR)}</div>
        <div>
          <strong>${esc(a.name)} (@${esc(a.username)})</strong>
          <small>${fmtNum((a.state && a.state.xp) || 0)} XP · ${(a.state && a.state.completedUnits && a.state.completedUnits.length) || 0}/${ALL_UNITS.length} unit selesai</small>
        </div>
      </button>
    `,
      )
      .join("");
    container.querySelectorAll(".sa-chip").forEach((btn) => {
      btn.onclick = () => {
        const u = $("log-user");
        const p = $("log-pass");
        if (u) u.value = btn.dataset.user;
        if (p) p.focus();
      };
    });
  }

  function enterApp(acc) {
    currentAccount = acc;
    currentAccount.state = ensureStateShape(currentAccount.state);
    updateStreak();
    checkBadges(false);
    $("auth-gate").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    $("mobile-nav").classList.remove("hidden");
    const freeToggle = $("toggle-free-mode");
    if (freeToggle) freeToggle.checked = Boolean(currentAccount.state.freeMode);
    refreshHUD();
    renderDashboardPreview();
    showView("view-dashboard");
    if (window.FLFeatures) window.FLFeatures.init();
  }

  function switchAuthTab(tab) {
    hideAuthAlert();
    document
      .querySelectorAll(".auth-tab")
      .forEach((t) => t.classList.toggle("active", t.dataset.authTab === tab));
    $("form-register").classList.toggle("hidden", tab !== "register");
    $("form-login").classList.toggle("hidden", tab !== "login");
    if (tab === "login") renderSavedAccounts();
  }

  function checkReferralInURL() {
    try {
      const qs = new URLSearchParams(window.location.search);
      let ref = qs.get("ref") || "";
      if (!ref && window.location.hash.includes("ref=")) {
        const m = window.location.hash.match(/ref=([A-Za-z0-9_-]+)/);
        if (m) ref = m[1];
      }
      if (ref) {
        const refEl = $("reg-ref");
        const banner = $("auth-ref-banner");
        if (refEl) refEl.value = ref.toUpperCase();
        if (banner) banner.classList.remove("hidden");
      }
    } catch (_) {
      /* ignore */
    }
  }

  function initAuth() {
    renderAuthAvatars();
    renderSavedAccounts();
    checkReferralInURL();
    const migrateWrap = $("migrate-wrap");
    if (migrateWrap)
      migrateWrap.classList.toggle("hidden", !detectLegacyData());

    document.querySelectorAll(".auth-tab").forEach((t) => {
      t.onclick = () => switchAuthTab(t.dataset.authTab);
    });

    document.querySelectorAll(".pw-eye").forEach((btn) => {
      btn.onclick = () => {
        const inp = $(btn.dataset.togglePw);
        if (!inp) return;
        const show = inp.type === "password";
        inp.type = show ? "text" : "password";
        btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
      };
    });

    $("form-register").onsubmit = async (e) => {
      e.preventDefault();
      hideAuthAlert();
      const name = $("reg-name").value.trim();
      const username = $("reg-user")
        .value.trim()
        .toLowerCase()
        .replace(/[^a-z0-9_.-]/g, "");
      const goal = parseInt($("reg-goal").value, 10) || 10;
      const pass = $("reg-pass").value;
      const pass2 = $("reg-pass2").value;
      const startPath = $("reg-start").value;
      const refInput = $("reg-ref").value.trim().toUpperCase();

      if (name.length < 2) return showAuthAlert("Nama minimal 2 karakter.");
      if (username.length < 3)
        return showAuthAlert(
          "Username minimal 3 karakter (huruf/angka/underscore).",
        );
      if (pass.length < 4) return showAuthAlert("Password minimal 4 karakter.");
      if (pass !== pass2)
        return showAuthAlert("Konfirmasi password tidak sama.");

      const accs = loadAccounts();
      if (accs[username])
        return showAuthAlert(
          "Username sudah dipakai. Pilih lain atau masuk di tab Masuk.",
        );

      const passHash = await hashPw(pass);
      let state = defaultState(startPath);

      if (currentAccount && currentAccount.isGuest) {
        state = ensureStateShape(
          JSON.parse(JSON.stringify(currentAccount.state)),
        );
      } else if ($("reg-migrate").checked && detectLegacyData()) {
        const leg = readLegacyProgress();
        state.xp = Math.max(state.xp, leg.xp);
        state.streak = Math.max(state.streak, leg.streak);
        state.completedUnits = Array.from(
          new Set(state.completedUnits.concat(leg.done)),
        );
      }

      if (refInput.length >= 3) state.coins += 50;

      const acc = {
        username,
        name,
        avatar: selectedRegAvatar || DEFAULT_AVATAR,
        goal,
        refCode: genRefCode(username),
        isGuest: false,
        passHash,
        createdAt: new Date().toISOString(),
        state,
      };
      accs[username] = acc;
      if (!saveAccounts(accs)) return;
      try {
        localStorage.setItem(SESSION_KEY, username);
        sessionStorage.removeItem(GUEST_KEY);
      } catch (_) {
        /* ignore */
      }
      enterApp(acc);
      playSfx("win");
      fireConfetti();
      toast(
        refInput.length >= 3
          ? "Akun dibuat! Bonus +50 Koin dari kode undangan."
          : `Selamat datang di FluentLab, ${name}!`,
      );
    };

    $("form-login").onsubmit = async (e) => {
      e.preventDefault();
      hideAuthAlert();
      const username = $("log-user").value.trim().toLowerCase();
      const pass = $("log-pass").value;
      const accs = loadAccounts();
      const acc = accs[username];
      if (!acc)
        return showAuthAlert(
          "Username tidak ditemukan. Buat akun baru terlebih dahulu.",
        );
      const ph = await hashPw(pass);
      if (ph !== acc.passHash)
        return showAuthAlert("Password salah. Periksa kembali.");
      try {
        localStorage.setItem(SESSION_KEY, username);
      } catch (_) {
        /* ignore */
      }
      enterApp(acc);
      toast(`Halo lagi, ${acc.name}!`);
    };

    $("btn-guest").onclick = () => {
      try {
        const saved = sessionStorage.getItem(GUEST_KEY);
        if (saved) {
          enterApp(JSON.parse(saved));
          return;
        }
      } catch (_) {
        /* ignore */
      }
      enterApp({
        username: "tamu",
        name: "Tamu Santai",
        avatar: "TM",
        goal: 10,
        refCode: "FL-SERU",
        isGuest: true,
        passHash: "",
        createdAt: new Date().toISOString(),
        state: defaultState("zero"),
      });
      toast("Mode Tamu aktif — buat akun kapan pun agar progres tersimpan.");
    };

    try {
      const activeUser = localStorage.getItem(SESSION_KEY);
      if (activeUser) {
        const accs = loadAccounts();
        if (accs[activeUser]) {
          enterApp(accs[activeUser]);
          return;
        }
        localStorage.removeItem(SESSION_KEY);
      }
    } catch (_) {
      /* ignore */
    }
  }

  function logout() {
    clearAutoAudio();
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {
      /* ignore */
    }
    currentAccount = null;
    activeLessonUnit = null;
    quizCtx = null;
    const lp = $("log-pass");
    if (lp) lp.value = "";
    $("app-shell").classList.add("hidden");
    $("mobile-nav").classList.add("hidden");
    $("mobile-drawer").classList.add("hidden");
    $("auth-gate").classList.remove("hidden");
    applyTheme("plum-pastel");
    switchAuthTab("login");
    renderSavedAccounts();
  }

  // ===================================================================
  // CURRICULUM (18 UNITS) & LESSON PREVIEW
  // ===================================================================
  function isUnitUnlocked(index) {
    if (!currentAccount) return false;
    if (currentAccount.state.freeMode) return true;
    if (index === 0) return true;
    const prev = ALL_UNITS[index - 1];
    return Boolean(
      prev && currentAccount.state.completedUnits.includes(prev.uid),
    );
  }

  function makeUnitCardHTML(u, idx) {
    const done = currentAccount.state.completedUnits.includes(u.uid);
    const unlocked = isUnitUnlocked(idx);
    const lisCnt = u.questions.filter((q) => q.type === "listen" || q.type === "dictation").length;
    return `
      <div class="unit-card ${done ? "done" : ""} ${!unlocked ? "locked" : ""}">
        <div class="u-top">
          <span class="u-step">${esc(u.stepLabel)}</span>
          <span class="u-cefr">${esc(u.cefr)} ${done ? "\u00b7 \u2713" : ""}</span>
        </div>
        <div class="u-title">${esc(u.title)}</div>
        <div class="u-desc">${esc(u.desc)}</div>
        <div class="u-meta">
          <span>${u.questions.length} soal (${lisCnt} audio)</span>
          <span>+${u.xp} XP</span>
        </div>
        <button class="btn-primary small u-btn" data-open-unit="${esc(u.uid)}" ${!unlocked ? "disabled" : ""}>
          ${done
            ? '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg> Ulangi Unit'
            : unlocked
              ? 'Belajar Sekarang &rarr;'
              : '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Selesaikan sebelumnya'}
        </button>
      </div>
    `;
  }

  function bindUnitButtons(root) {
    root.querySelectorAll("[data-open-unit]").forEach((btn) => {
      btn.onclick = () => openLesson(btn.dataset.openUnit);
    });
  }

  function renderDashboardPreview() {
    if (!currentAccount) return;
    const done = currentAccount.state.completedUnits;
    let firstUndone = ALL_UNITS.findIndex((u) => !done.includes(u.uid));
    if (firstUndone < 0) firstUndone = Math.max(0, ALL_UNITS.length - 4);
    const start = Math.max(0, firstUndone - 1);
    const slice = ALL_UNITS.slice(start, start + 4);
    const box = $("dash-unit-preview");
    if (!box) return;
    box.innerHTML = slice
      .map((u) => makeUnitCardHTML(u, ALL_UNITS.indexOf(u)))
      .join("");
    bindUnitButtons(box);
  }

  function renderCurriculum() {
    if (!currentAccount) return;
    const box = $("all-units-container");
    if (!box) return;
    const filtered = ALL_UNITS.map((u, idx) => ({ u, idx })).filter(
      ({ u }) => curFilter === "all" || u.cefr === curFilter,
    );

    const found = filtered.filter(({ u }) => u.isFoundation);
    const main = filtered.filter(({ u }) => !u.isFoundation);
    let html = "";
    if (found.length) {
      html += `<div class="stage-heading">Tahap 1 \u00b7 8 Fondasi Pemula (A0 \u2192 A1)</div>`;
      html += `<div class="unit-grid">${found.map(({ u, idx }) => makeUnitCardHTML(u, idx)).join("")}</div>`;
    }
    if (main.length) {
      html += `<div class="stage-heading">Tahap 2 \u00b7 10 Misi Inti (A1 \u2192 C1)</div>`;
      html += `<div class="unit-grid">${main.map(({ u, idx }) => makeUnitCardHTML(u, idx)).join("")}</div>`;
    }
    box.innerHTML =
      html || `<p class="panel-sub">Tidak ada unit pada filter ini.</p>`;
    bindUnitButtons(box);
  }

  function openLesson(uid) {
    const unit = ALL_UNITS.find((u) => u.uid === String(uid));
    if (!unit) return;
    activeLessonUnit = unit;
    setText("lesson-cefr", `${unit.stepLabel} · ${unit.cefr}`);
    setText("lesson-qcount", `${unit.questions.length} Soal`);
    setText("lesson-title", unit.lessonTitle || unit.title);
    setText("lesson-intro", unit.lessonIntro || unit.desc);
    const cardsBox = $("lesson-cards");
    if (cardsBox) {
      if (unit.lessonCards && unit.lessonCards.length) {
        cardsBox.innerHTML = unit.lessonCards
          .map(
            (c) => `
          <div class="l-card">
            <div class="l-card-top">
              <strong>${esc(c.en)}</strong>
              <button type="button" class="speak-btn" data-say="${esc(
                String(c.en || "")
                  .split("/")[0]
                  .trim(),
              )}" title="Dengar">${ICONS.volume}</button>
            </div>
            <div class="l-sub">${esc(c.sub || "")}</div>
            <div class="l-note">${esc(c.note || "")}</div>
          </div>
        `,
          )
          .join("");
        cardsBox.querySelectorAll("[data-say]").forEach((b) => {
          b.onclick = () => speak(b.dataset.say);
        });
      } else {
        cardsBox.innerHTML = "";
      }
    }
    showView("view-lesson");
  }

  // ===================================================================
  // QUIZ ENGINE (choice, listen, dictation, build [index-safe], typing)
  // ===================================================================
  function startQuiz(config) {
    clearAutoAudio();
    const bonusHearts =
      (currentAccount && currentAccount.state.extraHearts) || 0;
    quizCtx = {
      title: config.title,
      cefr: config.cefr || "A0",
      questions: Array.isArray(config.questions)
        ? config.questions.slice()
        : [],
      idx: 0,
      correctCount: 0,
      hearts: 5 + bonusHearts,
      usedExtra: false,
      xpReward: config.xpReward || 25,
      coinReward: config.coinReward || 15,
      unitUid: config.unitUid || null,
      isRemedial: Boolean(config.isRemedial),
      selectedOpt: null,
      builtIndices: [],
      poolWords: [],
      answered: false,
    };
    if (!quizCtx.questions.length) {
      toast("Belum ada soal pada sesi ini.");
      return;
    }
    showView("view-quiz");
    renderQuestion();
  }

  function renderQuestion() {
    clearAutoAudio();
    if (!quizCtx) return;
    const q = quizCtx.questions[quizCtx.idx];
    const total = quizCtx.questions.length;
    quizCtx.selectedOpt = null;
    quizCtx.builtIndices = [];
    quizCtx.answered = false;

    const bar = $("q-bar");
    if (bar) bar.style.width = `${Math.round((quizCtx.idx / total) * 100)}%`;
    setText("q-hearts-val", quizCtx.hearts);
    setText("q-cefr-tag", quizCtx.cefr);
    setText("q-type-tag", q.label || q.type);
    setText("q-num-tag", `${quizCtx.idx + 1}/${total}`);
    setText("q-prompt", q.prompt);

    $("q-audio-wrap").classList.add("hidden");
    $("q-options").classList.add("hidden");
    $("q-builder").classList.add("hidden");
    $("q-typing").classList.add("hidden");
    const fb = $("quiz-feedback");
    fb.classList.add("hidden");
    fb.classList.remove("ok", "err");
    setText("q-submit", "Periksa Jawaban");
    $("q-submit").disabled = true;

    if (q.audio) {
      $("q-audio-wrap").classList.remove("hidden");
      $("q-audio-btn").onclick = () => speak(q.audio);
      $("q-audio-slow").onclick = () => speak(q.audio, 0.65);
      autoAudioTimer = setTimeout(() => {
        if (activeView === "view-quiz" && quizCtx) speak(q.audio);
      }, 220);
    }

    if (q.type === "choice" || q.type === "listen") {
      const box = $("q-options");
      box.classList.remove("hidden");
      box.innerHTML = (q.options || [])
        .map(
          (opt, i) => `
        <button type="button" class="opt-btn" data-opt="${esc(opt)}" data-idx="${i}">${esc(opt)}</button>
      `,
        )
        .join("");
      box.querySelectorAll(".opt-btn").forEach((b) => {
        b.onclick = () => {
          if (quizCtx.answered) return;
          box
            .querySelectorAll(".opt-btn")
            .forEach((x) => x.classList.remove("selected"));
          b.classList.add("selected");
          quizCtx.selectedOpt = b.dataset.opt;
          $("q-submit").disabled = false;
        };
      });
    } else if (q.type === "build") {
      $("q-builder").classList.remove("hidden");
      quizCtx.poolWords = shuffle(q.words || []);
      renderBuildChips();
    } else if (q.type === "typing" || q.type === "dictation") {
      $("q-typing").classList.remove("hidden");
      const inp = $("t-input");
      inp.value = "";
      inp.placeholder =
        q.type === "dictation"
          ? "Ketik kalimat/kata yang kamu dengar..."
          : "Ketik jawabanmu...";
      setText("t-hint", q.hint ? `Petunjuk: ${q.hint}` : "");
      inp.oninput = () => {
        $("q-submit").disabled = inp.value.trim().length === 0;
      };
      inp.onkeydown = (e) => {
        if (e.key === "Enter" && !$("q-submit").disabled) submitQuizStep();
      };
      setTimeout(() => {
        if (activeView === "view-quiz") inp.focus();
      }, 100);
    }
  }

  function renderBuildChips() {
    const slots = $("b-slots");
    const bank = $("b-bank");
    if (!slots || !bank) return;
    if (!quizCtx.builtIndices.length) {
      slots.innerHTML = `<span class="t-hint">Klik kata di bawah untuk menyusun kalimat...</span>`;
    } else {
      slots.innerHTML = quizCtx.builtIndices
        .map(
          (poolIdx, pos) => `
        <button type="button" class="w-chip placed" data-pos="${pos}">${esc(quizCtx.poolWords[poolIdx])}</button>
      `,
        )
        .join("");
      slots.querySelectorAll(".w-chip").forEach((b) => {
        b.onclick = () => {
          if (quizCtx.answered) return;
          quizCtx.builtIndices.splice(parseInt(b.dataset.pos, 10), 1);
          renderBuildChips();
        };
      });
    }
    bank.innerHTML = quizCtx.poolWords
      .map(
        (w, i) => `
      <button type="button" class="w-chip" data-pidx="${i}" ${quizCtx.builtIndices.includes(i) ? "disabled" : ""}>${esc(w)}</button>
    `,
      )
      .join("");
    bank.querySelectorAll(".w-chip").forEach((b) => {
      b.onclick = () => {
        if (quizCtx.answered) return;
        quizCtx.builtIndices.push(parseInt(b.dataset.pidx, 10));
        renderBuildChips();
      };
    });
    $("q-submit").disabled = quizCtx.builtIndices.length === 0;
  }

  function addRemedial(q, cefr) {
    const st = currentAccount.state;
    const key = q.prompt + "||" + q.answer;
    if (st.remedial.some((r) => r.prompt + "||" + r.answer === key)) return;
    st.remedial.unshift({
      ...q,
      cefr: cefr || "A0",
      savedAt: new Date().toLocaleDateString("id-ID"),
    });
    if (st.remedial.length > 40) st.remedial.pop();
  }

  function submitQuizStep() {
    if (!quizCtx) return;
    const q = quizCtx.questions[quizCtx.idx];
    if (quizCtx.answered) {
      quizCtx.idx += 1;
      if (quizCtx.hearts <= 0 || quizCtx.idx >= quizCtx.questions.length) {
        finishQuiz();
      } else {
        renderQuestion();
      }
      return;
    }

    let ok = false;
    let userAns = "";
    if (q.type === "choice" || q.type === "listen") {
      userAns = quizCtx.selectedOpt || "";
      ok = userAns === q.answer;
      document.querySelectorAll("#q-options .opt-btn").forEach((b) => {
        b.disabled = true;
        if (b.dataset.opt === q.answer) b.classList.add("correct");
        else if (b.dataset.opt === userAns && !ok) b.classList.add("wrong");
      });
    } else if (q.type === "build") {
      userAns = quizCtx.builtIndices.map((i) => quizCtx.poolWords[i]).join(" ");
      ok = norm(userAns) === norm(q.answer);
    } else {
      userAns = $("t-input").value.trim();
      ok = norm(userAns) === norm(q.answer);
    }

    quizCtx.answered = true;
    const st = currentAccount.state;
    st.answered = (st.answered || 0) + 1;

    const fb = $("quiz-feedback");
    fb.classList.remove("hidden");
    if (ok) {
      st.correct = (st.correct || 0) + 1;
      quizCtx.correctCount += 1;
      if (q.type === "dictation") {
        st.dictCorrect = (st.dictCorrect || 0) + 1;
        st.daily.dictToday = (st.daily.dictToday || 0) + 1;
      }
      fb.classList.add("ok");
      setText("fb-head", "Benar! Mantap sekali.");
      setText("fb-body", q.note || `Jawaban tepat: ${q.answer}`);
      playSfx("ok");
      if (quizCtx.isRemedial) {
        st.remedial = st.remedial.filter(
          (r) => !(r.prompt === q.prompt && r.answer === q.answer),
        );
      }
    } else {
      quizCtx.hearts = Math.max(0, quizCtx.hearts - 1);
      if (st.extraHearts > 0 && !quizCtx.usedExtra && quizCtx.hearts < 5) {
        st.extraHearts -= 1;
        quizCtx.usedExtra = true;
        toast("Nyawa Ekstra terpakai.");
      }
      setText("q-hearts-val", quizCtx.hearts);
      fb.classList.add("err");
      setText("fb-head", `Kurang tepat — Jawaban benar: "${q.answer}"`);
      setText(
        "fb-body",
        q.note ||
          "Soal ini sudah disimpan otomatis ke tab Remedial agar bisa diulang.",
      );
      addRemedial(q, quizCtx.cefr);
      playSfx("err");
    }

    saveCurrent();
    refreshHUD();
    const isEnd =
      quizCtx.hearts <= 0 || quizCtx.idx >= quizCtx.questions.length - 1;
    setText("q-submit", isEnd ? "Lihat Hasil →" : "Soal Berikutnya →");
  }

  function finishQuiz() {
    clearAutoAudio();
    const bar = $("q-bar");
    if (bar) bar.style.width = "100%";
    const total = quizCtx.questions.length || 1;
    const acc = Math.round((quizCtx.correctCount / total) * 100);
    const passed = quizCtx.hearts > 0 && acc >= 50;
    const st = currentAccount.state;
    const xpGain = passed
      ? quizCtx.xpReward
      : Math.round(quizCtx.xpReward * 0.35);
    const coinGain = passed ? quizCtx.coinReward : 5;

    if (passed && quizCtx.unitUid) {
      if (!st.completedUnits.includes(quizCtx.unitUid)) {
        st.completedUnits.push(quizCtx.unitUid);
      }
      st.daily.unitsToday = (st.daily.unitsToday || 0) + 1;
    }

    addXP(xpGain, coinGain, false);

    setText("m-chip", passed ? "SELESAI" : "COBA LAGI");
    setText("m-title", passed ? "Kerja Bagus!" : "Hampir Berhasil!");
    setText(
      "m-msg",
      passed
        ? `Kamu menyelesaikan "${quizCtx.title}" dengan baik.`
        : "Tidak apa-apa — baca ringkasan materinya sebentar atau ulangi di tab Remedial.",
    );
    setText("m-xp", `+${xpGain}`);
    setText("m-coins", `+${coinGain}`);
    setText("m-acc", `${acc}%`);
    $("result-modal").classList.remove("hidden");

    if (passed) {
      playSfx("win");
      fireConfetti();
    }
  }

  // ===================================================================
  // VAULT 13.340+ BANK & V1–V2–V3
  // ===================================================================
  function getFilteredBank() {
    if (typeof ENGLISH_BANK === "undefined") return [];
    const cefr = $("bank-cefr").value;
    const vmode = $("bank-verb-mode").value;
    const reg = $("bank-reg").value;
    const q = $("bank-search").value.trim().toLowerCase();

    return ENGLISH_BANK.filter((item) => {
      if (cefr !== "all" && item.cefr !== cefr) return false;
      if (vmode !== "all" && item.cat !== vmode) return false;
      if (reg !== "all") {
        if (item.cat !== "Verb V1-V2-V3") return false;
        const isReg = isRegularVerbEntry(item);
        if (reg === "regular" && !isReg) return false;
        if (reg === "irregular" && isReg) return false;
      }
      if (q) {
        const hay =
          `${item.en || ""} ${item.id_meaning || ""} ${item.v1 || ""} ${item.v2 || ""} ${item.v3 || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  const makeFavKey = (item) => `${item.cefr}|${item.cat}|${item.en}`;

  function renderBank(resetPage = true) {
    if (resetPage) bankPage = 1;
    bankFiltered = getFilteredBank();
    const total = bankFiltered.length;
    const totalSource =
      typeof ENGLISH_BANK !== "undefined"
        ? ENGLISH_BANK.length
        : DEFAULT_BANK_EST;
    const maxPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (bankPage > maxPage) bankPage = maxPage;
    if (bankPage < 1) bankPage = 1;

    setText(
      "bank-status",
      `Menampilkan ${fmtNum(total)} entri dari ${fmtNum(totalSource)} data FluentLab`,
    );
    setText("page-info", `Hal ${bankPage} / ${maxPage}`);
    $("prev-page").disabled = bankPage <= 1;
    $("next-page").disabled = bankPage >= maxPage;

    const slice = bankFiltered.slice(
      (bankPage - 1) * PAGE_SIZE,
      bankPage * PAGE_SIZE,
    );
    const favKeys = new Set(currentAccount.state.favs.map((f) => f.key));
    const list = $("bank-list");
    if (!slice.length) {
      list.innerHTML = `<div class="list-row"><span class="panel-sub">Tidak ada kata yang cocok dengan pencarianmu.</span></div>`;
      return;
    }

    list.innerHTML = slice
      .map((item, idx) => {
        const fk = makeFavKey(item);
        const isFav = favKeys.has(fk);
        const isTbl = item.cat === "Verb V1-V2-V3";
        const isReg = isRegularVerbEntry(item);
        return `
        <div class="bank-item">
          <div class="b-left">
            <div class="b-badges">
              <span class="b-badge">${esc(item.cefr)}</span>
              <span class="b-badge cat">${esc(item.cat)}</span>
              ${isTbl ? `<span class="b-badge ${isReg ? "reg" : "irr"}">${isReg ? "Regular" : "Irregular"}</span>` : ""}
            </div>
            <div class="b-en">${esc(item.en)}</div>
            <div class="b-id">${esc(item.id_meaning)}</div>
            ${isTbl ? `<div class="v-pills"><span class="v-pill">V1: ${esc(item.v1)}</span><span class="v-pill">V2: ${esc(item.v2)}</span><span class="v-pill">V3: ${esc(item.v3)}</span></div>` : ""}
          </div>
          <div class="b-actions">
            <button type="button" class="speak-btn" data-bsay="${idx}" title="Dengar">${ICONS.volume}</button>
            <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-bfav="${idx}" title="Simpan Favorit">${isFav ? ICONS.starFill : ICONS.star}</button>
          </div>
        </div>
      `;
      })
      .join("");

    list.querySelectorAll("[data-bsay]").forEach((b) => {
      b.onclick = () => {
        const it = slice[parseInt(b.dataset.bsay, 10)];
        speak(
          it.cat === "Verb V1-V2-V3" ? `${it.v1}, ${it.v2}, ${it.v3}` : it.en,
        );
      };
    });
    list.querySelectorAll("[data-bfav]").forEach((b) => {
      b.onclick = () => {
        const it = slice[parseInt(b.dataset.bfav, 10)];
        toggleFav(it);
        renderBank(false);
      };
    });
  }

  function toggleFav(item) {
    const st = currentAccount.state;
    const key = makeFavKey(item);
    const idx = st.favs.findIndex((f) => f.key === key);
    if (idx >= 0) {
      st.favs.splice(idx, 1);
      toast("Dihapus dari Favorit.");
    } else {
      st.favs.unshift({
        key,
        en: item.en,
        id_meaning: item.id_meaning,
        cefr: item.cefr,
        cat: item.cat,
        v1: item.v1,
        v2: item.v2,
        v3: item.v3,
      });
      toast("Disimpan ke Favorit.");
    }
    checkBadges(true);
    saveCurrent();
    refreshHUD();
  }

  function launchBankQuiz() {
    const pool = getFilteredBank();
    if (pool.length < 4) {
      toast("Minimal 4 kata di filter ini untuk membuat kuis.");
      return;
    }
    const picks = shuffle(pool).slice(0, 6);
    const qs = picks.map((item, i) => {
      const distractors = shuffle(
        pool.filter((x) => x.id_meaning !== item.id_meaning),
      )
        .slice(0, 3)
        .map((x) => x.id_meaning);
      while (distractors.length < 3) distractors.push("Arti lainnya");
      const opts = shuffle([item.id_meaning, ...distractors]);
      if (item.cat === "Verb V1-V2-V3" && item.v2 && i % 2 === 1) {
        const v2Str = String(item.v2);
        return {
          type: "typing",
          label: "Bank V2",
          prompt: `Tulis bentuk Verb 2 dari "${item.v1}" (${item.id_meaning})`,
          answer: v2Str,
          hint: `Awalan: ${v2Str.charAt(0)}___`,
          note: `${item.v1} → ${item.v2} → ${item.v3}`,
        };
      }
      if (i % 3 === 0) {
        return {
          type: "listen",
          label: "Listening Vault",
          prompt: "Dengarkan audio dari Vault 13K+ lalu pilih artinya:",
          audio: item.cat === "Verb V1-V2-V3" ? item.v1 : item.en,
          options: opts,
          answer: item.id_meaning,
          note: `${item.en} = ${item.id_meaning}`,
        };
      }
      return {
        type: "choice",
        label: `Vault ${item.cefr}`,
        prompt: `Apa arti dari: "${item.en}"?`,
        options: opts,
        answer: item.id_meaning,
        note: `${item.en} = ${item.id_meaning}`,
      };
    });
    startQuiz({
      title: "Latihan Cepat Vault 13K+",
      cefr: $("bank-cefr").value === "all" ? "MIX" : $("bank-cefr").value,
      questions: qs,
      xpReward: 25,
      coinReward: 15,
    });
  }

  // ===================================================================
  // ANALYTICS & BACKUP JSON
  // ===================================================================
  function renderAnalytics() {
    if (!currentAccount) return;
    const st = currentAccount.state;
    const acc = st.answered ? Math.round((st.correct / st.answered) * 100) : 0;
    setText("an-acc", `${acc}%`);
    setText("an-q", st.answered || 0);
    setText("an-lis", (st.dictCorrect || 0) + (st.storiesDone.length || 0));
    setText("an-st-sub", `${st.storiesDone.length} cerita audio selesai`);
    setText("an-fc", st.flashKnown || 0);
    setText("an-rp-sub", `${st.roleplaysDone.length} roleplay selesai`);
    setText(
      "an-acct-info",
      `${currentAccount.name} (@${currentAccount.username}) · Kode Undangan: ${currentAccount.refCode} · ${currentAccount.isGuest ? "Mode Tamu" : "Akun Tersimpan"}`,
    );

    const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const entries = [];
    for (let i = -6; i <= 0; i++) {
      const k = todayKey(i);
      const d = new Date();
      d.setDate(d.getDate() + i);
      entries.push({
        label: days[d.getDay()],
        val: (st.xpHistory && st.xpHistory[k]) || 0,
      });
    }
    const maxV = Math.max(20, ...entries.map((e) => e.val));
    setHtml(
      "xp-bar-chart",
      entries
        .map(
          (e) => `
      <div class="bar-col">
        <span class="bar-val">${e.val}</span>
        <div class="bar-fill" style="height:${Math.max(5, Math.round((e.val / maxV) * 100))}%"></div>
        <span class="bar-lbl">${e.label}</span>
      </div>
    `,
        )
        .join(""),
    );

    const levels = ["A0", "A1", "A2", "B1", "B2", "C1"];
    setHtml(
      "cefr-breakdown",
      levels
        .map((lv) => {
          const group = ALL_UNITS.filter((u) => u.cefr === lv);
          const done = group.filter((u) =>
            st.completedUnits.includes(u.uid),
          ).length;
          const pct = group.length
            ? Math.round((done / group.length) * 100)
            : 0;
          return `
        <div class="cefr-row">
          <span>${lv}</span>
          <div class="cefr-track"><div class="cefr-fill" style="width:${pct}%"></div></div>
          <span>${done}/${group.length}</span>
        </div>
      `;
        })
        .join(""),
    );
  }

  function exportBackup() {
    if (!currentAccount) return;
    const blob = new Blob([JSON.stringify(currentAccount, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `fluentlab_backup_${currentAccount.username}_${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("File backup JSON berhasil diunduh.");
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        if (!obj || !obj.state || typeof obj.state.xp !== "number")
          throw new Error("Format tidak valid");
        currentAccount.state = ensureStateShape(obj.state);
        saveCurrent();
        refreshHUD();
        renderAnalytics();
        toast("Backup progres berhasil diimpor.");
        fireConfetti();
      } catch (_) {
        toast("File backup tidak valid.");
      }
    };
    reader.readAsText(file);
  }

  // ===================================================================
  // MODALS (Profile & Invite)
  // ===================================================================
  function openProfileModal() {
    if (!currentAccount) return;
    selectedProfAvatar = currentAccount.avatar || DEFAULT_AVATAR;
    $("prof-name").value = currentAccount.name;
    $("prof-goal").value = String(currentAccount.goal || 10);
    $("prof-newpass").value = "";
    const avs = Array.from(
      new Set([...(currentAccount.state.ownedAvatars || []), DEFAULT_AVATAR]),
    );
    const box = $("prof-avatars");
    const render = () => {
      box.innerHTML = avs
        .map(
          (av) =>
            `<button type="button" class="av-opt ${av === selectedProfAvatar ? "active" : ""}" data-pav="${esc(av)}">${esc(av)}</button>`,
        )
        .join("");
      box.querySelectorAll(".av-opt").forEach((b) => {
        b.onclick = () => {
          selectedProfAvatar = b.dataset.pav;
          render();
        };
      });
    };
    render();
    $("profile-modal").classList.remove("hidden");
  }

  function openInviteModal() {
    if (!currentAccount) return;
    const code = currentAccount.refCode || "FL-SERU";
    setText("inv-code", code);
    const bankCount =
      typeof ENGLISH_BANK !== "undefined"
        ? ENGLISH_BANK.length
        : DEFAULT_BANK_EST;
    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    $("inv-msg").value =
      `Yuk belajar bahasa Inggris bareng dari nol sampai jago di FluentLab! Ada 18 unit bertahap, Poster TO BE lengkap, Listening Gym, 6 Mini-Game & ${fmtNum(bankCount)}+ bank kata.\n\nLink: ${baseUrl}?ref=${code}\nKode Undangan: ${code} (Bonus +50 Koin!)`;
    $("invite-modal").classList.remove("hidden");
  }

  // ===================================================================
  // WIRE GLOBAL EVENTS
  // ===================================================================
  function bindGlobalEvents() {
    document.querySelectorAll("[data-view]").forEach((el) => {
      el.addEventListener("click", () => showView(el.dataset.view));
    });
    document.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => showView(el.dataset.goto));
    });

    $("m-menu-btn").onclick = () =>
      $("mobile-drawer").classList.remove("hidden");
    $("drawer-close").onclick = () =>
      $("mobile-drawer").classList.add("hidden");
    $("dr-invite").onclick = () => {
      $("mobile-drawer").classList.add("hidden");
      openInviteModal();
    };
    $("dr-logout").onclick = logout;

    $("speed-toggle").onclick = () => {
      if (!currentAccount) return;
      const cur = currentAccount.state.speechRate;
      const next = SPEEDS[(SPEEDS.indexOf(cur) + 1) % SPEEDS.length];
      currentAccount.state.speechRate = next;
      saveCurrent();
      refreshHUD();
      toast(`Kecepatan audio: ${next}x`);
    };

    $("sfx-toggle").onclick = () => {
      if (!currentAccount) return;
      currentAccount.state.sfxEnabled = !currentAccount.state.sfxEnabled;
      saveCurrent();
      refreshHUD();
      toast(
        currentAccount.state.sfxEnabled
          ? "Efek suara aktif."
          : "Efek suara dimatikan.",
      );
    };

    document.querySelectorAll(".t-dot").forEach((dot) => {
      dot.onclick = () => {
        if (!currentAccount) return;
        const name = dot.dataset.themeSet;
        if (!currentAccount.state.ownedThemes.includes(name)) {
          toast("Beli tema ini dulu di menu Misi & Toko → Toko Koin.");
          return;
        }
        currentAccount.state.theme = name;
        saveCurrent();
        applyTheme(name);
      };
    });

    $("continue-btn").onclick = () => {
      const nextU =
        ALL_UNITS.find(
          (u) => !currentAccount.state.completedUnits.includes(u.uid),
        ) || ALL_UNITS[0];
      if (nextU) openLesson(nextU.uid);
    };

    $("toggle-free-mode").onchange = (e) => {
      currentAccount.state.freeMode = e.target.checked;
      saveCurrent();
      renderCurriculum();
      toast(
        e.target.checked
          ? "Semua 18 unit terbuka."
          : "Mode belajar berurutan aktif.",
      );
    };

    document.querySelectorAll("#level-filters .f-pill").forEach((p) => {
      p.onclick = () => {
        document
          .querySelectorAll("#level-filters .f-pill")
          .forEach((x) => x.classList.remove("active"));
        p.classList.add("active");
        curFilter = p.dataset.filter;
        renderCurriculum();
      };
    });

    ["bank-cefr", "bank-verb-mode", "bank-reg"].forEach((id) => {
      $(id).onchange = () => renderBank(true);
    });
    let srchTimer = null;
    $("bank-search").oninput = () => {
      clearTimeout(srchTimer);
      srchTimer = setTimeout(() => renderBank(true), 180);
    };
    $("prev-page").onclick = () => {
      bankPage -= 1;
      renderBank(false);
    };
    $("next-page").onclick = () => {
      bankPage += 1;
      renderBank(false);
    };
    $("jump-page-btn").onclick = () => {
      const val = parseInt($("jump-page-inp").value, 10);
      if (val >= 1) {
        bankPage = val;
        renderBank(false);
      }
    };
    $("btn-quiz-from-bank").onclick = launchBankQuiz;

    $("lesson-back").onclick = () => showView("view-curriculum");
    $("lesson-start-quiz").onclick = () => {
      if (!activeLessonUnit) return;
      startQuiz({
        title: `${activeLessonUnit.stepLabel}: ${activeLessonUnit.title}`,
        cefr: activeLessonUnit.cefr,
        questions: activeLessonUnit.questions,
        xpReward: activeLessonUnit.xp,
        coinReward: activeLessonUnit.coins,
        unitUid: activeLessonUnit.uid,
      });
    };
    $("q-submit").onclick = submitQuizStep;
    $("quit-quiz").onclick = () => {
      clearAutoAudio();
      showView("view-curriculum");
    };
    $("m-close").onclick = () => {
      $("result-modal").classList.add("hidden");
      showView("view-curriculum");
    };

    $("btn-invite").onclick = openInviteModal;
    $("inv-close").onclick = () => $("invite-modal").classList.add("hidden");
    $("inv-copy-code").onclick = () =>
      copyText($("inv-code").textContent, "Kode undangan disalin.");
    $("inv-copy-msg").onclick = () =>
      copyText($("inv-msg").value, "Pesan undangan disalin.");
    $("btn-logout").onclick = logout;
    $("btn-upgrade-guest").onclick = () => {
      clearAutoAudio();
      $("app-shell").classList.add("hidden");
      $("mobile-nav").classList.add("hidden");
      $("auth-gate").classList.remove("hidden");
      switchAuthTab("register");
      showAuthAlert(
        "Buat akun sekarang — semua progres Mode Tamu otomatis ikut dipindahkan.",
        true,
      );
    };

    $("btn-open-profile").onclick = openProfileModal;
    $("btn-edit-profile-2").onclick = openProfileModal;
    $("prof-close").onclick = () => $("profile-modal").classList.add("hidden");
    $("profile-form").onsubmit = async (e) => {
      e.preventDefault();
      currentAccount.name = $("prof-name").value.trim() || currentAccount.name;
      currentAccount.goal = parseInt($("prof-goal").value, 10) || 10;
      currentAccount.avatar = selectedProfAvatar;
      const np = $("prof-newpass").value;
      if (np && np.length >= 4 && !currentAccount.isGuest) {
        currentAccount.passHash = await hashPw(np);
      }
      saveCurrent();
      refreshHUD();
      $("profile-modal").classList.add("hidden");
      toast("Profil diperbarui.");
    };

    $("btn-export-json").onclick = exportBackup;
    $("inp-import-json").onchange = (e) => {
      if (e.target.files && e.target.files[0]) importBackup(e.target.files[0]);
      e.target.value = "";
    };
    $("reset-btn").onclick = () => {
      if (!confirm("Yakin mau reset semua progres akun ini kembali ke 0?"))
        return;
      currentAccount.state = defaultState("zero");
      saveCurrent();
      refreshHUD();
      renderAnalytics();
      toast("Progres akun direset.");
    };
  }

  // Expose bridge for features.js
  window.FL = {
    $,
    esc,
    norm,
    shuffle,
    speak,
    playSfx,
    fireConfetti,
    toast,
    getAccount: () => currentAccount,
    getState: () => (currentAccount ? currentAccount.state : null),
    getAllUnits: () => ALL_UNITS,
    getAllAccounts: () => loadAccounts(),
    isRegularVerbEntry,
    saveCurrent,
    addXP,
    checkBadges,
    refreshHUD,
    applyTheme,
    showView,
    startQuiz,
    openLesson,
    computeLevelInfo,
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindGlobalEvents();
    initAuth();
  });
})();
