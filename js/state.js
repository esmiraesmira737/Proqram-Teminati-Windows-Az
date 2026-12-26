window.AppState = (function () {
  const STORAGE_KEY = "dim_informatika_pt_windows_v1";

  const defaultState = {
    theme: "light",
    currentModule: "dashboard",
    completedModules: [],
    quiz: {
      lastScore: null,
      total: 22,
      answers: {}, // questionId -> selectedIndex
      submitted: false
    }
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "light",
        currentModule: parsed.currentModule || "dashboard",
        completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
        quiz: {
          lastScore: parsed.quiz && parsed.quiz.lastScore !== undefined ? parsed.quiz.lastScore : null,
          total: window.APP_DATA ? window.APP_DATA.quizQuestions.length : 22,
          answers: (parsed.quiz && parsed.quiz.answers) || {},
          submitted: !!(parsed.quiz && parsed.quiz.submitted)
        }
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage əlçatan deyilsə səssiz davam et
    }
  }

  function get() {
    return state;
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    save();
  }

  function setCurrentModule(modId) {
    state.currentModule = modId;
    save();
  }

  function toggleModuleComplete(modId) {
    const idx = state.completedModules.indexOf(modId);
    if (idx === -1) {
      state.completedModules.push(modId);
    } else {
      state.completedModules.splice(idx, 1);
    }
    save();
  }

  function markModuleComplete(modId) {
    if (!state.completedModules.includes(modId)) {
      state.completedModules.push(modId);
      save();
    }
  }

  function saveQuizResult(score, total, answers, submitted) {
    state.quiz = {
      lastScore: score,
      total: total,
      answers: answers,
      submitted: submitted
    };
    if (submitted && !state.completedModules.includes("quiz")) {
      state.completedModules.push("quiz");
    }
    save();
  }

  function resetAll() {
    const keepTheme = state.theme;
    state = JSON.parse(JSON.stringify(defaultState));
    state.theme = keepTheme;
    save();
  }

  function getProgressStats() {
    const trackable = window.APP_DATA.modules.filter((m) => m.trackable);
    const doneCount = trackable.filter((m) => state.completedModules.includes(m.id)).length;
    const pct = trackable.length ? Math.round((doneCount / trackable.length) * 100) : 0;
    return {
      doneCount,
      totalCount: trackable.length,
      pct
    };
  }

  return {
    get,
    setTheme,
    setCurrentModule,
    toggleModuleComplete,
    markModuleComplete,
    saveQuizResult,
    resetAll,
    getProgressStats
  };
})();

window.UIHelpers = {
  esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  renderModuleFooter(modId, nextModId, nextLabel) {
    const done = window.AppState.get().completedModules.includes(modId);
    return `
      <div class="module-footer-bar">
        <div>
          <strong>Mövzunu mənimsədiniz?</strong>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            Tamamlandı kimi işarələyin ki, ümumi DİM hazırlıq irəliləyişiniz yenilənsin.
          </div>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button type="button" class="btn ${done ? "btn-success" : "btn-outline"}" data-action="toggle-complete" data-mod="${modId}">
            ${done ? "✓ Mövzu tamamlandı" : "Mövzunu tamamlandı et"}
          </button>
          ${nextModId ? `<button type="button" class="btn btn-primary" data-nav="${nextModId}">${nextLabel || "Növbəti mövzu"} →</button>` : ""}
        </div>
      </div>
    `;
  }
};
