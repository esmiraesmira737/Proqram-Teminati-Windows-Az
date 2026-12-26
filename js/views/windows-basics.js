window.AppViews = window.AppViews || {};

window.AppViews["windows-basics"] = function () {
  const desk = window.APP_DATA.desktopElements;
  const task = window.APP_DATA.taskbarElements;
  const exts = window.APP_DATA.fileExtensions;
  const presets = window.APP_DATA.pathPresets;

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Windows İş Masası (Desktop) və Tapşırıqlar Paneli</h2>
        <span class="badge">İnteraktiv Maket</span>
      </div>
      <p>
        Aşağıdakı Windows ekran maketindəki obyektlərə və ya tapşırıqlar panelinin hissələrinə klikləyərək
        onların vəzifəsini öyrənin:
      </p>

      <div class="desktop-mockup">
        <div class="desktop-area">
          ${desk
            .map(
              (el, idx) => `
            <button type="button" class="desktop-icon-btn ${idx === 0 ? "active" : ""}" data-desk-id="${el.id}">
              <span style="font-size:1.5rem;">${el.id === "this-pc" ? "💻" : el.id === "recycle-bin" ? "🗑️" : el.id === "folder-ders" ? "📁" : el.id === "file-konspekt" ? "📄" : "📘"}</span>
              ${el.isShortcut ? '<span class="shortcut-arrow">↗</span>' : ""}
              <span>${el.label}</span>
            </button>
          `
            )
            .join("")}
        </div>
        <div class="taskbar-mock">
          <div class="taskbar-left">
            <button type="button" class="taskbar-chip" data-task-id="start">⊞ Başlat (Start)</button>
            <button type="button" class="taskbar-chip" data-task-id="pinned">📁 Bələdçi • 🌐 Chrome</button>
          </div>
          <div class="taskbar-right">
            <button type="button" class="taskbar-chip" data-task-id="tray">AZ | 🔊 | 📶 | 14:30</button>
          </div>
        </div>
      </div>

      <div id="desktop-info-box" class="callout" style="margin-top:1rem;">
        <strong>${desk[0].label} (${desk[0].type}):</strong> ${desk[0].desc}
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Fayl Sistemi və Faylın Tam Yolu (Full Path)</h2>
        <span class="badge">İnteraktiv Qurucu</span>
      </div>
      <p>
        Faylın tam yolu onun yerləşdiyi məntiqi diskdən başlayaraq bütün altqovluqları və faylın öz adını
        (genişlənməsi ilə birlikdə) göstərən ardıcıllıqdır. Hazır nümunələri seçin və ya özünüz dəyişin:
      </p>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">
        ${presets
          .map(
            (p, idx) =>
              `<button type="button" class="btn btn-outline" style="padding:0.38rem 0.75rem; font-size:0.82rem;" data-path-preset="${idx}">${p.label}</button>`
          )
          .join("")}
      </div>

      <div class="grid-3" style="margin-bottom:0.85rem;">
        <div>
          <label style="font-size:0.8rem; font-weight:600; display:block; margin-bottom:0.25rem;">Məntiqi disk</label>
          <select id="path-disk" class="input-field">
            <option value="C:">C:</option>
            <option value="D:">D:</option>
            <option value="E:">E:</option>
          </select>
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:600; display:block; margin-bottom:0.25rem;">Qovluq yolu (\\ ilə ayırın)</label>
          <input id="path-folders" class="input-field" value="Users\\Abituriyent\\Documents" />
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:600; display:block; margin-bottom:0.25rem;">Fayl adı və genişlənmə</label>
          <input id="path-file" class="input-field" value="Informatika_Test.docx" />
        </div>
      </div>

      <div id="path-visualizer" class="path-visualizer"></div>
      <div id="path-full-text" style="margin-top:0.65rem; font-family:var(--font-mono); font-size:0.9rem; color:var(--text-secondary);"></div>

      <div class="callout callout-danger" style="margin-top:1rem;">
        <strong>DİM Adlandırma Qaydaları:</strong>
        Windows-da fayl və qovluq adının uzunluğu maksimum <strong>255 simvol</strong> ola bilər.
        Adlarda bu <strong>9 simvolun</strong> istifadəsi qəti qadağandır:
        <code>\\ / : * ? " &lt; &gt; |</code>.
        Həmçinin <code>CON, PRN, AUX, NUL, COM1–COM9, LPT1–LPT9</code> qorunan sistem adlarıdır.
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Obyektlər: Fayl, Qovluq və Qısayol (Yarlık)</h2>
        <span class="badge">Əsas Fərqlər</span>
      </div>
      <div class="grid-3">
        <div class="flow-box">
          <h3 style="font-size:1rem;">📄 Fayl (File)</h3>
          <p style="font-size:0.86rem; margin-bottom:0;">
            Xarici yaddaşda adlandırılmış verilənlər sahəsidir. Ad və genişlənmədən (nöqtə ilə ayrılır) ibarətdir.
            <code>Delete</code> ilə silindikdə Zibil qutusuna düşür.
          </p>
        </div>
        <div class="flow-box">
          <h3 style="font-size:1rem;">📁 Qovluq (Folder)</h3>
          <p style="font-size:0.86rem; margin-bottom:0;">
            Faylları və digər altqovluqları nizamlı saxlamaq üçün konteynerdir. Adətən genişlənməsi olmur.
            Silindikdə içindəki bütün obyektlərlə birlikdə silinir.
          </p>
        </div>
        <div class="flow-box">
          <h3 style="font-size:1rem;">↗ Qısayol (Shortcut / Yarlık)</h3>
          <p style="font-size:0.86rem; margin-bottom:0;">
            Sol aşağı küncündə <strong>ox işarəsi</strong> olur, gizli genişlənməsi <code>.lnk</code>-dir.
            Yalnız əsas obyektə istinaddır (həcmi ~1 KB). <strong>Qısayolu silmək əsas faylı silmir!</strong>
          </p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Əsas Fayl Genişlənmələri (DİM Cədvəli)</h2>
        <input id="ext-filter" class="input-field" style="max-width:240px; padding:0.42rem 0.7rem; font-size:0.85rem;" placeholder="Axtar (məs: .xlsx, video)..." />
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Genişlənmə</th>
              <th>Faylın tipi / Kateqoriyası</th>
              <th>Açan əsas proqramlar</th>
            </tr>
          </thead>
          <tbody id="ext-table-body">
            ${exts
              .map(
                (e) => `
              <tr>
                <td><code>${e.ext}</code></td>
                <td><strong>${e.cat}</strong></td>
                <td>${e.prog}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    ${window.UIHelpers.renderModuleFooter("windows-basics", "windows-ui", "Pəncərə Quruluşu")}
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders["windows-basics"] = function (root) {
  const infoBox = root.querySelector("#desktop-info-box");
  const deskButtons = root.querySelectorAll("[data-desk-id]");
  const taskButtons = root.querySelectorAll("[data-task-id]");

  deskButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      deskButtons.forEach((b) => b.classList.remove("active"));
      taskButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = window.APP_DATA.desktopElements.find((d) => d.id === btn.getAttribute("data-desk-id"));
      infoBox.innerHTML = `<strong>${item.label} (${item.type}):</strong> ${item.desc}`;
    });
  });

  taskButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      deskButtons.forEach((b) => b.classList.remove("active"));
      taskButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = window.APP_DATA.taskbarElements.find((t) => t.id === btn.getAttribute("data-task-id"));
      infoBox.innerHTML = `<strong>${item.label} (Tapşırıqlar paneli):</strong> ${item.desc}`;
    });
  });

  // Path Visualizer
  const diskEl = root.querySelector("#path-disk");
  const foldersEl = root.querySelector("#path-folders");
  const fileEl = root.querySelector("#path-file");
  const vizEl = root.querySelector("#path-visualizer");
  const fullTextEl = root.querySelector("#path-full-text");

  function updatePathViz() {
    const disk = diskEl.value;
    const folders = foldersEl.value
      .split("\\")
      .map((s) => s.trim())
      .filter(Boolean);
    const rawFile = fileEl.value.trim() || "fayl.txt";
    const lastDot = rawFile.lastIndexOf(".");
    const fName = lastDot > 0 ? rawFile.slice(0, lastDot) : rawFile;
    const fExt = lastDot > 0 ? rawFile.slice(lastDot) : "";

    let html = `<div class="path-seg seg-disk"><span>${window.UIHelpers.esc(disk)}\\</span><small>Məntiqi disk</small></div>`;
    folders.forEach((f, idx) => {
      html += `<span>→</span><div class="path-seg seg-folder"><span>${window.UIHelpers.esc(f)}</span><small>${idx === 0 ? "Əsas qovluq" : "Altqovluq"}</small></div>`;
    });
    html += `<span>→</span><div class="path-seg seg-file"><span>${window.UIHelpers.esc(fName)}</span><small>Fayl adı</small></div>`;
    if (fExt) {
      html += `<div class="path-seg seg-ext"><span>${window.UIHelpers.esc(fExt)}</span><small>Genişlənmə</small></div>`;
    }
    vizEl.innerHTML = html;

    const fullPath = [disk, ...folders, rawFile].join("\\");
    fullTextEl.innerHTML = `Tam yol: <strong>${window.UIHelpers.esc(fullPath)}</strong>`;
  }

  [diskEl, foldersEl, fileEl].forEach((el) => el.addEventListener("input", updatePathViz));
  root.querySelectorAll("[data-path-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = window.APP_DATA.pathPresets[Number(btn.getAttribute("data-path-preset"))];
      diskEl.value = p.disk;
      foldersEl.value = p.folders.join("\\");
      fileEl.value = p.fileName + p.ext;
      updatePathViz();
    });
  });
  updatePathViz();

  // Filter extensions
  const filterInput = root.querySelector("#ext-filter");
  const tbody = root.querySelector("#ext-table-body");
  filterInput.addEventListener("input", () => {
    const q = filterInput.value.toLowerCase().trim();
    const filtered = window.APP_DATA.fileExtensions.filter(
      (e) => e.ext.toLowerCase().includes(q) || e.cat.toLowerCase().includes(q) || e.prog.toLowerCase().includes(q)
    );
    tbody.innerHTML = filtered.length
      ? filtered
          .map(
            (e) => `
          <tr>
            <td><code>${e.ext}</code></td>
            <td><strong>${e.cat}</strong></td>
            <td>${e.prog}</td>
          </tr>`
          )
          .join("")
      : `<tr><td colspan="3" style="text-align:center; color:var(--text-muted);">Uyğun genişlənmə tapılmadı.</td></tr>`;
  });
};
