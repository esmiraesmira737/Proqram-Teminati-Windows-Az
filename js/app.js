window.AppRouter = (function () {
  const icons = {
    dashboard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    software: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    "windows-basics": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    "windows-ui": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>',
    shortcuts: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="6" y1="12" x2="18" y2="12"/></svg>',
    labs: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6v4l4 10a2 2 0 0 1-1.8 2.8H6.8A2 2 0 0 1 5 17L9 7V3z"/></svg>',
    quiz: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'
  };

  function refreshChrome() {
    const state = window.AppState.get();
    const stats = window.AppState.getProgressStats();
    const currentMod = window.APP_DATA.modules.find((m) => m.id === state.currentModule) || window.APP_DATA.modules[0];

    // Sidebar navigation
    const navEl = document.getElementById("sidebar-nav");
    navEl.innerHTML = window.APP_DATA.modules
      .map((m) => {
        const active = m.id === state.currentModule;
        const done = m.trackable && state.completedModules.includes(m.id);
        return `
          <button type="button" class="nav-item ${active ? "active" : ""}" data-nav="${m.id}">
            <span class="nav-icon">${icons[m.id] || ""}</span>
            <span class="nav-label">${m.shortTitle}</span>
            ${done ? '<span class="nav-check" title="Tamamlandı">✓</span>' : ""}
          </button>
        `;
      })
      .join("");

    // Progress indicators
    document.getElementById("sidebar-progress-pct").textContent = `${stats.pct}%`;
    document.getElementById("sidebar-progress-bar").style.width = `${stats.pct}%`;
    document.getElementById("topbar-progress-bar").style.width = `${stats.pct}%`;
    document.getElementById("topbar-modules-val").textContent = `${stats.doneCount} / ${stats.totalCount}`;

    const quizText = state.quiz.lastScore !== null ? `${state.quiz.lastScore}/${state.quiz.total}` : "—";
    document.getElementById("topbar-quiz-val").textContent = quizText;
    document.getElementById("sidebar-score-meta").textContent =
      state.quiz.lastScore !== null
        ? `Test nəticəsi: ${state.quiz.lastScore} / ${state.quiz.total}`
        : "Test nəticəsi: Hələ yoxdur";

    // Topbar titles
    document.getElementById("topbar-breadcrumb").textContent = currentMod.breadcrumb;
    document.getElementById("topbar-title").textContent = currentMod.title;

    // Theme label
    const themeLabel = document.getElementById("theme-label");
    if (themeLabel) {
      themeLabel.textContent = state.theme === "dark" ? "Gündüz rejimi" : "Gecə rejimi";
    }
  }

  function renderCurrentView(scrollTop = true) {
    const state = window.AppState.get();
    const main = document.getElementById("main-content");
    const viewFn = window.AppViews[state.currentModule] || window.AppViews.dashboard;
    main.innerHTML = viewFn();

    const binder = window.AppViewBinders && window.AppViewBinders[state.currentModule];
    if (typeof binder === "function") {
      binder(main);
    }

    refreshChrome();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function navigateTo(modId) {
    window.AppState.setCurrentModule(modId);
    closeMobileMenu();
    renderCurrentView(true);
  }

  function closeMobileMenu() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("show");
  }

  function init() {
    const state = window.AppState.get();
    document.documentElement.setAttribute("data-theme", state.theme);

    // Delegated clicks for navigation & module completion
    document.body.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        navigateTo(navBtn.getAttribute("data-nav"));
        return;
      }
      const completeBtn = e.target.closest('[data-action="toggle-complete"]');
      if (completeBtn) {
        const modId = completeBtn.getAttribute("data-mod");
        window.AppState.toggleModuleComplete(modId);
        renderCurrentView(false);
      }
    });

    // Theme toggles
    const toggleTheme = () => {
      const cur = window.AppState.get().theme;
      window.AppState.setTheme(cur === "dark" ? "light" : "dark");
      refreshChrome();
    };
    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
    document.getElementById("theme-toggle-mobile").addEventListener("click", toggleTheme);

    // Mobile drawer
    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebar-backdrop").classList.add("show");
    });
    document.getElementById("sidebar-close").addEventListener("click", closeMobileMenu);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileMenu);

    // Reset progress
    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      if (confirm("Bütün tamamlanmış mövzular və test nəticələri sıfırlansın?")) {
        window.AppState.resetAll();
        renderCurrentView(true);
      }
    });

    renderCurrentView(false);
  }

  return {
    init,
    navigateTo,
    renderCurrentView,
    refreshChrome
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.AppRouter.init();
});
