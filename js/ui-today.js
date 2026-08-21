/*
 * "오늘의 4문장 학습" 화면.
 * 진행 상태(ProgressStore)의 viewDay를 기준으로 그날의 문장들을 카드 형태로 보여준다.
 */

const UIToday = (() => {
  let cardIndex = 0; // 지금 보고 있는 카드 번호 (0부터 시작)

  function render() {
    const container = document.getElementById("tab-today");
    const allSentences = SentenceStore.getAll();

    if (allSentences.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <p>아직 등록된 문장이 없어요.<br>먼저 '문장 보관함'에서 오늘 공부한 문장을 추가해주세요.</p>
          <button class="btn btn-primary" id="go-to-library">문장 보관함으로 가기</button>
        </div>
      `;
      document.getElementById("go-to-library").addEventListener("click", () => App.switchTab("library"));
      return;
    }

    const progress = ProgressStore.get();
    const viewDay = progress.viewDay;
    const days = SentenceStore.getDays();
    const daySentences = SentenceStore.getByDay(viewDay);

    if (cardIndex >= daySentences.length) cardIndex = 0;

    const hasPrevDay = days.some((d) => d < viewDay);
    const hasNextDay = days.some((d) => d > viewDay);

    let bodyHtml;
    if (daySentences.length === 0) {
      bodyHtml = `
        <div class="card empty-state">
          <p>Day ${viewDay}에 등록된 문장이 아직 없어요.<br>'문장 보관함'에서 Day ${viewDay} 문장을 추가해주세요.</p>
        </div>
      `;
    } else {
      bodyHtml = renderCard(daySentences[cardIndex], cardIndex, daySentences.length) + renderDots(daySentences.length);
    }

    container.innerHTML = `
      <div class="today-header">
        <button class="day-nav-btn" id="prev-day" ${hasPrevDay ? "" : "disabled"}>‹</button>
        <h2>Day ${viewDay} 학습</h2>
        <button class="day-nav-btn" id="next-day" ${hasNextDay ? "" : "disabled"}>›</button>
      </div>
      ${bodyHtml}
      ${daySentences.length > 0 ? renderNav(cardIndex, daySentences.length, viewDay) : ""}
    `;

    // 이벤트 연결
    document.getElementById("prev-day")?.addEventListener("click", () => {
      const target = [...days].reverse().find((d) => d < viewDay);
      if (target !== undefined) {
        ProgressStore.setViewDay(target);
        cardIndex = 0;
        render();
      }
    });
    document.getElementById("next-day")?.addEventListener("click", () => {
      const target = days.find((d) => d > viewDay);
      if (target !== undefined) {
        ProgressStore.setViewDay(target);
        cardIndex = 0;
        render();
      }
    });

    if (daySentences.length > 0) {
      document.getElementById("listen-btn")?.addEventListener("click", () => {
        TTS.speak(daySentences[cardIndex].english);
      });
      document.getElementById("prev-card")?.addEventListener("click", () => {
        cardIndex = Math.max(0, cardIndex - 1);
        render();
      });
      const nextBtn = document.getElementById("next-card");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          cardIndex = Math.min(daySentences.length - 1, cardIndex + 1);
          render();
        });
      }
      document.getElementById("complete-day-btn")?.addEventListener("click", () => {
        daySentences.forEach((s) => ReviewStore.scheduleNew(s.id));
        ProgressStore.completeDay(viewDay);
        ActivityStore.log(ACTIVITY_TYPES.LEARN, { day: viewDay });
        cardIndex = 0;
        render();
        if (typeof App !== "undefined") App.refreshBadges();
      });
      document.querySelectorAll(".dot").forEach((dotEl) => {
        dotEl.addEventListener("click", () => {
          cardIndex = Number(dotEl.dataset.index);
          render();
        });
      });
    }
  }

  function renderCard(sentence, index, total) {
    return `
      <div class="card">
        <div class="sentence-top">
          <button class="listen-btn" id="listen-btn" title="듣기">🔊</button>
          <p class="sentence-en">${escapeHtml(sentence.english)}</p>
        </div>

        <div class="field-block">
          <div class="field-label">자연스러운 뜻</div>
          <div class="field-value">${escapeHtml(sentence.meaningKo) || "-"}</div>
        </div>

        <div class="field-block">
          <div class="field-label">영어 어순 직역</div>
          <div class="field-value muted">${escapeHtml(sentence.literalKo) || "-"}</div>
        </div>

        <div class="field-block">
          <div class="field-label">핵심 표현</div>
          <div class="field-value">${escapeHtml(sentence.keyExpressions) || "-"}</div>
        </div>

        <div class="field-block">
          <div class="field-label">쉬운 문법 설명</div>
          <div class="field-value muted">${nl2br(sentence.grammarNote) || "-"}</div>
        </div>

        <div class="shadow-prompt">🎧 두 번 들어보고, 소리 내어 따라 말해보세요.</div>
      </div>
    `;
  }

  function renderDots(total) {
    let dots = "";
    for (let i = 0; i < total; i++) {
      dots += `<div class="dot ${i === cardIndex ? "active" : ""}" data-index="${i}"></div>`;
    }
    return `<div class="progress-dots">${dots}</div>`;
  }

  function renderNav(index, total, viewDay) {
    const isLast = index === total - 1;
    return `
      <div class="today-nav">
        <button class="btn btn-secondary" id="prev-card" ${index === 0 ? "disabled" : ""}>이전 문장</button>
        ${
          isLast
            ? `<button class="btn btn-primary" id="complete-day-btn">Day ${viewDay} 학습 완료</button>`
            : `<button class="btn btn-primary" id="next-card">다음 문장</button>`
        }
      </div>
    `;
  }

  function resetCardIndex() {
    cardIndex = 0;
  }

  return { render, resetCardIndex };
})();
