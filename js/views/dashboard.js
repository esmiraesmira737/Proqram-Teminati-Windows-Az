window.AppViews = window.AppViews || {};

window.AppViews.dashboard = function () {
  const state = window.AppState.get();
  const stats = window.AppState.getProgressStats();
  const quiz = state.quiz;
  const quizText = quiz.lastScore !== null ? `${quiz.lastScore} / ${quiz.total}` : "Hələ verilməyib";

  const roadmapModules = window.APP_DATA.modules.filter((m) => m.trackable);

  return `
    <section class="hero-banner">
      <div>
        <span class="badge" style="background:rgba(255,255,255,0.2); color:#fff; margin-bottom:0.6rem;">
          Azərbaycan Respublikası DİM 11-ci sinif proqramı
        </span>
        <h2>Proqram təminatı (Software) və Windows əməliyyat sistemi</h2>
        <p>
          Abituriyentlər üçün rəsmi İnformatika dərslikləri və DİM qəbul proqramı əsasında hazırlanmış
          interaktiv dərs, vizual simulyator, klaviatura məşqçisi və sınaq imtahanı platforması.
        </p>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-success" data-nav="software">Dərsə başla →</button>
          <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.35);" data-nav="quiz">
            DİM Sınaq Testinə keç
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="hero-stat-box">
          <span class="val">${stats.pct}%</span>
          <span class="lbl">Ümumi irəliləyiş</span>
        </div>
        <div class="hero-stat-box">
          <span class="val">${stats.doneCount}/${stats.totalCount}</span>
          <span class="lbl">Tamamlanan modul</span>
        </div>
        <div class="hero-stat-box">
          <span class="val">${quizText}</span>
          <span class="lbl">Son test nəticəsi</span>
        </div>
      </div>
    </section>

    <div class="grid-4" style="margin-bottom:1.25rem;">
      <div class="card" style="margin-bottom:0; cursor:pointer;" data-nav="software">
        <div class="badge" style="margin-bottom:0.5rem;">Nəzəriyyə</div>
        <h3>PT Təsnifatı</h3>
        <p style="font-size:0.85rem; margin-bottom:0;">Sistem, Tətbiqi və İnstrumental PT ağac sxemi və müqayisələr.</p>
      </div>
      <div class="card" style="margin-bottom:0; cursor:pointer;" data-nav="windows-ui">
        <div class="badge" style="margin-bottom:0.5rem;">Simulyator</div>
        <h3>Pəncərə Quruluşu</h3>
        <p style="font-size:0.85rem; margin-bottom:0;">İnteraktiv Bələdçi pəncərəsi və dialoq elementləri.</p>
      </div>
      <div class="card" style="margin-bottom:0; cursor:pointer;" data-nav="shortcuts">
        <div class="badge" style="margin-bottom:0.5rem;">Məşqçi</div>
        <h3>Qısa Yollar</h3>
        <p style="font-size:0.85rem; margin-bottom:0;">Virtual klaviatura ilə DİM-in sevimli kombinasiyalarını öyrən.</p>
      </div>
      <div class="card" style="margin-bottom:0; cursor:pointer;" data-nav="labs">
        <div class="badge" style="margin-bottom:0.5rem;">Laboratoriya</div>
        <h3>Praktiki Tapşırıq</h3>
        <p style="font-size:0.85rem; margin-bottom:0;">Proqramları qruplaşdır və fayl adlarını qaydalara görə yoxla.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Tədris Yol Xəritəsi (Mövzu ardıcıllığı)</h2>
        <span class="badge">${stats.doneCount} / ${stats.totalCount} tamamlanıb</span>
      </div>
      <div class="roadmap-list">
        ${roadmapModules
          .map((m, i) => {
            const isDone = state.completedModules.includes(m.id);
            return `
              <div class="roadmap-card" data-nav="${m.id}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
                    <span class="roadmap-step-num">${i + 1}</span>
                    ${
                      isDone
                        ? '<span class="badge badge-success">✓ Tamamlandı</span>'
                        : '<span class="badge">Gözləyir</span>'
                    }
                  </div>
                  <h3 style="font-size:1rem;">${m.title}</h3>
                  <p style="font-size:0.85rem; margin-bottom:0;">${m.description}</p>
                </div>
                <div style="font-size:0.84rem; font-weight:600; color:var(--indigo);">
                  Modula keç →
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>

    <div class="callout callout-warning">
      <strong>DİM İmtahanı üçün Qızıl Məsləhət:</strong> İmtahanda ən çox qarışdırılan mövzular
      <em>drayver vs utilit</em>, <em>kompilyator vs interpretator</em>, <em>qısayolun (yarlıkın) silinməsi</em>
      və <em>fayl adında qadağan olunmuş 9 simvol</em>dur. Hər bölmənin sonundakı müqayisə cədvəllərinə diqqət yetirin!
    </div>
  `;
};
