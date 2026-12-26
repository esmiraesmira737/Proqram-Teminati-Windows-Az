window.AppViews = window.AppViews || {};

window.AppViews["windows-ui"] = function () {
  const spots = window.APP_DATA.explorerHotspots;

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">İnteraktiv Windows Bələdçisi (File Explorer) Simulyatoru</h2>
        <span class="badge">Üzərinə klikləyin</span>
      </div>
      <p>
        Pəncərənin istənilən elementinə klikləyərək onun rəsmi Azərbaycan dilində adını və funksiyasını öyrənin:
      </p>

      <div class="win-explorer" id="win-explorer-sim">
        <!-- Başlıq sətri -->
        <div class="win-titlebar">
          <div class="win-qat win-hotspot" data-spot="qat" title="Sürətli müraciət paneli">
            <span>💾</span><span>↩</span><span>📁+</span>
          </div>
          <div class="win-title-text win-hotspot" data-spot="titlebar">
            📁 DİM_Hazırlıq — Bələdçi (File Explorer)
          </div>
          <div class="win-controls win-hotspot" data-spot="controls">
            <span class="win-ctrl-btn" title="Bük (Minimize)">─</span>
            <span class="win-ctrl-btn" title="Böyüt / Bərpa et">▢</span>
            <span class="win-ctrl-btn close" title="Bağla (Close)">✕</span>
          </div>
        </div>

        <!-- Menyu sətri / Lent -->
        <div class="win-ribbon win-hotspot" data-spot="ribbon">
          <span class="win-ribbon-tab">Fayl (File)</span>
          <span class="win-ribbon-tab" style="background:var(--indigo-soft); color:var(--indigo);">Əsas (Home)</span>
          <span class="win-ribbon-tab">Paylaş (Share)</span>
          <span class="win-ribbon-tab">Görünüş (View)</span>
          <span style="color:var(--text-muted); align-self:center;">📋 Kopyala • ✂️ Kəs • ✏️ Adını dəyiş • 🗑️ Sil</span>
        </div>

        <!-- Ünvan və Axtarış sətri -->
        <div class="win-address-row">
          <div class="win-address-bar win-hotspot" data-spot="addressbar">
            💻 Bu kompüter ▸ Yerli disk (D:) ▸ Abituriyent ▸ DİM_Hazırlıq
          </div>
          <div class="win-search-box win-hotspot" data-spot="searchbox">
            🔍 DİM_Hazırlıq içində axtar...
          </div>
        </div>

        <!-- Əsas gövdə -->
        <div class="win-body">
          <div class="win-nav-pane win-hotspot" data-spot="navpane">
            <div style="font-weight:700; margin-bottom:0.4rem;">Naviqasiya</div>
            <div>⭐ Tez müraciət</div>
            <div>🖥️ İş masası</div>
            <div>📥 Yükləmələr</div>
            <div>💻 Bu kompüter</div>
            <div style="padding-left:0.75rem;">💾 Yerli disk (C:)</div>
            <div style="padding-left:0.75rem; font-weight:700; color:var(--indigo);">💾 Yerli disk (D:)</div>
          </div>

          <div class="win-work-area win-hotspot active-spot" data-spot="workarea">
            <div style="padding:0.5rem 0.7rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-muted);">📁 Mövzu_1_PT</div>
            <div style="padding:0.5rem 0.7rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-muted);">📄 Konspekt.docx</div>
            <div style="padding:0.5rem 0.7rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-muted);">📊 Ballar.xlsx</div>
            <div style="padding:0.5rem 0.7rem; border:1px solid var(--border); border-radius:8px; background:var(--bg-muted);">📕 Testler.pdf</div>
          </div>

          <div class="win-scrollbar win-hotspot" data-spot="scrollbar" title="Fırlatma zolağı">
            <span>▲</span>
            <div class="win-thumb"></div>
            <span>▼</span>
          </div>
        </div>

        <!-- Vəziyyət sətri -->
        <div class="win-statusbar win-hotspot" data-spot="statusbar">
          <span>4 element | 1 element seçilib (128 KB)</span>
          <span>Görünüş: Lövhəciklər</span>
        </div>
      </div>

      <div id="spot-info-panel" class="callout callout-success" style="margin-top:1rem;">
        <strong>${spots[7].name}:</strong> ${spots[7].desc}
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.75rem;">
        ${spots
          .map(
            (s) =>
              `<button type="button" class="btn btn-outline" style="padding:0.3rem 0.65rem; font-size:0.78rem;" data-spot-btn="${s.id}">${s.name.split(" (")[0]}</button>`
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Pəncərələrin Təsnifatı: Qovluq/Tətbiqi vs Dialoq Pəncərələri</h2>
        <span class="badge">DİM İmtahan Mövzusu</span>
      </div>

      <div class="grid-2">
        <div class="flow-box">
          <h3 style="font-size:1rem;">Qovluq və Tətbiqi Pəncərələr</h3>
          <p style="font-size:0.86rem;">
            Qovluq pəncərələri fayl və qovluqların məzmununu göstərir (məs. Bələdçi).
            Tətbiqi pəncərələr isə konkret proqramın (məs. MS Word, Paint) işçi pəncərəsidir.
            Bu pəncərələrin ölçüsünü dəyişmək, bükmək və böyütmək mümkündür.
          </p>
        </div>
        <div class="flow-box">
          <h3 style="font-size:1rem;">Dialoq Pəncərələri (Dialog Windows)</h3>
          <p style="font-size:0.86rem;">
            İstifadəçi ilə sistem arasında sorğu-sual aparmaq və parametrləri tənzimləmək üçündür
            (məs. Çap et, Yadda saxla, Xüsusiyyətlər). Adətən ölçüsü dəyişdirilmir və yalnız <strong>Bağla (✕)</strong> düyməsi olur.
          </p>
        </div>
      </div>

      <h3 style="font-size:0.98rem; margin-top:1.15rem; margin-bottom:0.65rem;">
        İnteraktiv Dialoq Pəncərəsi Komponentləri (Sınaqdan keçirin):
      </h3>
      <div style="border:2px solid var(--border-strong); border-radius:var(--radius-md); padding:1.15rem; background:var(--bg-muted); max-width:680px;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border); padding-bottom:0.5rem; margin-bottom:0.9rem;">
          <strong>⚙️ Çap (Print) — Dialoq Pəncərəsi Nümunəsi</strong>
          <span class="badge">Ölçüsü sabitdir</span>
        </div>

        <div class="grid-2">
          <div>
            <div style="font-size:0.82rem; font-weight:700; margin-bottom:0.35rem;">1. Açılan siyahı (Drop-down list):</div>
            <select class="input-field" style="padding:0.4rem;">
              <option>HP LaserJet Pro M404</option>
              <option>Microsoft Print to PDF</option>
            </select>

            <div style="font-size:0.82rem; font-weight:700; margin:0.75rem 0 0.35rem;">2. Çevirici / Radio düymələr (Yalnız 1 seçim):</div>
            <label style="display:block; font-size:0.86rem; cursor:pointer;">
              <input type="radio" name="dlg-pages" checked /> Bütün səhifələr
            </label>
            <label style="display:block; font-size:0.86rem; cursor:pointer;">
              <input type="radio" name="dlg-pages" /> Yalnız cari səhifə
            </label>
          </div>

          <div>
            <div style="font-size:0.82rem; font-weight:700; margin-bottom:0.35rem;">3. Yoxlama qutuları (Check box — bir neçə seçim):</div>
            <label style="display:block; font-size:0.86rem; cursor:pointer;">
              <input type="checkbox" checked /> İkitərəfli çap
            </label>
            <label style="display:block; font-size:0.86rem; cursor:pointer;">
              <input type="checkbox" /> Rəngli çap rejimi
            </label>

            <div style="font-size:0.82rem; font-weight:700; margin:0.75rem 0 0.35rem;">4. Sayğac (Spinner) və Əmr düymələri:</div>
            <div style="display:flex; gap:0.5rem; align-items:center;">
              <input type="number" class="input-field" value="1" min="1" max="50" style="width:85px; padding:0.35rem;" />
              <button type="button" class="btn btn-primary" style="padding:0.4rem 0.85rem; font-size:0.82rem;" onclick="alert('Dialoq pəncərəsində OK əmri təsdiqləndi!')">OK</button>
              <button type="button" class="btn btn-outline" style="padding:0.4rem 0.85rem; font-size:0.82rem;">Ləğv et</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    ${window.UIHelpers.renderModuleFooter("windows-ui", "shortcuts", "Klaviatura Qısa Yolları")}
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders["windows-ui"] = function (root) {
  const infoPanel = root.querySelector("#spot-info-panel");
  const spots = root.querySelectorAll(".win-hotspot");
  const spotBtns = root.querySelectorAll("[data-spot-btn]");

  function selectSpot(spotId) {
    spots.forEach((s) => s.classList.toggle("active-spot", s.getAttribute("data-spot") === spotId));
    const item = window.APP_DATA.explorerHotspots.find((h) => h.id === spotId);
    if (item) {
      infoPanel.innerHTML = `<strong>${item.name}:</strong> ${item.desc}`;
    }
  }

  spots.forEach((s) => {
    s.addEventListener("click", (e) => {
      e.stopPropagation();
      selectSpot(s.getAttribute("data-spot"));
    });
  });

  spotBtns.forEach((b) => {
    b.addEventListener("click", () => selectSpot(b.getAttribute("data-spot-btn")));
  });
};
