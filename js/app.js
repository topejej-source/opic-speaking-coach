/*
 * 앱 초기화 + 탭 전환 담당.
 */

const App = (() => {
  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
    if (tabName === "today") UIToday.render();
    if (tabName === "library") UILibrary.render();
    if (tabName === "pronunciation") UIPronunciation.render();
    if (tabName === "expansion") UIExpansion.render();
    if (tabName === "review") {
      UIReview.startSession();
      UIReview.render();
    }
    if (tabName === "opic") {
      UIOpic.resetForTabEntry();
      UIOpic.render();
    }
    if (tabName === "mistakes") UIMistakes.render();
    if (tabName === "growth") UIGrowth.render();
  }

  function onLibraryChanged() {
    // 문장 보관함에서 데이터가 바뀌면, 오늘의 학습 화면도 최신 상태로 다시 그릴 수 있도록
    // 다음에 그 탭을 열 때 반영된다 (render()가 매번 최신 데이터를 읽어오므로 별도 처리 불필요).
  }

  function refreshBadges() {
    const sentenceIds = SentenceStore.getAll().map((s) => s.id);
    const reviewBadge = document.getElementById("review-badge");
    if (reviewBadge) {
      const dueCount = ReviewStore.countDueToday(sentenceIds);
      reviewBadge.textContent = String(dueCount);
      reviewBadge.hidden = dueCount === 0;
    }

    const opicBadge = document.getElementById("opic-badge");
    if (opicBadge) {
      const questionIds = OpicQuestionStore.getAll().map((q) => q.id);
      const dueCount = OpicProgressStore.countScheduledDue(questionIds);
      opicBadge.textContent = String(dueCount);
      opicBadge.hidden = dueCount === 0;
    }
  }

  function init() {
    seedInitialDataIfEmpty();
    seedOpicQuestionsIfEmpty();
    applyRealSentencesIfNeeded();

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    UIToday.render();
    UILibrary.render();
    refreshBadges();
  }

  return { switchTab, onLibraryChanged, refreshBadges, init };
})();

document.addEventListener("DOMContentLoaded", App.init);
