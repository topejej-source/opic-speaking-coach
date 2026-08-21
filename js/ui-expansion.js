/*
 * "문장 확장" 화면.
 * 오늘 배운 기본 문장에 연결어(because, so, but...)를 붙여서
 * 2~3문장으로 늘려 말해보는 연습. 자동 교정은 없고, 텍스트/녹음을 저장해서
 * 스스로 다시 보거나 원하면 대화창에 붙여넣어 확인받는 용도로 쓴다.
 */

const UIExpansion = (() => {
  let viewDay = null;
  let cardIndex = 0;
  let hintIndex = 0;
  let attemptText = "";
  let isRecording = false;
  let statusMsg = "";

  function render() {
    const container = document.getElementById("tab-expansion");
    const allSentences = SentenceStore.getAll();

    if (allSentences.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <p>아직 등록된 문장이 없어요.<br>'문장 보관함'에서 문장을 먼저 추가해주세요.</p>
        </div>
      `;
      return;
    }

    const days = SentenceStore.getDays();
    if (viewDay === null || !days.includes(viewDay)) {
      viewDay = days[0];
      cardIndex = 0;
    }
    const daySentences = SentenceStore.getByDay(viewDay);
    if (cardIndex >= daySentences.length) cardIndex = 0;
    const sentence = daySentences[cardIndex];
    const hint = CONNECTOR_HINTS[hintIndex];

    const hasPrevDay = days.some((d) => d < viewDay);
    const hasNextDay = days.some((d) => d > viewDay);

    container.innerHTML = `
      <div class="today-header">
        <button class="day-nav-btn" id="exp-prev-day" ${hasPrevDay ? "" : "disabled"}>‹</button>
        <h2>Day ${viewDay} 문장 확장</h2>
        <button class="day-nav-btn" id="exp-next-day" ${hasNextDay ? "" : "disabled"}>›</button>
      </div>

      <div class="card">
        <div class="sentence-top">
          <button class="listen-btn" id="exp-listen-base" title="듣기">🔊</button>
          <p class="sentence-en" style="font-size:1.1rem;">${escapeHtml(sentence.english)}</p>
        </div>
        <div class="field-value muted" style="margin-bottom:16px;">${escapeHtml(sentence.meaningKo)}</div>

        <div class="hint-box">
          <div class="hint-top">
            <span class="hint-word">${escapeHtml(hint.word)}</span>
            <span class="hint-ko">${escapeHtml(hint.ko)}</span>
            <button class="btn btn-ghost" id="exp-next-hint">다른 힌트</button>
          </div>
          <div class="hint-example">예: ${escapeHtml(hint.example)}</div>
        </div>

        <div class="field-block">
          <div class="field-label">이 문장에 ${escapeHtml(hint.word)}(을)를 넣어 2~3문장으로 늘려보세요</div>
          <textarea id="exp-input" class="quiz-input" rows="3" placeholder="I'm sorry for the late reply because...">${escapeHtml(attemptText)}</textarea>
        </div>

        <div class="record-controls">
          <button class="btn ${isRecording ? "btn-danger" : "btn-primary"}" id="exp-record-toggle">
            ${isRecording ? "⏹ 정지" : "🎙️ 말하면서 녹음"}
          </button>
          <button class="btn btn-secondary" id="exp-save-btn">저장</button>
        </div>
        ${statusMsg ? `<div class="record-status">${escapeHtml(statusMsg)}</div>` : ""}
        <div id="exp-playback-area" class="playback-area"></div>

        <div class="tip-box">💡 저장한 확장 문장은 대화창에 그대로 붙여넣으면 제가 확인해드릴 수 있어요.</div>

        <div id="exp-attempts-list"></div>
      </div>

      <div class="today-nav">
        <button class="btn btn-secondary" id="exp-prev-card" ${cardIndex === 0 ? "disabled" : ""}>이전 문장</button>
        <button class="btn btn-secondary" id="exp-next-card" ${cardIndex === daySentences.length - 1 ? "disabled" : ""}>다음 문장</button>
      </div>
    `;

    bindEvents(sentence, days, daySentences);
    renderAttemptsList(sentence.id);
    loadPlayback(sentence.id);
  }

  function bindEvents(sentence, days, daySentences) {
    document.getElementById("exp-prev-day")?.addEventListener("click", () => {
      const target = [...days].reverse().find((d) => d < viewDay);
      if (target !== undefined) {
        viewDay = target;
        cardIndex = 0;
        resetTransientState();
        render();
      }
    });
    document.getElementById("exp-next-day")?.addEventListener("click", () => {
      const target = days.find((d) => d > viewDay);
      if (target !== undefined) {
        viewDay = target;
        cardIndex = 0;
        resetTransientState();
        render();
      }
    });
    document.getElementById("exp-prev-card")?.addEventListener("click", () => {
      cardIndex = Math.max(0, cardIndex - 1);
      resetTransientState();
      render();
    });
    document.getElementById("exp-next-card")?.addEventListener("click", () => {
      cardIndex = Math.min(daySentences.length - 1, cardIndex + 1);
      resetTransientState();
      render();
    });

    document.getElementById("exp-listen-base")?.addEventListener("click", () => TTS.speak(sentence.english));

    document.getElementById("exp-next-hint")?.addEventListener("click", () => {
      hintIndex = (hintIndex + 1) % CONNECTOR_HINTS.length;
      render();
    });

    document.getElementById("exp-input")?.addEventListener("input", (e) => {
      attemptText = e.target.value;
    });

    document.getElementById("exp-record-toggle")?.addEventListener("click", () => onRecordToggle(sentence.id));

    document.getElementById("exp-save-btn")?.addEventListener("click", () => {
      if (!attemptText.trim()) {
        alert("확장한 문장을 입력해주세요.");
        return;
      }
      ExpansionStore.add(sentence.id, CONNECTOR_HINTS[hintIndex].word, attemptText);
      attemptText = "";
      render();
    });
  }

  async function onRecordToggle(sentenceId) {
    if (!Recorder.isSupported()) {
      alert("이 브라우저에서는 녹음 기능을 사용할 수 없어요. 최신 크롬/엣지 브라우저를 사용해보세요.");
      return;
    }
    if (!isRecording) {
      try {
        await Recorder.start();
        isRecording = true;
        statusMsg = "녹음 중이에요... 다 말했으면 정지를 눌러주세요.";
        render();
      } catch (err) {
        console.error(err);
        alert("마이크 사용 권한이 필요해요. 브라우저 주소창 옆의 마이크 허용을 확인해주세요.");
      }
    } else {
      const blob = await Recorder.stop();
      isRecording = false;
      statusMsg = "녹음을 저장했어요.";
      await AudioDB.saveRecording("expand_" + sentenceId, blob);
      ActivityStore.log(ACTIVITY_TYPES.SPEAK, { sentenceId, kind: "expansion" });
      render();
    }
  }

  async function loadPlayback(sentenceId) {
    const area = document.getElementById("exp-playback-area");
    if (!area) return;
    const rec = await AudioDB.getRecording("expand_" + sentenceId);
    if (!document.getElementById("exp-playback-area")) return;
    if (!rec) {
      area.innerHTML = "";
      return;
    }
    const url = URL.createObjectURL(rec.blob);
    area.innerHTML = `<audio controls src="${url}" style="width:100%; margin-top:8px;"></audio>`;
  }

  function renderAttemptsList(sentenceId) {
    const list = document.getElementById("exp-attempts-list");
    if (!list) return;
    const attempts = ExpansionStore.getBySentence(sentenceId);
    if (attempts.length === 0) {
      list.innerHTML = "";
      return;
    }
    list.innerHTML = `
      <div class="field-label" style="margin-top:16px;">내가 저장한 확장 문장</div>
      ${attempts
        .map(
          (a) => `
        <div class="note-row">
          <span class="note-tag">${escapeHtml(a.hintWord)}</span>
          <span class="note-text">${escapeHtml(a.text)}</span>
          <button class="icon-btn" data-attempt-id="${a.id}" title="삭제">🗑️</button>
        </div>
      `
        )
        .join("")}
    `;
    list.querySelectorAll("[data-attempt-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ExpansionStore.remove(btn.dataset.attemptId);
        renderAttemptsList(sentenceId);
      });
    });
  }

  function resetTransientState() {
    isRecording = false;
    statusMsg = "";
    attemptText = "";
  }

  return { render };
})();
