window.AppViews = window.AppViews || {};

window.AppViews.software = function () {
  const tree = window.APP_DATA.ptTree;
  const cmp = window.APP_DATA.ptComparisons;

  function renderComparison(c) {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Meyar</th>
              <th>${c.leftName}</th>
              <th>${c.rightName}</th>
            </tr>
          </thead>
          <tbody>
            ${c.rows
              .map(
                (r) => `
              <tr>
                <td><strong>${r[0]}</strong></td>
                <td>${r[1]}</td>
                <td>${r[2]}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  return `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Proqram Təminatının (PT) İyerarxik Təsnifatı</h2>
        <span class="badge">DİM Nəzəriyyə</span>
      </div>
      <p>
        Kompüterin aparat hissəsinin (Hardware) işləməsi və istifadəçinin məsələlərini həll etməsi üçün
        yazılmış proqramlar toplusuna <strong>Proqram təminatı (Software)</strong> deyilir.
        Funksional təyinatına görə PT <strong>3 əsas sinfə</strong> bölünür (ətraflı görmək üçün budaqların üzərinə klikləyin):
      </p>

      <div class="tree-root">
        <div class="tree-node-main">PROQRAM TƏMİNATI (SOFTWARE)</div>
        <div class="tree-branches">
          ${tree
            .map(
              (branch, idx) => `
            <div class="tree-branch ${idx === 0 ? "selected" : ""}" data-tree-branch="${branch.id}">
              <div class="tree-branch-title">
                <span>${branch.title}</span>
                <span class="badge">${branch.badge}</span>
              </div>
              <p style="font-size:0.83rem; margin-bottom:0.65rem;">${branch.summary}</p>
              <ul class="tree-sublist">
                ${branch.subgroups
                  .map(
                    (sg) => `
                  <li class="tree-subitem">
                    <strong>${sg.name}</strong>
                    <ul style="margin:0.3rem 0 0 1rem; padding:0; font-size:0.8rem; color:var(--text-secondary);">
                      ${sg.items.map((it) => `<li style="margin-bottom:0.2rem;">${it}</li>`).join("")}
                    </ul>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">İnteraktiv Müqayisə Kartları (DİM İmtahanı üçün)</h2>
        <span class="badge badge-warning">Vacib fərqlər</span>
      </div>

      <div class="tabs" role="tablist">
        <button type="button" class="tab-btn active" data-cmp-tab="driverVsUtility">Drayver vs Utilit</button>
        <button type="button" class="tab-btn" data-cmp-tab="osVsShell">ƏS vs Əməliyyat Örtüyü</button>
        <button type="button" class="tab-btn" data-cmp-tab="compilerVsInterpreter">Kompilyator vs İnterpretator</button>
      </div>

      <div id="cmp-content">
        ${renderComparison(cmp.driverVsUtility)}
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Translyatorların İş Prinsipi (Vizual Sxem)</h2>
        <span class="badge">İnstrumental PT</span>
      </div>
      <p>
        Yuxarı səviyyəli dillərdə (Python, C++, Pascal) yazılmış proqramı prosessor birbaşa başa düşmür.
        Onu maşın koduna (0 və 1-lərə) çevirən proqramlara <strong>translyatorlar</strong> deyilir:
      </p>
      <div class="translator-flow">
        <div class="flow-box">
          <h3 style="font-size:1rem; color:var(--indigo);">Kompilyator (Compiler)</h3>
          <p style="font-size:0.85rem;">Bütün proqramı əvvəlcədən tam yoxlayır, səhv yoxdursa birdəfəlik icra faylı yaradır.</p>
          <div class="flow-steps">
            <span class="flow-pill">İlkin kod (C++)</span>
            <span>→</span>
            <span class="flow-pill">Tam tərcümə</span>
            <span>→</span>
            <span class="flow-pill">İcra faylı (.exe)</span>
            <span>→</span>
            <span class="flow-pill">Sürətli icra</span>
          </div>
        </div>
        <div class="flow-box">
          <h3 style="font-size:1rem; color:var(--success);">İnterpretator (Interpreter)</h3>
          <p style="font-size:0.85rem;">Proqramı sətir-sətir oxuyur, dərhal tərcümə edib icra edir; ayrıca .exe faylı yaratmır.</p>
          <div class="flow-steps">
            <span class="flow-pill">1-ci sətir</span>
            <span>→</span>
            <span class="flow-pill">Tərcümə + İcra</span>
            <span>→</span>
            <span class="flow-pill">2-ci sətir</span>
            <span>→</span>
            <span class="flow-pill">Tərcümə + İcra</span>
          </div>
        </div>
      </div>
    </div>

    ${window.UIHelpers.renderModuleFooter("software", "windows-basics", "Windows Əsasları")}
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders.software = function (root) {
  const branches = root.querySelectorAll("[data-tree-branch]");
  branches.forEach((b) => {
    b.addEventListener("click", () => {
      branches.forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
    });
  });

  const tabs = root.querySelectorAll("[data-cmp-tab]");
  const cmpContent = root.querySelector("#cmp-content");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.getAttribute("data-cmp-tab");
      const c = window.APP_DATA.ptComparisons[key];
      cmpContent.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Meyar</th>
                <th>${c.leftName}</th>
                <th>${c.rightName}</th>
              </tr>
            </thead>
            <tbody>
              ${c.rows
                .map(
                  (r) => `
                <tr>
                  <td><strong>${r[0]}</strong></td>
                  <td>${r[1]}</td>
                  <td>${r[2]}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    });
  });
};
