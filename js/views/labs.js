window.AppViews = window.AppViews || {};

window.AppViews.labs = function () {
  const items = window.APP_DATA.labSoftwareItems;

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Tapşırıq 1: Proqram Təminatının Təsnifatı (Sürüklə və Burax)</h2>
        <span class="badge">${items.length} proqram</span>
      </div>
      <p>
        Aşağıdakı proqramları uyğun qutulara sürükləyib buraxın (mobil cihazda əvvəlcə proqramın üzərinə, sonra isə qutuya toxunun):
      </p>

      <div id="lab-pool" class="drag-pool" data-bucket="pool">
        ${items
          .map(
            (it) => `<div class="drag-chip" draggable="true" data-sw-id="${it.id}">${it.name}</div>`
          )
          .join("")}
      </div>

      <div class="drop-buckets">
        <div class="drop-bucket" data-bucket="sys-base">
          <div class="bucket-title">
            <span>1. Sistem PT — Baza (ƏS və Örtüklər)</span>
            <span class="badge" data-count="sys-base">0</span>
          </div>
          <div class="bucket-items"></div>
        </div>

        <div class="drop-bucket" data-bucket="sys-service">
          <div class="bucket-title">
            <span>2. Sistem PT — Servis (Utilit və Drayverlər)</span>
            <span class="badge" data-count="sys-service">0</span>
          </div>
          <div class="bucket-items"></div>
        </div>

        <div class="drop-bucket" data-bucket="app">
          <div class="bucket-title">
            <span>3. Tətbiqi Proqram Təminatı</span>
            <span class="badge" data-count="app">0</span>
          </div>
          <div class="bucket-items"></div>
        </div>

        <div class="drop-bucket" data-bucket="inst">
          <div class="bucket-title">
            <span>4. İnstrumental PT (Proqramlaşdırma)</span>
            <span class="badge" data-count="inst">0</span>
          </div>
          <div class="bucket-items"></div>
        </div>
      </div>

      <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-top:1rem;">
        <button type="button" class="btn btn-primary" id="lab-check-btn">Cavabları yoxla</button>
        <button type="button" class="btn btn-outline" id="lab-reset-btn">Sıfırla</button>
      </div>
      <div id="lab-result-box" style="margin-top:0.85rem;"></div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Tapşırıq 2: Windows Fayl Adı Yoxlayıcısı</h2>
        <span class="badge">Canlı Yoxlama</span>
      </div>
      <p>
        İstənilən fayl adını daxil edin və onun Windows əməliyyat sisteminin adlandırma qaydalarına
        (qadağan olunmuş simvollar, rezerv olunmuş adlar, uzunluq) uyğun olub-olmadığını yoxlayın:
      </p>

      <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-bottom:0.75rem;">
        <input id="filename-input" class="input-field" style="flex:1; min-width:240px;" placeholder="Məsələn: Sinaq_2026.docx və ya Hesabat:1.txt" />
      </div>

      <div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-bottom:0.85rem;">
        <button type="button" class="btn btn-outline" style="padding:0.32rem 0.65rem; font-size:0.8rem;" data-fn-sample="Informatika_11.pdf">Informatika_11.pdf</button>
        <button type="button" class="btn btn-outline" style="padding:0.32rem 0.65rem; font-size:0.8rem;" data-fn-sample="Sual?.docx">Sual?.docx</button>
        <button type="button" class="btn btn-outline" style="padding:0.32rem 0.65rem; font-size:0.8rem;" data-fn-sample="CON.txt">CON.txt</button>
        <button type="button" class="btn btn-outline" style="padding:0.32rem 0.65rem; font-size:0.8rem;" data-fn-sample="Test|2026.xlsx">Test|2026.xlsx</button>
      </div>

      <div id="filename-feedback" class="callout">
        Yoxlamaq üçün yuxarıdakı xanaya fayl adı yazın.
      </div>
    </div>

    ${window.UIHelpers.renderModuleFooter("labs", "quiz", "DİM Testləri")}
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders.labs = function (root) {
  const pool = root.querySelector("#lab-pool");
  const buckets = root.querySelectorAll(".drop-bucket");
  const chips = root.querySelectorAll(".drag-chip");
  let draggedId = null;
  let selectedChipId = null;

  function updateCounts() {
    buckets.forEach((b) => {
      const bKey = b.getAttribute("data-bucket");
      const cnt = b.querySelectorAll(".drag-chip").length;
      const badge = b.querySelector(`[data-count="${bKey}"]`);
      if (badge) badge.textContent = cnt;
    });
  }

  function moveChipTo(chipId, targetContainer) {
    const chip = root.querySelector(`[data-sw-id="${chipId}"]`);
    if (!chip) return;
    chip.classList.remove("selected-chip", "correct-chip", "wrong-chip");
    targetContainer.appendChild(chip);
    selectedChipId = null;
    updateCounts();
  }

  chips.forEach((chip) => {
    chip.addEventListener("dragstart", (e) => {
      draggedId = chip.getAttribute("data-sw-id");
      e.dataTransfer.setData("text/plain", draggedId);
    });

    // Click fallback for mobile/touch
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = chip.getAttribute("data-sw-id");
      if (selectedChipId === id) {
        chip.classList.remove("selected-chip");
        selectedChipId = null;
      } else {
        chips.forEach((c) => c.classList.remove("selected-chip"));
        chip.classList.add("selected-chip");
        selectedChipId = id;
      }
    });
  });

  [pool, ...buckets].forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });
    zone.addEventListener("dragleave", () => {
      zone.classList.remove("drag-over");
    });
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      const id = e.dataTransfer.getData("text/plain") || draggedId;
      const target = zone.classList.contains("drop-bucket") ? zone.querySelector(".bucket-items") : zone;
      if (id) moveChipTo(id, target);
    });
    zone.addEventListener("click", () => {
      if (selectedChipId) {
        const target = zone.classList.contains("drop-bucket") ? zone.querySelector(".bucket-items") : zone;
        moveChipTo(selectedChipId, target);
      }
    });
  });

  root.querySelector("#lab-check-btn").addEventListener("click", () => {
    let correct = 0;
    let placed = 0;
    const total = window.APP_DATA.labSoftwareItems.length;

    window.APP_DATA.labSoftwareItems.forEach((item) => {
      const chip = root.querySelector(`[data-sw-id="${item.id}"]`);
      const parentBucket = chip.closest(".drop-bucket");
      chip.classList.remove("correct-chip", "wrong-chip");
      if (parentBucket) {
        placed += 1;
        if (parentBucket.getAttribute("data-bucket") === item.bucket) {
          correct += 1;
          chip.classList.add("correct-chip");
        } else {
          chip.classList.add("wrong-chip");
        }
      }
    });

    const resBox = root.querySelector("#lab-result-box");
    if (placed < total) {
      resBox.innerHTML = `<div class="callout callout-warning">Hələ <strong>${total - placed}</strong> proqram yerləşdirilməyib. Hazırda düzgün: <strong>${correct} / ${total}</strong>.</div>`;
    } else if (correct === total) {
      resBox.innerHTML = `<div class="callout callout-success"><strong>Mükəmməl!</strong> Bütün ${total} proqramı düzgün qruplaşdırdınız!</div>`;
    } else {
      resBox.innerHTML = `<div class="callout callout-danger">Nəticə: <strong>${correct} / ${total}</strong> düzgün. Qırmızı rəngli proqramları düzgün qutulara keçirin.</div>`;
    }
  });

  root.querySelector("#lab-reset-btn").addEventListener("click", () => {
    chips.forEach((c) => {
      c.classList.remove("selected-chip", "correct-chip", "wrong-chip");
      pool.appendChild(c);
    });
    root.querySelector("#lab-result-box").innerHTML = "";
    updateCounts();
  });

  // File Name Validator
  const fnInput = root.querySelector("#filename-input");
  const fnFeedback = root.querySelector("#filename-feedback");
  const forbiddenRegex = /[\\/:*?"<>|]/g;
  const reservedNames = ["CON", "PRN", "AUX", "NUL", "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9", "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9"];

  function validateFileName(val) {
    if (!val.trim()) {
      fnFeedback.className = "callout";
      fnFeedback.innerHTML = "Yoxlamaq üçün yuxarıdakı xanaya fayl adı yazın.";
      return;
    }

    const errors = [];
    const foundForbidden = val.match(forbiddenRegex);
    if (foundForbidden) {
      const unique = [...new Set(foundForbidden)].join(" ");
      errors.push(`Qadağan olunmuş simvol(lar) aşkarlandı: <code>${window.UIHelpers.esc(unique)}</code>`);
    }

    const baseName = val.split(".")[0].trim().toUpperCase();
    if (reservedNames.includes(baseName)) {
      errors.push(`<code>${window.UIHelpers.esc(baseName)}</code> Windows tərəfindən qorunan (rezerv olunmuş) sistem adıdır.`);
    }

    if (val.length > 255) {
      errors.push(`Fayl adı 255 simvoldan uzundur (hazırda: ${val.length} simvol).`);
    }

    if (val.endsWith(" ") || val.endsWith(".")) {
      errors.push("Windows-da fayl adı boşluq və ya nöqtə ilə bitə bilməz.");
    }

    if (errors.length) {
      fnFeedback.className = "callout callout-danger";
      fnFeedback.innerHTML = `<strong>❌ Etibarsız fayl adı!</strong><ul style="margin:0.4rem 0 0 1.2rem;">${errors.map((e) => `<li>${e}</li>`).join("")}</ul>`;
    } else {
      fnFeedback.className = "callout callout-success";
      fnFeedback.innerHTML = `<strong>✅ Etibarlı Windows fayl adıdır!</strong> (Uzunluq: ${val.length}/255 simvol)`;
    }
  }

  fnInput.addEventListener("input", () => validateFileName(fnInput.value));
  root.querySelectorAll("[data-fn-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      fnInput.value = btn.getAttribute("data-fn-sample");
      validateFileName(fnInput.value);
    });
  });
};
