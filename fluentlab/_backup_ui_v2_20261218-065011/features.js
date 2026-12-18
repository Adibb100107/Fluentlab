/* =====================================================================
   FluentLab Studio — Rich Features Module (features.js)
   Poster Lab (TO BE + 3 bonus), Listening Gym, 6 Mini-Games,
   Flashcard 3D, Studio Bicara (Roleplay + Shadowing Mic),
   Misi/Lencana/Toko/Leaderboard, Koleksi/Remedial/Catatan
   ===================================================================== */

(function () {
  "use strict";

  const F = () => window.FL;
  const $ = (id) => F().$(id);
  const esc = (s) => F().esc(s);
  const norm = (s) => F().norm(s);
  const shuffle = (a) => F().shuffle(a);
  const speak = (t, r) => F().speak(t, r);
  const toast = (m) => F().toast(m);

  let activePoster = "tobe";
  let drillIdx = 0;
  let drillAnswered = false;
  let drillOrder = [];

  // Listening Gym state
  let activeListenTab = "stories";
  let curStory = null;
  let storyAnsMap = {};
  let dictPool = [];
  let dictIdx = 0;
  let speedCur = null;
  let speedLocked = false;

  // Game Arena state
  let gameTimerId = null;
  let gm = null;

  // Flashcard state
  let fcCards = [];
  let fcIdx = 0;

  // Speaking state
  let activeSpeakTab = "roleplay";
  let curRP = null;
  let rpStep = 0;

  // Collection state
  let activeColTab = "favs";
  let editingNoteId = null;

  // ===================================================================
  // 1. POSTER LAB (TO BE @laiss.yah + Pronouns + SVO + 40 Irregular Verbs)
  // ===================================================================
  function renderPosterTab() {
    document.querySelectorAll("#poster-tabs .f-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.poster === activePoster);
    });
    const stage = $("poster-stage");
    $("poster-drill-box").classList.toggle("hidden", activePoster !== "tobe");

    if (activePoster === "tobe") {
      const P = TO_BE_POSTER;
      stage.innerHTML = `
        <article class="tobe-poster">
          <div class="tp-hero">
            <div class="tp-title">${esc(P.title)}</div>
            <div class="tp-sub">${esc(P.subtitle)}</div>
            <div>
              <span class="tp-tag">${esc(P.tagline)}</span>
              <span class="tp-bubble">💬 ${esc(P.bubble)}</span>
            </div>
          </div>

          <div class="tp-what">
            <h3>${esc(P.whatIsTitle)}</h3>
            <p>${esc(P.whatIsBody)}</p>
          </div>

          <div class="tp-summary-grid">
            ${P.summary.map((s) => `
              <div class="tp-card ${s.color}">
                <span class="tp-pill">${esc(s.form)}</span>
                <small>${esc(s.use)}</small>
                <div class="tp-formula">${esc(s.formula)}</div>
                <div class="tp-ex-row">
                  <div><b>${esc(s.ex)}</b><span>${esc(s.id)}</span></div>
                  <button type="button" class="speak-btn" data-psay="${esc(s.ex)}">🔊</button>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="tp-two">
            <div class="tp-box">
              <div class="tp-sec-head">✨ 1. PENGGUNAAN "TO BE"</div>
              <div class="tp-usage-list">
                ${P.usages.map((u) => `
                  <div class="tp-usage">
                    <div class="top"><span>${u.icon} ${u.n}. ${esc(u.label)}</span><button type="button" class="speak-btn" style="width:28px;height:28px;font-size:13px" data-psay="${esc(u.ex)}">🔊</button></div>
                    <em>${esc(u.ex)}</em>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="tp-box">
              <div class="tp-sec-head">🧩 2. POLA KALIMAT "TO BE"</div>
              ${P.patterns.map((pt) => `
                <div class="tp-pat-row ${pt.badge}">
                  <div>
                    <strong>${esc(pt.type)}</strong>
                    <div style="font-size:12.2px;opacity:.85">${esc(pt.formula)}</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px">
                    <b style="font-size:12.8px">${esc(pt.ex)}</b>
                    <button type="button" class="speak-btn" style="width:28px;height:28px;font-size:13px" data-psay="${esc(pt.ex)}">🔊</button>
                  </div>
                </div>
              `).join("")}
              <div class="tp-tables">
                <table class="tp-mini-tbl">
                  <thead><tr><th colspan="2">PRESENT (Sekarang)</th></tr></thead>
                  <tbody>${P.presentTable.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join("")}</tbody>
                </table>
                <table class="tp-mini-tbl">
                  <thead><tr><th colspan="2">PAST (Lampau)</th></tr></thead>
                  <tbody>${P.pastTable.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join("")}</tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="tp-two">
            <div class="tp-box">
              <div class="tp-sec-head">💬 3. CONTOH KALIMAT</div>
              <div class="tp-ex-grid">
                ${P.examples.map((e) => `
                  <div class="tp-ex-item">
                    <div><b>${esc(e.en)}</b><span>${esc(e.id)} (${e.tense})</span></div>
                    <button type="button" class="speak-btn" data-psay="${esc(e.en)}">🔊</button>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="tp-box">
              <div class="tp-sec-head">📌 4. CATATAN PENTING</div>
              <ol class="tp-note-list">
                ${P.notes.map((n) => `<li>${esc(n)}</li>`).join("")}
              </ol>
            </div>
          </div>

          <div class="tp-two">
            <div class="tp-box">
              <div class="tp-sec-head">⚡ 5. JAWABAN SINGKAT (PRESENT)</div>
              <table class="tp-short-tbl">
                <thead><tr><th>Pertanyaan</th><th>Jawaban Singkat</th></tr></thead>
                <tbody>${P.shortPresent.map(([q, a]) => `<tr><td><b>${esc(q)}</b></td><td>${esc(a)}</td></tr>`).join("")}</tbody>
              </table>
            </div>
            <div class="tp-box">
              <div class="tp-sec-head">🕰️ 6. JAWABAN SINGKAT (PAST)</div>
              <table class="tp-short-tbl">
                <thead><tr><th>Pertanyaan</th><th>Jawaban Singkat</th></tr></thead>
                <tbody>${P.shortPast.map(([q, a]) => `<tr><td><b>${esc(q)}</b></td><td>${esc(a)}</td></tr>`).join("")}</tbody>
              </table>
            </div>
          </div>

          <div class="tp-footer-strip">
            <div>
              <h4>🧠 Trik Cepat Ingat</h4>
              <ul>${P.tricks.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>
            <div>
              <h4>✂️ Singkatan (Contractions)</h4>
              <ul>${P.contractions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
            </div>
            <div>
              <h4>✨ Contoh Ringkas</h4>
              <ul>${P.compactExamples.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="tp-credit">Inspirasi poster visual: @laiss.yah · Interactive Lab by FluentLab Studio</div>
        </article>
      `;
      bindPosterAudio(stage);
      if (!drillOrder.length) drillOrder = shuffle(TO_BE_DRILL);
      renderToBeDrill();
    } else if (activePoster === "pronouns") {
      const rows = [
        ["I", "Saya / Aku", "am / was", "I am happy today."],
        ["You", "Kamu / Kalian", "are / were", "You are my best friend."],
        ["We", "Kami / Kita", "are / were", "We are at school."],
        ["They", "Mereka", "are / were", "They are from Japan."],
        ["He", "Dia (laki-laki)", "is / was", "He is a doctor."],
        ["She", "Dia (perempuan)", "is / was", "She is very smart."],
        ["It", "Dia/Itu (benda, hewan, hari)", "is / was", "It is Monday today."]
      ];
      stage.innerHTML = `
        <article class="tobe-poster">
          <div class="tp-hero">
            <div class="tp-title" style="color:#3888d1">PRONOUNS</div>
            <div class="tp-sub">7 Kata Ganti Utama dalam Kalimat</div>
          </div>
          <div class="tp-ex-grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">
            ${rows.map(([p, id, tb, ex]) => `
              <div class="tp-ex-item" style="background:#f2f8ff;border-color:#b8d9f8">
                <div>
                  <strong style="font-size:18px;color:#1b5c8c">${p}</strong> <span style="font-weight:700">(${id})</span>
                  <div><span>TO BE: <b>${tb}</b></span></div>
                  <div style="margin-top:3px"><b>${ex}</b></div>
                </div>
                <button type="button" class="speak-btn" data-psay="${esc(ex)}">🔊</button>
              </div>
            `).join("")}
          </div>
        </article>
      `;
      bindPosterAudio(stage);
    } else if (activePoster === "svo") {
      const blocks = [
        { title: "1. Kalimat Sifat / Identitas (Tanpa Kata Kerja Aksi)", form: "Subjek + TO BE + Benda / Sifat / Tempat", ex: "She is a kind teacher.", id: "Dia adalah guru yang baik hati." },
        { title: "2. Kalimat Aksi Sekarang / Rutin (Verb 1)", form: "Subjek + V1 (+ s/es untuk He/She/It) + Objek", ex: "I drink water every morning.", id: "Saya minum air setiap pagi." },
        { title: "3. Kalimat Aksi Lampau (Verb 2)", form: "Subjek + Verb 2 + Objek / Waktu Lampau", ex: "We went to the mall yesterday.", id: "Kami pergi ke mall kemarin." },
        { title: "4. Kalimat Tanya Lampau (Did + V1!)", form: "Did + Subjek + Verb 1 + ... ?", ex: "Did you eat breakfast?", id: "Apakah kamu sarapan tadi?" },
        { title: "5. Kalimat Pengalaman / Sudah (Present Perfect)", form: "Subjek + have/has + Verb 3", ex: "She has seen that movie.", id: "Dia sudah menonton film itu." }
      ];
      stage.innerHTML = `
        <article class="tobe-poster">
          <div class="tp-hero">
            <div class="tp-title" style="color:#8159c7">RUMUS KALIMAT</div>
            <div class="tp-sub">Dari TO BE pelan-pelan ke V1, V2, V3</div>
          </div>
          <div class="stack-list">
            ${blocks.map((b) => `
              <div class="tp-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
                <div>
                  <h4 style="color:#5c3a82;margin-bottom:3px">${esc(b.title)}</h4>
                  <div class="tp-formula" style="display:inline-block;margin-bottom:4px">${esc(b.form)}</div>
                  <div><b>${esc(b.ex)}</b> — <span style="color:#6c5b53">${esc(b.id)}</span></div>
                </div>
                <button type="button" class="speak-btn" data-psay="${esc(b.ex)}">🔊</button>
              </div>
            `).join("")}
          </div>
        </article>
      `;
      bindPosterAudio(stage);
    } else if (activePoster === "irregular") {
      const irrs = (typeof ENGLISH_BANK !== "undefined"
        ? ENGLISH_BANK.filter((x) => x.cat === "Verb V1-V2-V3" && !F().isRegularVerbEntry(x))
        : []);
      stage.innerHTML = `
        <article class="tobe-poster">
          <div class="tp-hero">
            <div class="tp-title" style="color:#e07b5d">${irrs.length} IRREGULAR VERBS</div>
            <div class="tp-sub">Diambil langsung dari Vault 13,340+ FluentLab!</div>
          </div>
          <div class="tp-ex-grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">
            ${irrs.map((v) => `
              <div class="tp-ex-item" style="background:#fff6eb;border-color:#f3d2ad">
                <div>
                  <b>${esc(v.v1)} → ${esc(v.v2)} → ${esc(v.v3)}</b>
                  <span>${esc(v.id_meaning)} (${esc(v.cefr)})</span>
                </div>
                <button type="button" class="speak-btn" data-psay="${esc(v.v1 + ", " + v.v2 + ", " + v.v3)}">🔊</button>
              </div>
            `).join("")}
          </div>
        </article>
      `;
      bindPosterAudio(stage);
    }
  }

  function bindPosterAudio(root) {
    root.querySelectorAll("[data-psay]").forEach((b) => {
      b.onclick = () => speak(b.dataset.psay);
    });
  }

  function renderToBeDrill() {
    if (!drillOrder.length) drillOrder = shuffle(TO_BE_DRILL);
    const d = drillOrder[drillIdx % drillOrder.length];
    drillAnswered = false;
    const area = $("tobe-drill-area");
    area.innerHTML = `
      <div class="drill-card">
        <div class="panel-sub" style="margin-bottom:4px">Soal ${(drillIdx % drillOrder.length) + 1} / ${drillOrder.length}</div>
        <div class="drill-q">${esc(d.s)}</div>
        <div class="drill-opts">
          ${d.opts.map((o) => `<button type="button" class="opt-btn" data-dopt="${esc(o)}">${esc(o)}</button>`).join("")}
        </div>
        <div id="drill-fb" class="q-feedback hidden"></div>
      </div>
    `;
    area.querySelectorAll("[data-dopt]").forEach((btn) => {
      btn.onclick = () => {
        if (drillAnswered) return;
        drillAnswered = true;
        const ok = btn.dataset.dopt === d.a;
        const fb = $("drill-fb");
        fb.classList.remove("hidden", "ok", "err");
        area.querySelectorAll("[data-dopt]").forEach((x) => {
          x.disabled = true;
          if (x.dataset.dopt === d.a) x.classList.add("correct");
          else if (x === btn && !ok) x.classList.add("wrong");
        });
        if (ok) {
          fb.classList.add("ok");
          fb.innerHTML = `<strong>🎉 Benar! (+5 XP, +2 Koin)</strong><p>${esc(d.why)}</p><button type="button" class="btn-primary small" id="d-next" style="margin-top:8px">Soal Berikutnya →</button>`;
          F().playSfx("ok");
          F().addXP(5, 2, true);
        } else {
          fb.classList.add("err");
          fb.innerHTML = `<strong>Jawaban tepat: "${esc(d.a)}"</strong><p>${esc(d.why)}</p><button type="button" class="btn-primary small" id="d-next" style="margin-top:8px">Soal Berikutnya →</button>`;
          F().playSfx("err");
        }
        speak(d.s.replace("___", d.a));
        $("d-next").onclick = () => { drillIdx += 1; renderToBeDrill(); };
      };
    });
  }

  // ===================================================================
  // 2. LISTENING GYM (Cerita Audio + Lab Dikte + Speed Listening)
  // ===================================================================
  function renderListeningTab() {
    document.querySelectorAll("#listen-tabs .f-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.listenTab === activeListenTab);
    });
    $("listen-stories-pane").classList.toggle("hidden", activeListenTab !== "stories");
    $("listen-dictation-pane").classList.toggle("hidden", activeListenTab !== "dictation");
    $("listen-speed-pane").classList.toggle("hidden", activeListenTab !== "speed");

    if (activeListenTab === "stories") renderStoryList();
    if (activeListenTab === "dictation") renderDictation();
    if (activeListenTab === "speed") renderSpeedListen();
  }

  function renderStoryList() {
    const st = F().getState();
    if (curStory) {
      $("story-list").classList.add("hidden");
      $("story-player").classList.remove("hidden");
      renderStoryPlayer();
      return;
    }
    $("story-player").classList.add("hidden");
    $("story-list").classList.remove("hidden");
    $("story-list").innerHTML = LISTENING_STORIES.map((s) => {
      const done = st.storiesDone.includes(s.id);
      return `
        <div class="rp-card" data-open-story="${esc(s.id)}">
          <div class="u-top"><span class="rp-emo">${s.emoji}</span><span class="b-badge ${done ? "reg" : ""}">${esc(s.level)} ${done ? "• ✓" : ""}</span></div>
          <h4>${esc(s.title)}</h4>
          <p>Durasi ${esc(s.duration)} · 3 soal pemahaman + transkrip & terjemahan</p>
          <span class="gc-cta">${done ? "🔁 Putar Lagi" : "🎧 Mulai Dengar →"}</span>
        </div>
      `;
    }).join("");
    $("story-list").querySelectorAll("[data-open-story]").forEach((c) => {
      c.onclick = () => {
        curStory = LISTENING_STORIES.find((x) => x.id === c.dataset.openStory);
        storyAnsMap = {};
        renderStoryList();
      };
    });
  }

  function renderStoryPlayer() {
    const s = curStory;
    const box = $("story-player");
    box.innerHTML = `
      <div class="st-head">
        <button type="button" class="btn-translucent small" id="st-back">← Daftar Cerita</button>
        <strong>${s.emoji} ${esc(s.title)}</strong>
        <span class="b-badge">${esc(s.level)}</span>
      </div>
      <div class="st-audio-bar">
        <button type="button" class="audio-pill" id="st-play">🔊 Putar Cerita</button>
        <button type="button" class="btn-translucent small" id="st-slow">🐢 Pelan (0.65x)</button>
        <button type="button" class="btn-translucent small" id="st-stop">⏹️ Stop</button>
        <button type="button" class="btn-outline small" id="st-toggle-txt">👁️ Tampilkan Teks</button>
      </div>
      <div id="st-transcript" class="st-transcript hidden">
        <p><strong>EN:</strong> ${esc(s.transcript)}</p>
        <p><strong>ID:</strong> ${esc(s.translation)}</p>
        <div class="vocab-chips">${s.vocab.map(([w, m]) => `<span class="vocab-chip"><b>${esc(w)}</b> = ${esc(m)}</span>`).join("")}</div>
      </div>
      <div>
        ${s.questions.map((q, qi) => `
          <div class="st-q-box">
            <h4>${qi + 1}. ${esc(q.q)}</h4>
            <div class="st-opts">
              ${q.opts.map((o) => `<button type="button" class="opt-btn ${storyAnsMap[qi] === o ? "selected" : ""}" data-sq="${qi}" data-so="${esc(o)}">${esc(o)}</button>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:12px">
        <span id="st-score-msg" class="panel-sub">Pilih semua jawaban lalu periksa!</span>
        <button type="button" class="btn-primary small" id="st-check">Periksa Jawaban Cerita</button>
      </div>
    `;
    $("st-back").onclick = () => { window.speechSynthesis?.cancel(); curStory = null; renderStoryList(); };
    $("st-play").onclick = () => speak(s.audio);
    $("st-slow").onclick = () => speak(s.audio, 0.65);
    $("st-stop").onclick = () => window.speechSynthesis?.cancel();
    $("st-toggle-txt").onclick = () => {
      const tr = $("st-transcript");
      tr.classList.toggle("hidden");
      $("st-toggle-txt").textContent = tr.classList.contains("hidden") ? "👁️ Tampilkan Teks" : "🙈 Sembunyikan Teks";
    };
    box.querySelectorAll("[data-sq]").forEach((btn) => {
      btn.onclick = () => {
        const qi = parseInt(btn.dataset.sq, 10);
        storyAnsMap[qi] = btn.dataset.so;
        box.querySelectorAll(`[data-sq="${qi}"]`).forEach((x) => x.classList.toggle("selected", x === btn));
      };
    });
    $("st-check").onclick = () => {
      let right = 0;
      s.questions.forEach((q, qi) => {
        const chosen = storyAnsMap[qi];
        box.querySelectorAll(`[data-sq="${qi}"]`).forEach((b) => {
          b.classList.remove("correct", "wrong", "selected");
          if (b.dataset.so === q.a) b.classList.add("correct");
          else if (b.dataset.so === chosen && chosen !== q.a) b.classList.add("wrong");
        });
        if (chosen === q.a) right += 1;
      });
      const st = F().getState();
      if (right === s.questions.length) {
        if (!st.storiesDone.includes(s.id)) st.storiesDone.push(s.id);
        st.daily.storiesToday = (st.daily.storiesToday || 0) + 1;
        F().addXP(25, 15, false);
        F().playSfx("win");
        F().fireConfetti();
        $("st-score-msg").textContent = `🎉 Sempurna! ${right}/${s.questions.length} benar (+25 XP, +15 Koin)!`;
      } else {
        F().playSfx("err");
        $("st-score-msg").textContent = `Skor: ${right}/${s.questions.length}. Coba putar ulang 0.65x atau lihat transkrip!`;
      }
      F().saveCurrent();
    };
    setTimeout(() => speak(s.audio), 250);
  }

  function rebuildDictPool() {
    const lv = $("dict-level").value;
    dictPool = shuffle(DICTATION_BANK.filter((x) => lv === "all" || x.cefr === lv));
    dictIdx = 0;
  }

  function renderDictation() {
    if (!dictPool.length) rebuildDictPool();
    const item = dictPool[dictIdx % dictPool.length];
    const stage = $("dict-stage");
    stage.innerHTML = `
      <span class="b-badge">Level ${esc(item.cefr)} · Kalimat ${(dictIdx % dictPool.length) + 1}/${dictPool.length}</span>
      <h4 style="margin-top:10px;font-size:19px">Dengarkan audio lalu ketik ulang kalimat bahasa Inggrisnya!</h4>
      <div class="q-audio-wrap">
        <button type="button" class="audio-pill" id="dk-play">🔊 Putar Kalimat</button>
        <button type="button" class="btn-translucent small" id="dk-slow">🐢 Pelan (0.65x)</button>
        <button type="button" class="btn-outline small" id="dk-hint-btn">💡 Lihat Arti</button>
      </div>
      <div id="dk-hint" class="t-hint hidden" style="margin-bottom:10px">Arti: <b>${esc(item.id)}</b> · Awalan: "${esc(item.text.split(" ")[0])}..."</div>
      <div style="max-width:520px;margin:0 auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
        <input type="text" id="dk-inp" class="glass-input" placeholder="Ketik kalimat yang kamu dengar..." autocomplete="off" />
        <button type="button" class="btn-primary small" id="dk-check">Periksa</button>
      </div>
      <div id="dk-fb" class="q-feedback hidden" style="max-width:520px;margin:14px auto 0;text-align:left"></div>
    `;
    $("dk-play").onclick = () => speak(item.text);
    $("dk-slow").onclick = () => speak(item.text, 0.65);
    $("dk-hint-btn").onclick = () => $("dk-hint").classList.toggle("hidden");
    const check = () => {
      const val = $("dk-inp").value.trim();
      if (!val) return;
      const ok = norm(val) === norm(item.text);
      const fb = $("dk-fb");
      fb.classList.remove("hidden", "ok", "err");
      if (ok) {
        const st = F().getState();
        st.dictCorrect = (st.dictCorrect || 0) + 1;
        st.daily.dictToday = (st.daily.dictToday || 0) + 1;
        F().addXP(6, 3, true);
        F().playSfx("ok");
        fb.classList.add("ok");
        fb.innerHTML = `<strong>🎉 Akurat 100%! (+6 XP, +3 Koin)</strong><p>"${esc(item.text)}" = ${esc(item.id)}</p><button type="button" class="btn-primary small" id="dk-next" style="margin-top:8px">Kalimat Berikutnya →</button>`;
      } else {
        F().playSfx("err");
        fb.classList.add("err");
        fb.innerHTML = `<strong>Hampir tepat!</strong><p>Kalimat asli: <b>"${esc(item.text)}"</b> (${esc(item.id)})</p><button type="button" class="btn-primary small" id="dk-next" style="margin-top:8px">Coba Kalimat Lain →</button>`;
      }
      $("dk-next").onclick = () => { dictIdx += 1; renderDictation(); };
    };
    $("dk-check").onclick = check;
    $("dk-inp").onkeydown = (e) => { if (e.key === "Enter") check(); };
  }

  function renderSpeedListen() {
    const pool = (typeof ENGLISH_BANK !== "undefined" ? ENGLISH_BANK : []).filter((x) => x.cat !== "Verb V1-V2-V3");
    if (pool.length < 4) return;
    speedLocked = false;
    const item = pool[Math.floor(Math.random() * pool.length)];
    speedCur = item;
    const distractors = shuffle(pool.filter((x) => x.id_meaning !== item.id_meaning)).slice(0, 3).map((x) => x.id_meaning);
    const opts = shuffle([item.id_meaning, ...distractors]);
    const stage = $("speed-listen-stage");
    stage.innerHTML = `
      <span class="b-badge">Vault 13K+ · Level ${esc(item.cefr)}</span>
      <h4 style="margin-top:10px;font-size:19px">Tebak cepat arti kalimat yang kamu dengar!</h4>
      <div class="q-audio-wrap">
        <button type="button" class="audio-pill" id="sl-play">🔊 Putar Audio</button>
        <button type="button" class="btn-translucent small" id="sl-slow">🐢 Pelan</button>
      </div>
      <div class="opt-grid" style="max-width:640px;margin:0 auto">
        ${opts.map((o) => `<button type="button" class="opt-btn" data-sl="${esc(o)}">${esc(o)}</button>`).join("")}
      </div>
      <div id="sl-fb" class="gm-fb"></div>
    `;
    $("sl-play").onclick = () => speak(item.en);
    $("sl-slow").onclick = () => speak(item.en, 0.65);
    stage.querySelectorAll("[data-sl]").forEach((btn) => {
      btn.onclick = () => {
        if (speedLocked) return;
        speedLocked = true;
        const ok = btn.dataset.sl === item.id_meaning;
        stage.querySelectorAll("[data-sl]").forEach((x) => {
          x.disabled = true;
          if (x.dataset.sl === item.id_meaning) x.classList.add("correct");
          else if (x === btn && !ok) x.classList.add("wrong");
        });
        if (ok) {
          F().addXP(5, 2, true);
          F().playSfx("ok");
          $("sl-fb").innerHTML = `🎉 Benar! "${esc(item.en)}" (+5 XP)`;
        } else {
          F().playSfx("err");
          $("sl-fb").innerHTML = `Kalimat asli: <b>"${esc(item.en)}"</b>`;
        }
        setTimeout(() => { if (activeListenTab === "speed") renderSpeedListen(); }, 1350);
      };
    });
    setTimeout(() => speak(item.en), 220);
  }

  // ===================================================================
  // 3. ARENA 6 MINI-GAMES
  // ===================================================================
  function stopGameTimer() {
    if (gameTimerId) { clearInterval(gameTimerId); gameTimerId = null; }
  }

  function startGame(mode) {
    stopGameTimer();
    gm = { mode, time: 60, lives: 3, score: 0, combo: 0, cur: null, builtIdx: [], poolW: [] };
    $("games-menu").classList.add("hidden");
    $("game-arena").classList.remove("hidden");
    const isSurv = mode === "survival";
    $("gm-timer-pill").style.display = isSurv ? "none" : "inline-flex";
    $("gm-lives-pill").style.display = isSurv ? "inline-flex" : "none";
    updateGameHUD();
    if (!isSurv) {
      gameTimerId = setInterval(() => {
        gm.time -= 1;
        updateGameHUD();
        if (gm.time <= 0) endGame();
      }, 1000);
    }
    nextGameRound();
  }

  function updateGameHUD() {
    $("gm-timer").textContent = Math.max(0, gm.time);
    $("gm-lives").textContent = Math.max(0, gm.lives);
    $("gm-combo").textContent = gm.combo;
    $("gm-score").textContent = gm.score;
  }

  function handleGameResult(ok, revealText) {
    const fb = $("gm-fb");
    if (ok) {
      gm.combo += 1;
      const pts = 10 + Math.min(gm.combo, 5) * 2;
      gm.score += pts;
      F().playSfx("ok");
      if (fb) fb.textContent = `🎉 Benar! +${pts} skor (Combo x${gm.combo})`;
    } else {
      gm.combo = 0;
      F().playSfx("err");
      if (fb) fb.textContent = `❌ Kurang tepat — ${revealText}`;
      if (gm.mode === "survival") {
        gm.lives -= 1;
        if (gm.lives <= 0) { updateGameHUD(); setTimeout(endGame, 750); return; }
      }
    }
    updateGameHUD();
    setTimeout(() => { if (gm && (gm.mode === "survival" ? gm.lives > 0 : gm.time > 0)) nextGameRound(); }, 850);
  }

  function nextGameRound() {
    let activeMode = gm.mode;
    if (activeMode === "survival") {
      const picks = ["tobe_blitz", "verb_clash", "listen_pick"];
      activeMode = picks[Math.floor(Math.random() * picks.length)];
    }
    const stage = $("gm-stage");
    const tables = (typeof ENGLISH_BANK !== "undefined" ? ENGLISH_BANK.filter((x) => x.cat === "Verb V1-V2-V3") : []);
    const sents = (typeof ENGLISH_BANK !== "undefined" ? ENGLISH_BANK.filter((x) => x.cat !== "Verb V1-V2-V3") : []);

    if (activeMode === "tobe_blitz") {
      const d = TO_BE_DRILL[Math.floor(Math.random() * TO_BE_DRILL.length)];
      stage.innerHTML = `
        <div class="gm-box">
          <span class="b-badge">Tebak Kilat TO BE</span>
          <div class="gm-prompt">${esc(d.s)}</div>
          <div class="drill-opts">${d.opts.map((o) => `<button type="button" class="opt-btn" data-ga="${esc(o)}">${esc(o)}</button>`).join("")}</div>
          <div class="gm-fb" id="gm-fb"></div>
        </div>
      `;
      stage.querySelectorAll("[data-ga]").forEach((b) => {
        b.onclick = () => {
          stage.querySelectorAll("[data-ga]").forEach((x) => (x.disabled = true));
          const ok = b.dataset.ga === d.a;
          b.classList.add(ok ? "correct" : "wrong");
          handleGameResult(ok, `Jawaban: ${d.a}`);
        };
      });
    } else if (activeMode === "verb_clash") {
      const v = tables[Math.floor(Math.random() * tables.length)];
      const askV3 = Math.random() > 0.5;
      const ans = askV3 ? v.v3 : v.v2;
      const dist = shuffle(tables.filter((x) => x.v1 !== v.v1)).slice(0, 3).map((x) => (askV3 ? x.v3 : x.v2));
      const opts = shuffle(Array.from(new Set([ans, ...dist]))).slice(0, 4);
      if (!opts.includes(ans)) opts[0] = ans;
      stage.innerHTML = `
        <div class="gm-box">
          <span class="b-badge">V1–V2–V3 Vault</span>
          <div class="gm-prompt">${askV3 ? "Verb 3" : "Verb 2"} dari "<b>${esc(v.v1)}</b>" (${esc(v.id_meaning)})?</div>
          <div class="drill-opts">${shuffle(opts).map((o) => `<button type="button" class="opt-btn" data-ga="${esc(o)}">${esc(o)}</button>`).join("")}</div>
          <div class="gm-fb" id="gm-fb"></div>
        </div>
      `;
      stage.querySelectorAll("[data-ga]").forEach((b) => {
        b.onclick = () => {
          stage.querySelectorAll("[data-ga]").forEach((x) => (x.disabled = true));
          const ok = b.dataset.ga === ans;
          b.classList.add(ok ? "correct" : "wrong");
          handleGameResult(ok, `${v.v1} → ${v.v2} → ${v.v3}`);
        };
      });
    } else if (activeMode === "listen_pick") {
      const it = sents[Math.floor(Math.random() * sents.length)];
      const dist = shuffle(sents.filter((x) => x.id_meaning !== it.id_meaning)).slice(0, 3).map((x) => x.id_meaning);
      const opts = shuffle([it.id_meaning, ...dist]);
      stage.innerHTML = `
        <div class="gm-box">
          <span class="b-badge">Dengar & Tebak</span>
          <div class="q-audio-wrap" style="justify-content:center;margin:12px 0">
            <button type="button" class="audio-pill" id="gm-spk">🔊 Putar Ulang</button>
          </div>
          <div class="opt-grid" style="max-width:620px;margin:0 auto">${opts.map((o) => `<button type="button" class="opt-btn" data-ga="${esc(o)}">${esc(o)}</button>`).join("")}</div>
          <div class="gm-fb" id="gm-fb"></div>
        </div>
      `;
      $("gm-spk").onclick = () => speak(it.en);
      speak(it.en);
      stage.querySelectorAll("[data-ga]").forEach((b) => {
        b.onclick = () => {
          stage.querySelectorAll("[data-ga]").forEach((x) => (x.disabled = true));
          const ok = b.dataset.ga === it.id_meaning;
          b.classList.add(ok ? "correct" : "wrong");
          handleGameResult(ok, `"${it.en}"`);
        };
      });
    } else if (activeMode === "scramble") {
      const items = [
        { en: "I am a student", id: "Saya seorang siswa" },
        { en: "She is from Indonesia", id: "Dia berasal dari Indonesia" },
        { en: "They are my friends", id: "Mereka teman saya" },
        { en: "We were at the mall", id: "Kami di mall" },
        { en: "Are you ready?", id: "Apakah kamu siap?" },
        { en: "He is very smart", id: "Dia sangat pintar" },
        { en: "I went to school", id: "Saya pergi ke sekolah" },
        { en: "Did you eat today?", id: "Sudah makan hari ini?" }
      ];
      const pick = items[Math.floor(Math.random() * items.length)];
      gm.poolW = shuffle(pick.en.split(" "));
      gm.builtIdx = [];
      const renderScramble = () => {
        stage.innerHTML = `
          <div class="gm-box">
            <span class="b-badge">Susun Kalimat</span>
            <div class="gm-prompt">"${esc(pick.id)}"</div>
            <div class="b-slots" style="justify-content:center;margin-bottom:10px">
              ${gm.builtIdx.length ? gm.builtIdx.map((pi, pos) => `<button type="button" class="w-chip placed" data-rm="${pos}">${esc(gm.poolW[pi])}</button>`).join("") : `<span class="t-hint">Klik kata di bawah...</span>`}
            </div>
            <div class="b-bank" style="margin-bottom:12px">
              ${gm.poolW.map((w, i) => `<button type="button" class="w-chip" data-add="${i}" ${gm.builtIdx.includes(i) ? "disabled" : ""}>${esc(w)}</button>`).join("")}
            </div>
            <button type="button" class="btn-primary small" id="sc-check" ${!gm.builtIdx.length ? "disabled" : ""}>Cek Susunan</button>
            <div class="gm-fb" id="gm-fb"></div>
          </div>
        `;
        stage.querySelectorAll("[data-add]").forEach((b) => {
          b.onclick = () => { gm.builtIdx.push(parseInt(b.dataset.add, 10)); renderScramble(); };
        });
        stage.querySelectorAll("[data-rm]").forEach((b) => {
          b.onclick = () => { gm.builtIdx.splice(parseInt(b.dataset.rm, 10), 1); renderScramble(); };
        });
        $("sc-check").onclick = () => {
          const built = gm.builtIdx.map((i) => gm.poolW[i]).join(" ");
          handleGameResult(norm(built) === norm(pick.en), pick.en);
        };
      };
      renderScramble();
    } else if (activeMode === "dict_blitz") {
      const d = DICTATION_BANK[Math.floor(Math.random() * DICTATION_BANK.length)];
      stage.innerHTML = `
        <div class="gm-box">
          <span class="b-badge">Dikte Audio Kilat</span>
          <div class="q-audio-wrap" style="justify-content:center;margin:12px 0">
            <button type="button" class="audio-pill" id="gd-spk">🔊 Putar Ulang</button>
            <button type="button" class="btn-translucent small" id="gd-slow">🐢 Pelan</button>
          </div>
          <div style="max-width:460px;margin:0 auto;display:flex;gap:8px;justify-content:center">
            <input type="text" id="gd-inp" class="glass-input" placeholder="Ketik kalimatnya..." autocomplete="off" />
            <button type="button" class="btn-primary small" id="gd-ok">Cek</button>
          </div>
          <div class="gm-fb" id="gm-fb"></div>
        </div>
      `;
      $("gd-spk").onclick = () => speak(d.text);
      $("gd-slow").onclick = () => speak(d.text, 0.65);
      speak(d.text);
      const go = () => {
        const ok = norm($("gd-inp").value) === norm(d.text);
        if (ok) F().getState().dictCorrect = (F().getState().dictCorrect || 0) + 1;
        handleGameResult(ok, d.text);
      };
      $("gd-ok").onclick = go;
      $("gd-inp").onkeydown = (e) => { if (e.key === "Enter") go(); };
      $("gd-inp").focus();
    }
  }

  function endGame() {
    stopGameTimer();
    const score = gm ? gm.score : 0;
    const xp = Math.max(10, Math.round(score * 0.4));
    const coins = Math.max(5, Math.round(score * 0.25));
    const st = F().getState();
    st.gamesPlayed = (st.gamesPlayed || 0) + 1;
    st.daily.gamesToday = (st.daily.gamesToday || 0) + 1;
    F().addXP(xp, coins, false);
    F().playSfx("win");
    F().fireConfetti();
    $("gm-stage").innerHTML = `
      <div class="gm-box">
        <h2>🎉 Ronde Selesai!</h2>
        <p class="panel-sub" style="margin:6px 0 14px">Skor Akhir: <strong>${score}</strong> · Dapat <strong>+${xp} XP</strong> & <strong>+${coins} Koin</strong>!</p>
        <button type="button" class="btn-primary" id="gm-again">Main Lagi →</button>
      </div>
    `;
    $("gm-again").onclick = () => exitGame();
  }

  function exitGame() {
    stopGameTimer();
    gm = null;
    $("game-arena").classList.add("hidden");
    $("games-menu").classList.remove("hidden");
  }

  // ===================================================================
  // 4. FLASHCARD 3D
  // ===================================================================
  function loadFlashDeck() {
    const src = $("fc-source").value;
    const st = F().getState();
    if (src === "tobe") {
      fcCards = [
        ...TO_BE_POSTER.summary.map((s) => ({ badge: "TO BE", en: s.ex, hint: s.formula, id: s.id, ex: s.use })),
        ...TO_BE_POSTER.examples.map((e) => ({ badge: e.tense.toUpperCase(), en: e.en, hint: "Klik untuk lihat arti", id: e.id, ex: "Pola TO BE" }))
      ];
    } else if (src === "v123") {
      fcCards = ENGLISH_BANK.filter((x) => x.cat === "Verb V1-V2-V3").map((v) => ({
        badge: "V1–V2–V3", en: `${v.v1} / ${v.v2} / ${v.v3}`, hint: "Klik untuk arti", id: v.id_meaning, ex: `Contoh: I ${v.v1} every day.`
      }));
    } else if (src === "fav") {
      fcCards = st.favs.map((f) => ({ badge: f.cefr, en: f.en, hint: f.cat, id: f.id_meaning, ex: f.v1 ? `${f.v1} → ${f.v2} → ${f.v3}` : "" }));
    } else {
      fcCards = shuffle(ENGLISH_BANK.filter((x) => x.cefr === src && x.cat !== "Verb V1-V2-V3")).slice(0, 60).map((x) => ({
        badge: x.cefr, en: x.en, hint: x.cat, id: x.id_meaning, ex: x.cat
      }));
    }
    fcIdx = 0;
  }

  function renderFlashcard() {
    if (!fcCards.length) loadFlashDeck();
    const cardEl = $("fc-card");
    cardEl.classList.remove("flipped");
    if (!fcCards.length) {
      $("fc-badge").textContent = "Kosong";
      $("fc-en").textContent = "Belum ada kata favorit ⭐";
      $("fc-hint").textContent = "Simpan kata di Vault 13K+ dulu ya!";
      $("fc-progress").textContent = "0 / 0";
      return;
    }
    const c = fcCards[fcIdx % fcCards.length];
    $("fc-badge").textContent = c.badge;
    $("fc-en").textContent = c.en;
    $("fc-hint").textContent = c.hint || "Klik untuk balik";
    $("fc-id").textContent = c.id;
    $("fc-ex").textContent = c.ex || "";
    $("fc-progress").textContent = `Kartu ${(fcIdx % fcCards.length) + 1} / ${fcCards.length}`;
    $("fc-speak").onclick = (e) => { e.stopPropagation(); speak(c.en.replaceAll("/", ",")); };
  }

  // ===================================================================
  // 5. STUDIO BICARA (ROLEPLAY + SHADOWING MIC)
  // ===================================================================
  function renderSpeakingTab() {
    document.querySelectorAll("#speak-tabs .f-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.speakTab === activeSpeakTab);
    });
    $("speak-roleplay-pane").classList.toggle("hidden", activeSpeakTab !== "roleplay");
    $("speak-shadowing-pane").classList.toggle("hidden", activeSpeakTab !== "shadowing");
    if (activeSpeakTab === "roleplay") renderRPList();
    if (activeSpeakTab === "shadowing") renderShadowing();
  }

  function renderRPList() {
    const st = F().getState();
    if (curRP) {
      $("rp-list").classList.add("hidden");
      $("rp-chat").classList.remove("hidden");
      return;
    }
    $("rp-chat").classList.add("hidden");
    $("rp-list").classList.remove("hidden");
    $("rp-list").innerHTML = ROLEPLAYS.map((rp) => {
      const done = st.roleplaysDone.includes(rp.id);
      return `
        <div class="rp-card" data-open-rp="${esc(rp.id)}">
          <div class="u-top"><span class="rp-emo">${rp.emoji}</span><span class="b-badge ${done ? "reg" : ""}">${esc(rp.level)} ${done ? "• ✓" : ""}</span></div>
          <h4>${esc(rp.title)}</h4>
          <p>${esc(rp.desc)}</p>
          <span class="gc-cta">${done ? "🔁 Latih Lagi" : "💬 Mulai Ngobrol →"}</span>
        </div>
      `;
    }).join("");
    $("rp-list").querySelectorAll("[data-open-rp]").forEach((c) => {
      c.onclick = () => openRoleplay(c.dataset.openRp);
    });
  }

  function openRoleplay(id) {
    curRP = ROLEPLAYS.find((x) => x.id === id);
    rpStep = 0;
    $("rp-title").textContent = `${curRP.emoji} ${curRP.title}`;
    $("rp-lvl").textContent = curRP.level;
    $("rp-messages").innerHTML = "";
    $("rp-list").classList.add("hidden");
    $("rp-chat").classList.remove("hidden");
    appendRPMsg("bot", curRP.steps[0].bot);
    renderRPControls();
  }

  function appendRPMsg(who, txt) {
    const box = $("rp-messages");
    const div = document.createElement("div");
    div.className = `msg ${who}`;
    div.innerHTML = who === "bot"
      ? `${esc(txt)} <button type="button" class="msg-spk" title="Dengar">🔊</button>`
      : esc(txt);
    if (who === "bot") {
      div.querySelector(".msg-spk").onclick = () => speak(txt);
      speak(txt);
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function renderRPControls() {
    const ctrl = $("rp-controls");
    if (rpStep >= curRP.steps.length) {
      const st = F().getState();
      if (!st.roleplaysDone.includes(curRP.id)) st.roleplaysDone.push(curRP.id);
      F().addXP(25, 15, false);
      F().playSfx("win");
      F().fireConfetti();
      ctrl.innerHTML = `<div class="msg sys">🎉 Skenario selesai! +25 XP & +15 Koin!</div>`;
      return;
    }
    const step = curRP.steps[rpStep];
    ctrl.innerHTML = `
      <div class="t-hint">💡 Petunjuk: ${esc(step.hint)}</div>
      ${step.choices.map((ch, idx) => `<button type="button" class="rp-choice" data-rpc="${idx}">${esc(ch)}</button>`).join("")}
    `;
    ctrl.querySelectorAll("[data-rpc]").forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.rpc, 10);
        appendRPMsg("me", step.choices[idx]);
        if (idx === step.best) {
          F().playSfx("ok");
          appendRPMsg("bot", step.reply);
          rpStep += 1;
          setTimeout(renderRPControls, 300);
        } else {
          F().playSfx("err");
          appendRPMsg("sys", `Coba pilih kalimat yang lebih tepat sesuai petunjuk: "${step.hint}"`);
        }
      };
    });
  }

  function renderShadowing() {
    const list = $("shadow-list");
    list.innerHTML = SHADOWING_PHRASES.map((p, idx) => `
      <div class="shadow-card">
        <span class="b-badge" style="align-self:flex-start">${esc(p.cefr)}</span>
        <div class="sh-en">${esc(p.en)}</div>
        <div class="sh-pron">Cara baca: ${esc(p.pron)}</div>
        <div class="sh-id">${esc(p.id)}</div>
        <div class="sh-btns">
          <button type="button" class="btn-translucent small" data-shplay="${idx}">🔊 Normal</button>
          <button type="button" class="btn-translucent small" data-shslow="${idx}">🐢 Pelan</button>
          <button type="button" class="btn-primary small" data-shmic="${idx}">🎤 Tes Mic</button>
        </div>
        <div id="sh-res-${idx}" class="sh-result hidden"></div>
      </div>
    `).join("");

    list.querySelectorAll("[data-shplay]").forEach((b) => {
      b.onclick = () => speak(SHADOWING_PHRASES[parseInt(b.dataset.shplay, 10)].en);
    });
    list.querySelectorAll("[data-shslow]").forEach((b) => {
      b.onclick = () => speak(SHADOWING_PHRASES[parseInt(b.dataset.shslow, 10)].en, 0.7);
    });
    list.querySelectorAll("[data-shmic]").forEach((b) => {
      b.onclick = () => startMicCheck(parseInt(b.dataset.shmic, 10));
    });
  }

  function startMicCheck(idx) {
    const target = SHADOWING_PHRASES[idx].en;
    const resEl = $(`sh-res-${idx}`);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      resEl.classList.remove("hidden");
      resEl.textContent = "Browser ini belum mendukung mikrofon otomatis — gunakan tombol 🔊 & tirukan dengan suara keras!";
      return;
    }
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    resEl.classList.remove("hidden");
    resEl.textContent = "🎙️ Mendengarkan... ucapkan kalimatnya sekarang!";
    rec.onresult = (e) => {
      const heard = e.results[0][0].transcript || "";
      const tw = norm(target).split(" ");
      const hw = new Set(norm(heard).split(" "));
      const hit = tw.filter((w) => hw.has(w)).length;
      const pct = Math.round((hit / tw.length) * 100);
      resEl.textContent = `Kamu ucap: "${heard}" · Kecocokan: ${pct}% ${pct >= 70 ? "🎉 Mantap!" : "— coba ulangi lebih pelan!"}`;
      if (pct >= 70) { F().addXP(5, 2, true); F().playSfx("ok"); }
    };
    rec.onerror = () => {
      resEl.textContent = "Mikrofon tidak diizinkan atau sedang sibuk. Cek izin mic browser ya!";
    };
    rec.start();
  }

  // ===================================================================
  // 6. MISI, LENCANA, TOKO KOIN & PAPAN JUARA
  // ===================================================================
  function renderQuestsTab() {
    const st = F().getState();
    const acc = F().getAccount();
    $("shop-coins").textContent = st.coins;
    $("shop-freeze").textContent = st.streakFreezes || 0;
    $("shop-hearts").textContent = st.extraHearts || 0;

    // Quests
    $("quests-list").innerHTML = QUESTS.map((q) => {
      const val = q.metric === "favCount" ? st.favs.length : (st.daily[q.metric] || 0);
      const pct = Math.min(100, Math.round((val / q.target) * 100));
      const claimed = st.daily.claimed.includes(q.id);
      const ready = val >= q.target && !claimed;
      return `
        <div class="list-row">
          <div class="lr-left">
            <div style="flex:1">
              <strong>${esc(q.title)}</strong>
              <small>${Math.min(val, q.target)}/${q.target} · Hadiah +${q.xp} XP & +${q.coins} Koin</small>
              <div class="q-mini-bar"><div style="width:${pct}%"></div></div>
            </div>
          </div>
          <button type="button" class="${ready ? "btn-primary" : "btn-translucent"} small" data-claim="${esc(q.id)}" ${!ready ? "disabled" : ""}>
            ${claimed ? "✓ Diambil" : ready ? "Klaim!" : "Proses"}
          </button>
        </div>
      `;
    }).join("");
    $("quests-list").querySelectorAll("[data-claim]").forEach((b) => {
      b.onclick = () => {
        const q = QUESTS.find((x) => x.id === b.dataset.claim);
        if (!q || st.daily.claimed.includes(q.id)) return;
        st.daily.claimed.push(q.id);
        F().addXP(q.xp, q.coins, false);
        F().playSfx("win");
        F().fireConfetti();
        renderQuestsTab();
      };
    });

    // Leaderboard (Local accounts + rival bots)
    const allAccs = Object.values(F().getAllAccounts()).map((a) => ({
      name: a.name, avatar: a.avatar || "😊", xp: (a.state && a.state.xp) || 0, level: a.username === acc.username ? F().computeLevelInfo().code : "Member", isMe: a.username === acc.username
    }));
    if (acc.isGuest) {
      allAccs.push({ name: acc.name, avatar: acc.avatar, xp: st.xp, level: F().computeLevelInfo().code, isMe: true });
    }
    const board = [...allAccs, ...BOT_LEADERBOARD.map((b) => ({ ...b, isMe: false }))].sort((a, b) => b.xp - a.xp);
    $("leaderboard-list").innerHTML = board.slice(0, 8).map((p, i) => `
      <div class="list-row ${p.isMe ? "me" : ""}">
        <div class="lr-left">
          <strong style="width:24px">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}</strong>
          <span style="font-size:20px">${esc(p.avatar)}</span>
          <div><strong>${esc(p.name)} ${p.isMe ? "(Kamu)" : ""}</strong><small>Level ${esc(p.level)}</small></div>
        </div>
        <span class="glass-pill accent">${p.xp} XP</span>
      </div>
    `).join("");

    // Badges
    $("badges-grid").innerHTML = BADGES.map((b) => {
      const ok = st.badges.includes(b.id);
      return `
        <div class="badge-card ${ok ? "unlocked" : "locked"}">
          <div class="badge-ico">${b.icon}</div>
          <strong>${esc(b.name)}</strong>
          <small>${esc(b.desc)}</small>
        </div>
      `;
    }).join("");

    // Shop
    $("shop-grid").innerHTML = SHOP_ITEMS.map((it) => {
      const owned = (it.type === "avatar" && st.ownedAvatars.includes(it.val)) || (it.type === "theme" && st.ownedThemes.includes(it.val));
      return `
        <div class="shop-card">
          <div class="shop-ico">${it.type === "avatar" ? it.val : it.type === "theme" ? "🎨" : it.val === "freeze" ? "🧊" : "❤️"}</div>
          <strong>${esc(it.name)}</strong>
          <span class="b-badge">${it.price} Koin</span>
          <button type="button" class="${owned ? "btn-translucent" : "btn-primary"} small full" data-buy="${esc(it.id)}" ${owned ? "disabled" : ""}>
            ${owned ? "✓ Dimiliki" : it.type === "powerup" ? "Beli +1" : "Beli"}
          </button>
        </div>
      `;
    }).join("");
    $("shop-grid").querySelectorAll("[data-buy]").forEach((b) => {
      b.onclick = () => {
        const it = SHOP_ITEMS.find((x) => x.id === b.dataset.buy);
        if (!it) return;
        if (st.coins < it.price) { toast("🪙 Koin belum cukup — ayo kerjakan misi atau kuis dulu!"); return; }
        st.coins -= it.price;
        if (it.type === "avatar") st.ownedAvatars.push(it.val);
        else if (it.type === "theme") { st.ownedThemes.push(it.val); st.theme = it.val; F().applyTheme(it.val); }
        else if (it.val === "freeze") st.streakFreezes = (st.streakFreezes || 0) + 1;
        else if (it.val === "heart") st.extraHearts = (st.extraHearts || 0) + 1;
        F().saveCurrent();
        F().refreshHUD();
        F().playSfx("win");
        toast(`🛍️ Berhasil membeli: ${it.name}!`);
        renderQuestsTab();
      };
    });
  }

  // ===================================================================
  // 7. KOLEKSI, REMEDIAL & CATATAN
  // ===================================================================
  function renderCollectionTab() {
    document.querySelectorAll("#col-tabs .f-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.colTab === activeColTab);
    });
    $("col-favs").classList.toggle("hidden", activeColTab !== "favs");
    $("col-remedial").classList.toggle("hidden", activeColTab !== "remedial");
    $("col-notes").classList.toggle("hidden", activeColTab !== "notes");

    const st = F().getState();
    // Favs
    const favBox = $("col-favs");
    if (!st.favs.length) {
      favBox.innerHTML = `<p class="panel-sub">Belum ada kata favorit. Klik ikon ☆ di tab <b>Vault 13K+ Kata</b> untuk menyimpan!</p>`;
    } else {
      favBox.innerHTML = `<div class="stack-list">${st.favs.map((f, i) => `
        <div class="list-row">
          <div class="lr-left">
            <div><span class="b-badge">${esc(f.cefr)}</span> <strong>${esc(f.en)}</strong><small>${esc(f.id_meaning)}</small></div>
          </div>
          <div class="b-actions">
            <button type="button" class="speak-btn" data-fsay="${i}">🔊</button>
            <button type="button" class="btn-danger small" data-fdel="${i}">Hapus</button>
          </div>
        </div>
      `).join("")}</div>`;
      favBox.querySelectorAll("[data-fsay]").forEach((b) => { b.onclick = () => speak(st.favs[parseInt(b.dataset.fsay, 10)].en); });
      favBox.querySelectorAll("[data-fdel]").forEach((b) => {
        b.onclick = () => { st.favs.splice(parseInt(b.dataset.fdel, 10), 1); F().saveCurrent(); F().refreshHUD(); renderCollectionTab(); };
      });
    }

    // Remedial
    const remBox = $("col-remedial");
    if (!st.remedial.length) {
      remBox.innerHTML = `<p class="panel-sub">Bersih! Belum ada soal salah yang perlu diulang. Keren banget! 🎉</p>`;
    } else {
      remBox.innerHTML = `
        <div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <span class="panel-sub">Ada <b>${st.remedial.length}</b> soal yang siap kamu ulang sampai paham.</span>
          <button type="button" class="btn-primary small" id="btn-run-remedial">🩺 Latih Semua Remedial →</button>
        </div>
        <div class="stack-list">${st.remedial.map((r, i) => `
          <div class="list-row">
            <div class="lr-left"><div><span class="b-badge">${esc(r.cefr || "A0")}</span> <strong>${esc(r.prompt)}</strong><small>Jawaban benar: <b>${esc(r.answer)}</b></small></div></div>
            <button type="button" class="btn-danger small" data-rdel="${i}">Hapus</button>
          </div>
        `).join("")}</div>
      `;
      $("btn-run-remedial").onclick = () => {
        F().startQuiz({ title: "Latihan Remedial", cefr: "FIX", questions: st.remedial.slice(0, 10), xpReward: 30, coinReward: 15, isRemedial: true });
      };
      remBox.querySelectorAll("[data-rdel]").forEach((b) => {
        b.onclick = () => { st.remedial.splice(parseInt(b.dataset.rdel, 10), 1); F().saveCurrent(); F().refreshHUD(); renderCollectionTab(); };
      });
    }

    // Notes
    const notesBox = $("notes-list");
    if (!st.notes.length) {
      notesBox.innerHTML = `<p class="panel-sub">Belum ada catatan pribadi. Tulis rumus atau kosakata barumu di atas!</p>`;
    } else {
      notesBox.innerHTML = st.notes.map((n) => `
        <div class="note-card">
          <h4>${esc(n.title)}</h4>
          <p>${esc(n.body)}</p>
          <div class="note-foot">
            <span>${esc(n.date)}</span>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn-translucent small" data-nedit="${esc(n.id)}">Edit</button>
              <button type="button" class="btn-danger small" data-ndel="${esc(n.id)}">Hapus</button>
            </div>
          </div>
        </div>
      `).join("");
      notesBox.querySelectorAll("[data-nedit]").forEach((b) => {
        b.onclick = () => {
          const n = st.notes.find((x) => x.id === b.dataset.nedit);
          if (!n) return;
          editingNoteId = n.id;
          $("note-title").value = n.title;
          $("note-body").value = n.body;
          $("note-title").focus();
        };
      });
      notesBox.querySelectorAll("[data-ndel]").forEach((b) => {
        b.onclick = () => {
          st.notes = st.notes.filter((x) => x.id !== b.dataset.ndel);
          F().saveCurrent(); F().refreshHUD(); renderCollectionTab();
        };
      });
    }
  }

  // ===================================================================
  // INIT FEATURE EVENTS
  // ===================================================================
  let wired = false;
  function init() {
    if (wired) return;
    wired = true;

    // Poster tabs & print
    document.querySelectorAll("#poster-tabs .f-pill").forEach((p) => {
      p.onclick = () => { activePoster = p.dataset.poster; renderPosterTab(); };
    });
    $("btn-print-poster").onclick = () => window.print();
    $("btn-new-tobe-drill").onclick = () => { drillOrder = shuffle(TO_BE_DRILL); drillIdx = 0; renderToBeDrill(); };

    // Listening tabs
    document.querySelectorAll("#listen-tabs .f-pill").forEach((p) => {
      p.onclick = () => {
        window.speechSynthesis?.cancel();
        activeListenTab = p.dataset.listenTab;
        renderListeningTab();
      };
    });
    $("dict-level").onchange = () => { rebuildDictPool(); renderDictation(); };
    $("dict-new-btn").onclick = () => { dictIdx += 1; renderDictation(); };

    // Games
    document.querySelectorAll("[data-start-game]").forEach((card) => {
      card.onclick = () => startGame(card.dataset.startGame);
    });
    $("btn-exit-game").onclick = exitGame;

    // Flashcard
    $("fc-card").onclick = () => $("fc-card").classList.toggle("flipped");
    $("fc-source").onchange = () => { loadFlashDeck(); renderFlashcard(); };
    $("fc-shuffle").onclick = () => { fcCards = shuffle(fcCards); fcIdx = 0; renderFlashcard(); toast("🔀 Kartu diacak!"); };
    $("fc-prev").onclick = () => { if (!fcCards.length) return; fcIdx = (fcIdx - 1 + fcCards.length) % fcCards.length; renderFlashcard(); };
    $("fc-next").onclick = () => { if (!fcCards.length) return; fcIdx = (fcIdx + 1) % fcCards.length; renderFlashcard(); };
    $("fc-again").onclick = () => { fcIdx += 1; renderFlashcard(); toast("🔁 Okey, kita ulang nanti!"); };
    $("fc-know").onclick = () => {
      const st = F().getState();
      st.flashKnown = (st.flashKnown || 0) + 1;
      st.daily.flashToday = (st.daily.flashToday || 0) + 1;
      F().addXP(2, 1, true);
      F().playSfx("ok");
      fcIdx += 1; renderFlashcard();
    };

    // Speaking tabs
    document.querySelectorAll("#speak-tabs .f-pill").forEach((p) => {
      p.onclick = () => { activeSpeakTab = p.dataset.speakTab; renderSpeakingTab(); };
    });
    $("rp-back").onclick = () => { curRP = null; renderRPList(); };

    // Collection tabs & notes form
    document.querySelectorAll("#col-tabs .f-pill").forEach((p) => {
      p.onclick = () => { activeColTab = p.dataset.colTab; renderCollectionTab(); };
    });
    $("note-form").onsubmit = (e) => {
      e.preventDefault();
      const title = $("note-title").value.trim();
      const body = $("note-body").value.trim();
      if (!title || !body) return;
      const st = F().getState();
      if (editingNoteId) {
        const n = st.notes.find((x) => x.id === editingNoteId);
        if (n) { n.title = title; n.body = body; }
        editingNoteId = null;
        toast("✏️ Catatan diperbarui!");
      } else {
        st.notes.unshift({ id: "n_" + Date.now(), title, body, date: new Date().toLocaleDateString("id-ID") });
        toast("📓 Catatan disimpan!");
      }
      $("note-title").value = "";
      $("note-body").value = "";
      F().checkBadges(true);
      F().saveCurrent();
      F().refreshHUD();
      renderCollectionTab();
    };

    // Stop game timer if leaving game view
    document.querySelectorAll("[data-view]").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.view !== "view-games") stopGameTimer();
      });
    });
  }

  window.FLFeatures = {
    init,
    renderPosterTab,
    renderListeningTab,
    renderFlashcard,
    renderSpeakingTab,
    renderQuestsTab,
    renderCollectionTab
  };
})();
