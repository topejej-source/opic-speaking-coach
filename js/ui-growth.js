/*
 * "나의 성장" 화면. 다른 화면들에서 쌓인 기록을 모아 숫자/막대그래프/달력으로 보여주기만 한다.
 */

const UIGrowth = (() => {
  let calYear = null;
  let calMonth = null; // 0(1월) ~ 11(12월)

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

    if (calYear === null) {
      const now = new Date();
      calYear = now.getFullYear();
      calMonth = now.getMonth();
    }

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
        ${renderCalendar(calYear, calMonth)}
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

    bindCalendarEvents();
  }

  function renderCalendar(year, month) {
    const counts = GrowthStats.getActivityCountsByDate();
    const todayStr = ReviewStore.todayStr();

    const firstWeekday = new Date(year, month, 1).getDay(); // 0(일) ~ 6(토)
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let cells = "";
    for (let i = 0; i < firstWeekday; i++) {
      cells += `<div class="cal-cell cal-empty"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const count = counts[dateStr] || 0;
      const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : 3;
      const isToday = dateStr === todayStr;
      cells += `<div class="cal-cell level-${level} ${isToday ? "cal-today" : ""}" title="${dateStr}${count ? " · " + count + "회" : ""}">${d}</div>`;
    }

    return `
      <div class="calendar-header">
        <button class="day-nav-btn" id="cal-prev-month">‹</button>
        <h2>${year}년 ${month + 1}월</h2>
        <button class="day-nav-btn" id="cal-next-month">›</button>
      </div>
      <div class="calendar-weekdays">
        <div>일</div><div>월</div><div>화</div><div>수</div><div>목</div><div>금</div><div>토</div>
      </div>
      <div class="calendar-grid">${cells}</div>
      <div class="calendar-legend">
        <span class="legend-dot level-0"></span>안 함
        <span class="legend-dot level-1"></span>조금
        <span class="legend-dot level-2"></span>보통
        <span class="legend-dot level-3"></span>많이
      </div>
    `;
  }

  function bindCalendarEvents() {
    document.getElementById("cal-prev-month")?.addEventListener("click", () => {
      calMonth -= 1;
      if (calMonth < 0) {
        calMonth = 11;
        calYear -= 1;
      }
      render();
    });
    document.getElementById("cal-next-month")?.addEventListener("click", () => {
      calMonth += 1;
      if (calMonth > 11) {
        calMonth = 0;
        calYear += 1;
      }
      render();
    });
  }

  return { render };
})();
