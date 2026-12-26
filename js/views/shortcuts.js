window.AppViews = window.AppViews || {};

window.AppViews.shortcuts = function () {
  const list = window.APP_DATA.shortcuts;

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Klaviatura Qısa Yolları (Shortcuts) Məşqçisi</h2>
        <span class="badge">3 rejim</span>
      </div>

      <div class="tabs">
        <button type="button" class="tab-btn active" data-sc-tab="table">📋 İstinad Cədvəli</button>
        <button type="button" class="tab-btn" data-sc-tab="flashcards">🃏 Yaddaş Kartları (Flashcards)</button>
        <button type="button" class="tab-btn" data-sc-tab="challenge">⌨️ Virtual Klaviatura İmtahanı</button>
      </div>

      <!-- Tab 1: Cədvəl -->
      <div id="sc-panel-table">
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">
          <button type="button" class="btn btn-primary" style="padding:0.35rem 0.75rem; font-size:0.82rem;" data-sc-cat="Hamısı">Hamısı</button>
          <button type="button" class="btn btn-outline" style="padding:0.35rem 0.75rem; font-size:0.82rem;" data-sc-cat="Ümumi">Ümumi</button>
          <button type="button" class="btn btn-outline" style="padding:0.35rem 0.75rem; font-size:0.82rem;" data-sc-cat="Fayl və Obyekt">Fayl və Obyekt</button>
          <button type="button" class="btn btn-outline" style="padding:0.35rem 0.75rem; font-size:0.82rem;" data-sc-cat="Pəncərə və Sistem">Pəncərə və Sistem</button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Kombinasiya</th>
                <th>Kateqoriya</th>
                <th>Funksiyası</th>
              </tr>
            </thead>
            <tbody id="sc-table-body">
              ${list
                .map(
                  (s) => `
                <tr>
                  <td>${s.keys.map((k) => `<kbd>${k}</kbd>`).join(" + ")}</td>
                  <td><span class="badge">${s.cat}</span></td>
                  <td>${s.desc}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Tab 2: Flashcards -->
      <div id="sc-panel-flashcards" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
          <span id="fc-counter" class="badge">Kart 1 / ${list.length}</span>
          <span style="font-size:0.84rem; color:var(--text-muted);">Cavabı görmək üçün kartın üzərinə klikləyin</span>
        </div>
        <div class="flashcard" id="flashcard-box">
          <div id="fc-question" style="font-size:1.15rem; font-weight:700;"></div>
          <div id="fc-answer" style="display:none; margin-top:0.5rem;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:0.85rem;">
          <button type="button" class="btn btn-outline" id="fc-prev">← Əvvəlki</button>
          <button type="button" class="btn btn-primary" id="fc-next">Növbəti →</button>
        </div>
      </div>

      <!-- Tab 3: Virtual Klaviatura Challenge -->
      <div id="sc-panel-challenge" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
          <span id="ch-counter" class="badge">Sual 1 / ${window.APP_DATA.shortcutChallenges.length}</span>
          <span id="ch-score" class="badge badge-success">Düzgün: 0</span>
        </div>

        <div class="callout" id="ch-prompt" style="font-weight:600; font-size:1rem;"></div>

        <div style="margin:0.75rem 0; font-size:0.88rem; color:var(--text-secondary);">
          Seçdiyiniz düymələr: <strong id="ch-selected-display">Heç biri</strong>
        </div>

        <div class="kbd-grid" id="virtual-kbd">
          ${["Ctrl", "Shift", "Alt", "Win", "Delete", "Enter", "Esc", "Tab", "F2", "F4", "C", "D", "E", "L", "N", "R", "S", "V", "X", "Z"]
            .map((k) => `<button type="button" class="vkey" data-vkey="${k}">${k}</button>`)
            .join("")}
        </div>

        <div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:1rem;">
          <button type="button" class="btn btn-primary" id="ch-check">Yoxla</button>
          <button type="button" class="btn btn-outline" id="ch-clear">Təmizlə</button>
          <button type="button" class="btn btn-outline" id="ch-next">Növbəti sual →</button>
        </div>

        <div id="ch-feedback" style="margin-top:0.85rem;"></div>
      </div>
    </div>

    ${window.UIHelpers.renderModuleFooter("shortcuts", "labs", "Praktiki Laboratoriya")}
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders.shortcuts = function (root) {
  const tabs = root.querySelectorAll("[data-sc-tab]");
  const panels = {
    table: root.querySelector("#sc-panel-table"),
    flashcards: root.querySelector("#sc-panel-flashcards"),
    challenge: root.querySelector("#sc-panel-challenge")
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      const target = t.getAttribute("data-sc-tab");
      Object.keys(panels).forEach((k) => {
        panels[k].style.display = k === target ? "block" : "none";
      });
    });
  });

  // Category filter
  const catBtns = root.querySelectorAll("[data-sc-cat]");
  const tbody = root.querySelector("#sc-table-body");
  catBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      catBtns.forEach((b) => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-outline");
      });
      btn.classList.remove("btn-outline");
      btn.classList.add("btn-primary");

      const cat = btn.getAttribute("data-sc-cat");
      const items = cat === "Hamısı" ? window.APP_DATA.shortcuts : window.APP_DATA.shortcuts.filter((s) => s.cat === cat);
      tbody.innerHTML = items
        .map(
          (s) => `
          <tr>
            <td>${s.keys.map((k) => `<kbd>${k}</kbd>`).join(" + ")}</td>
            <td><span class="badge">${s.cat}</span></td>
            <td>${s.desc}</td>
          </tr>`
        )
        .join("");
    });
  });

  // Flashcards
  const list = window.APP_DATA.shortcuts;
  let fcIdx = 0;
  let fcFlipped = false;
  const fcBox = root.querySelector("#flashcard-box");
  const fcQ = root.querySelector("#fc-question");
  const fcA = root.querySelector("#fc-answer");
  const fcCounter = root.querySelector("#fc-counter");

  function renderFlashcard() {
    const item = list[fcIdx];
    fcCounter.textContent = `Kart ${fcIdx + 1} / ${list.length}`;
    fcQ.textContent = item.desc;
    fcA.innerHTML = `<div style="font-size:1.2rem;">${item.keys.map((k) => `<kbd>${k}</kbd>`).join(" + ")}</div>`;
    fcA.style.display = fcFlipped ? "block" : "none";
  }

  fcBox.addEventListener("click", () => {
    fcFlipped = !fcFlipped;
    renderFlashcard();
  });
  root.querySelector("#fc-prev").addEventListener("click", () => {
    fcIdx = (fcIdx - 1 + list.length) % list.length;
    fcFlipped = false;
    renderFlashcard();
  });
  root.querySelector("#fc-next").addEventListener("click", () => {
    fcIdx = (fcIdx + 1) % list.length;
    fcFlipped = false;
    renderFlashcard();
  });
  renderFlashcard();

  // Virtual Keyboard Challenge
  const challenges = window.APP_DATA.shortcutChallenges;
  let chIdx = 0;
  let chScore = 0;
  let selectedKeys = [];

  const chCounter = root.querySelector("#ch-counter");
  const chScoreEl = root.querySelector("#ch-score");
  const chPrompt = root.querySelector("#ch-prompt");
  const chDisplay = root.querySelector("#ch-selected-display");
  const chFeedback = root.querySelector("#ch-feedback");
  const vkeys = root.querySelectorAll(".vkey");

  function renderChallenge() {
    const ch = challenges[chIdx];
    chCounter.textContent = `Sual ${chIdx + 1} / ${challenges.length}`;
    chPrompt.textContent = ch.prompt;
    selectedKeys = [];
    vkeys.forEach((k) => k.classList.remove("pressed"));
    chDisplay.textContent = "Heç biri";
    chFeedback.innerHTML = "";
  }

  vkeys.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-vkey");
      const pos = selectedKeys.indexOf(key);
      if (pos === -1) {
        selectedKeys.push(key);
        btn.classList.add("pressed");
      } else {
        selectedKeys.splice(pos, 1);
        btn.classList.remove("pressed");
      }
      chDisplay.textContent = selectedKeys.length ? selectedKeys.join(" + ") : "Heç biri";
    });
  });

  root.querySelector("#ch-clear").addEventListener("click", () => {
    selectedKeys = [];
    vkeys.forEach((k) => k.classList.remove("pressed"));
    chDisplay.textContent = "Heç biri";
    chFeedback.innerHTML = "";
  });

  root.querySelector("#ch-check").addEventListener("click", () => {
    const ch = challenges[chIdx];
    const target = [...ch.answer].sort().join("+");
    const user = [...selectedKeys].sort().join("+");
    if (user === target) {
      chScore += 1;
      chScoreEl.textContent = `Düzgün: ${chScore}`;
      chFeedback.innerHTML = `<div class="callout callout-success"><strong>Afərin!</strong> Düzgün cavab: ${ch.answer.map((k) => `<kbd>${k}</kbd>`).join(" + ")}</div>`;
    } else {
      chFeedback.innerHTML = `<div class="callout callout-danger"><strong>Yanlışdır.</strong> Düzgün kombinasiya: ${ch.answer.map((k) => `<kbd>${k}</kbd>`).join(" + ")}</div>`;
    }
  });

  root.querySelector("#ch-next").addEventListener("click", () => {
    chIdx = (chIdx + 1) % challenges.length;
    renderChallenge();
  });

  renderChallenge();
};
