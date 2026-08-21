/*
 * "나의 성장" 화면. 다른 화면들에서 쌓인 기록을 모아 숫자와 막대그래프로 보여주기만 한다.
 */

const UIGrowth = (() => {
  function render() {
    const container = document.getElementById("tab-growth");

    const streak = GrowthStats.computeStreakDays();
    const learned = GrowthStats.countLearnedSentences();
    const reviews = GrowthStats.countTotalReviews();
    const speaking = GrowthStats.countSpeakingEvents();
    const mistakeCounts = GrowthStats.getMistakeCategoryCounts();
    const topMistakes = GrowthStats.getTopMistakeSentences(5);
    const opicSummary = GrowthStats.getOpicProgressSummary();

    const maxMistake = Math.max(1, ...Object.values(mistakeCounts));

    container.innerHTML = `
      <div class="growth-grid">
        <div class="growth-tile">
          <div class="growth-tile-value">🔥 ${streak}일</div>
          <div class="growth-tile-label">연속 학습일</div>
        </div>
        <div class="growth-tile">
          <div class="growth-tile-value">📚 ${learned}개</div>
          <div class="growth-tile-label">학습한 문장</div>
        </div>
        <div class="growth-tile">
          <div class="growth-tile-value">🔁 ${reviews}회</div>
          <div class="growth-tile-label">누적 복습</div>
        </div>
        <div class="growth-tile">
          <div class="growth-tile-value">🎙️ ${speaking}회</div>
          <div class="growth-tile-label">말하기(녹음) 횟수</div>
        </div>
      </div>

      <div class="card">
        <div class="field-label">자주 틀리는 부분</div>
        <div class="mistake-bars">
          ${Object.entries(mistakeCounts)
            .map(
              ([cat, count]) => `
            <div class="mistake-bar-row">
              <span class="mistake-bar-label">${cat}</span>
              <div class="mistake-bar-track"><div class="mistake-bar-fill" style="width:${(count / maxMistake) * 100}%;"></div></div>
              <span class="mistake-bar-count">${count}</span>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          topMistakes.length > 0
            ? `
          <div class="field-label" style="margin-top:16px;">자주 틀리는 문장 TOP ${topMistakes.length}</div>
          ${topMistakes
            .map(
              (t) => `
            <div class="note-row">
              <span class="note-tag">${t.count}회</span>
              <span class="note-text">${escapeHtml(t.sentence.english)}</span>
            </div>
          `
            )
            .join("")}
        `
            : `<div class="field-value muted" style="margin-top:12px;">아직 기록이 없어요.</div>`
        }
      </div>

      <div class="card">
        <div class="field-label">OPIc 말하기 성장 기록</div>
        <div class="field-value muted" style="margin-bottom:12px;">
          완료 ${opicSummary.masteredCount} / ${opicSummary.totalQuestions}개 질문 · 누적 답변 ${opicSummary.totalAnswers}회
        </div>
        ${
          opicSummary.perQuestion.length > 0
            ? opicSummary.perQuestion
                .map(
                  (q) => `
            <div class="note-row">
              <span class="note-tag">${q.isMastered ? "완료" : OPIC_LEVELS[q.levelIndex].label}</span>
              <span class="note-text">${escapeHtml(q.question)}</span>
            </div>
          `
                )
                .join("")
            : `<div class="field-value muted">등록된 OPIc 질문이 없어요.</div>`
        }
      </div>
    `;
  }

  return { render };
})();
