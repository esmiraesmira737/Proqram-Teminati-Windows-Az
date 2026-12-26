window.AppViews = window.AppViews || {};

window.AppViews.quiz = function () {
  const questions = window.APP_DATA.quizQuestions;
  const quizState = window.AppState.get().quiz;
  const answeredCount = Object.keys(quizState.answers).length;

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">DİM Tipli Sınaq İmtahanı (${questions.length} sual)</h2>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            Cavab verdiyiniz suallar: <strong id="quiz-answered-cnt">${answeredCount}</strong> / ${questions.length}
          </div>
        </div>
        <div style="display:flex; gap:0.55rem; align-items:center; flex-wrap:wrap;">
          <span class="badge" id="quiz-timer-badge">⏱️ Taymer: 25:00</span>
          <button type="button" class="btn btn-outline" style="padding:0.4rem 0.75rem; font-size:0.82rem;" id="quiz-timer-toggle">Taymeri başlat</button>
          <button type="button" class="btn btn-outline" style="padding:0.4rem 0.75rem; font-size:0.82rem;" id="quiz-reset-btn">Yenidən başla</button>
        </div>
      </div>

      ${
        quizState.submitted
          ? `
        <div id="quiz-summary-banner" class="callout ${quizState.lastScore >= Math.ceil(questions.length * 0.7) ? "callout-success" : "callout-warning"}">
          <strong>İmtahan Nəticəniz:</strong> ${quizState.lastScore} / ${questions.length} düzgün cavab
          (<strong>${Math.round((quizState.lastScore / questions.length) * 100)}%</strong>).
          <div style="margin-top:0.55rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" style="padding:0.35rem 0.75rem; font-size:0.82rem;" id="filter-all-btn">Bütün suallar</button>
            <button type="button" class="btn btn-outline" style="padding:0.35rem 0.75rem; font-size:0.82rem;" id="filter-mistakes-btn">Səhvlərimə bax</button>
          </div>
        </div>
      `
          : `<div id="quiz-summary-banner"></div>`
      }
    </div>

    <div id="quiz-questions-wrap">
      ${questions
        .map((q, idx) => {
          const userAns = quizState.answers[q.id];
          const isAnswered = userAns !== undefined;
          const letters = ["A", "B", "C", "D"];

          return `
            <div class="card quiz-q-card" data-qid="${q.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem; gap:0.5rem;">
                <span class="badge">Sual ${idx + 1} • ${q.topic}</span>
                ${
                  isAnswered
                    ? userAns === q.correct
                      ? '<span class="badge badge-success">✓ Düzgün</span>'
                      : '<span class="badge badge-danger">✕ Səhv</span>'
                    : ""
                }
              </div>
              <h3 style="font-size:1rem; margin-bottom:0.85rem;">${q.question}</h3>
              <div>
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = "quiz-option";
                    if (isAnswered) {
                      if (oIdx === q.correct) cls += " correct";
                      else if (oIdx === userAns) cls += " wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-q="${q.id}" data-opt="${oIdx}" ${isAnswered ? "disabled" : ""}>
                        <span class="opt-letter">${letters[oIdx]}</span>
                        <span>${opt}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              ${
                isAnswered
                  ? `<div class="callout ${userAns === q.correct ? "callout-success" : "callout-warning"}" style="margin-top:0.75rem; margin-bottom:0;">
                      <strong>İzah:</strong> ${q.izah}
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("")}
    </div>

    <div class="module-footer-bar">
      <div>
        <strong>İmtahanı yekunlaşdır</strong>
        <div style="font-size:0.84rem; color:var(--text-muted);">
          Nəticənizi hesablayıb yadda saxlamaq üçün düyməyə klikləyin.
        </div>
      </div>
      <button type="button" class="btn btn-primary" id="quiz-finish-btn">Nəticəni hesabla və yadda saxla</button>
    </div>
  `;
};

window.AppViewBinders = window.AppViewBinders || {};
window.AppViewBinders.quiz = function (root) {
  let timerInterval = null;
  let secondsLeft = 25 * 60;
  let timerRunning = false;

  const timerBadge = root.querySelector("#quiz-timer-badge");
  const timerToggleBtn = root.querySelector("#quiz-timer-toggle");

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  timerToggleBtn.addEventListener("click", () => {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      timerToggleBtn.textContent = "Davam et";
    } else {
      timerRunning = true;
      timerToggleBtn.textContent = "Dayandır";
      timerInterval = setInterval(() => {
        if (secondsLeft > 0) {
          secondsLeft -= 1;
          timerBadge.textContent = `⏱️ Taymer: ${formatTime(secondsLeft)}`;
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          timerBadge.textContent = "⏱️ Vaxt bitdi!";
        }
      }, 1000);
    }
  });

  // Option click -> instant feedback & izah
  root.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = Number(btn.getAttribute("data-q"));
      const optIdx = Number(btn.getAttribute("data-opt"));
      const state = window.AppState.get();
      const answers = { ...state.quiz.answers, [qId]: optIdx };

      let score = 0;
      window.APP_DATA.quizQuestions.forEach((q) => {
        if (answers[q.id] === q.correct) score += 1;
      });

      window.AppState.saveQuizResult(score, window.APP_DATA.quizQuestions.length, answers, state.quiz.submitted);
      window.AppRouter.renderCurrentView(false);
    });
  });

  // Finish quiz
  root.querySelector("#quiz-finish-btn").addEventListener("click", () => {
    const state = window.AppState.get();
    const answers = state.quiz.answers;
    let score = 0;
    window.APP_DATA.quizQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) score += 1;
    });
    window.AppState.saveQuizResult(score, window.APP_DATA.quizQuestions.length, answers, true);
    window.AppRouter.refreshChrome();
    window.AppRouter.renderCurrentView(true);
  });

  // Reset quiz
  root.querySelector("#quiz-reset-btn").addEventListener("click", () => {
    if (timerInterval) clearInterval(timerInterval);
    window.AppState.saveQuizResult(null, window.APP_DATA.quizQuestions.length, {}, false);
    window.AppRouter.refreshChrome();
    window.AppRouter.renderCurrentView(true);
  });

  // Filter mistakes
  const filterAllBtn = root.querySelector("#filter-all-btn");
  const filterMistakesBtn = root.querySelector("#filter-mistakes-btn");
  if (filterAllBtn && filterMistakesBtn) {
    filterAllBtn.addEventListener("click", () => {
      root.querySelectorAll(".quiz-q-card").forEach((c) => (c.style.display = "block"));
    });
    filterMistakesBtn.addEventListener("click", () => {
      const answers = window.AppState.get().quiz.answers;
      root.querySelectorAll(".quiz-q-card").forEach((c) => {
        const qId = Number(c.getAttribute("data-qid"));
        const q = window.APP_DATA.quizQuestions.find((item) => item.id === qId);
        const isWrongOrSkipped = answers[qId] !== q.correct;
        c.style.display = isWrongOrSkipped ? "block" : "none";
      });
    });
  }
};
