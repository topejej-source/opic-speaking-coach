/*
 * "OPIc 말하기" 화면.
 * - 오늘 연습: 질문을 보고 내가 먼저 답변(텍스트/녹음)한 뒤, 모범 답변과 비교한다.
 *   (자동 문법 교정/AI 제안은 넣지 않음 - 사용자와 상의 후 제외)
 * - 질문 관리: 질문과 단계별(1/3/5문장/전체) 모범 답변을 추가·수정·삭제한다.
 */

const UIOpic = (() => {
  let subView = "practice"; // "practice" | "manage"
  let qIndex = null;
  let answerText = "";
  let modelRevealed = false;
  let isRecording = false;
  let statusMsg = "";

  function resetForTabEntry() {
    subView = "practice";
    qIndex = null;
    resetAnswerState();
  }

  function resetAnswerState() {
    answerText = "";
    modelRevealed = false;
    isRecording = false;
    statusMsg = "";
  }

  function render() {
    const container = document.getElementById("tab-opic");
    const questions = OpicQuestionStore.getAll();

    let body;
    if (questions.length === 0 && subView === "practice") {
      body = `
        <div class="card empty-state">
          <p>아직 등록된 OPIc 질문이 없어요.<br>'질문 관리'에서 질문을 추가해보세요.</p>
          <button class="btn btn-primary" id="go-manage-btn">질문 관리로 가기</button>
        </div>
      `;
    } else if (subView === "manage") {
      body = renderManageView(questions);
    } else {
      body = renderPracticeView(questions);
    }

    container.innerHTML = renderSubNav() + body;

    bindSubNavEvents();

    if (questions.length === 0 && subView === "practice") {
      document.getElementById("go-manage-btn")?.addEventListener("click", () => {
        subView = "manage";
        render();
      });
      return;
    }

    if (subView === "manage") bindManageEvents(questions);
    else bindPracticeEvents(questions);
  }

  function renderSubNav() {
    return `
      <div class="subnav">
        <button class="subnav-btn ${subView === "practice" ? "active" : ""}" id="subnav-practice">오늘 연습</button>
        <button class="subnav-btn ${subView === "manage" ? "active" : ""}" id="subnav-manage">질문 관리</button>
      </div>
    `;
  }

  function bindSubNavEvents() {
    document.getElementById("subnav-practice")?.addEventListener("click", () => {
      if (subView !== "practice") {
        subView = "practice";
        qIndex = null;
        resetAnswerState();
        render();
      }
    });
    document.getElementById("subnav-manage")?.addEventListener("click", () => {
      if (subView !== "manage") {
        subView = "manage";
        render();
      }
    });
  }

  // ---------- 오늘 연습 ----------

  function renderPracticeView(questions) {
    if (qIndex === null || qIndex >= questions.length) {
      const dueIdx = questions.findIndex((q) => OpicProgressStore.isDue(q.id));
      qIndex = dueIdx !== -1 ? dueIdx : 0;
    }
    const question = questions[qIndex];
    const state = OpicProgressStore.getState(question.id);
    const levelIndex = state ? state.levelIndex : 0;
    const level = OPIC_LEVELS[levelIndex];
    const due = OpicProgressStore.isDue(question.id);
    const pastAnswers = OpicAnswerStore.getByQuestion(question.id);

    return `
      <div class="today-header">
        <button class="day-nav-btn" id="opic-prev-q" ${qIndex === 0 ? "disabled" : ""}>‹</button>
        <h2>질문 ${qIndex + 1} / ${questions.length}</h2>
        <button class="day-nav-btn" id="opic-next-q" ${qIndex === questions.length - 1 ? "disabled" : ""}>›</button>
      </div>

      <div class="card">
        ${due ? `<div class="due-badge">오늘 추천 질문</div>` : ""}
        <div class="sentence-top">
          <button class="listen-btn" id="opic-listen-q" title="질문 듣기">🔊</button>
          <p class="sentence-en" style="font-size:1.1rem;">${escapeHtml(question.question)}</p>
        </div>
        <div class="field-value muted" style="margin-bottom:14px;">${escapeHtml(question.questionKo)}</div>

        <div class="level-indicator">
          <div class="field-label">이번 단계: ${level.label}</div>
          <div class="progress-dots">
            ${OPIC_LEVELS.map((l, i) => `<div class="dot ${i === levelIndex ? "active" : i < levelIndex ? "done" : ""}"></div>`).join("")}
          </div>
        </div>

        <div class="field-block">
          <div class="field-label">내 답변을 먼저 영어로 적어보세요</div>
          <textarea id="opic-answer-input" class="quiz-input" rows="3" placeholder="I think...">${escapeHtml(answerText)}</textarea>
        </div>

        <div class="record-controls">
          <button class="btn ${isRecording ? "btn-danger" : "btn-primary"}" id="opic-record-toggle">
            ${isRecording ? "⏹ 정지" : "🎙️ 답변 녹음"}
          </button>
        </div>
        ${statusMsg ? `<div class="record-status">${escapeHtml(statusMsg)}</div>` : ""}
        <div id="opic-playback-area" class="playback-area"></div>

        ${
          !modelRevealed
            ? `<button class="btn btn-secondary" id="opic-reveal-btn" style="width:100%; margin-top:14px;">모범 답변 보기</button>`
            : renderModelAnswerBlock(question, level)
        }

        ${
          modelRevealed
            ? `<div class="today-nav" style="margin-top:16px;">
                 <button class="btn btn-secondary" id="opic-retry-btn">다시 말하기</button>
                 <button class="btn btn-primary" id="opic-next-level-btn">다음 단계로</button>
               </div>`
            : ""
        }

        ${pastAnswers.length > 0 ? renderPastAnswers(pastAnswers) : ""}
      </div>
    `;
  }

  function renderModelAnswerBlock(question, level) {
    const text = question.modelAnswers[level.key];
    return `
      <div class="field-block">
        <div class="field-label">모범 답변 (${level.label})</div>
        ${
          text
            ? `<div class="sentence-top">
                 <button class="listen-btn" id="opic-listen-model" title="모범 답변 듣기">🔊</button>
                 <div class="field-value">${escapeHtml(text)}</div>
               </div>`
            : `<div class="field-value muted">아직 이 단계의 모범 답변이 없어요. '질문 관리'에서 추가할 수 있어요.</div>`
        }
      </div>
    `;
  }

  function renderPastAnswers(pastAnswers) {
    return `
      <div class="field-block">
        <div class="field-label">이전에 적었던 내 답변</div>
        ${pastAnswers
          .slice(0, 5)
          .map(
            (a) => `
            <div class="note-row">
              <span class="note-tag">${escapeHtml(OPIC_LEVELS[a.levelIndex]?.label || "")}</span>
              <span class="note-text">${escapeHtml(a.answerText) || "(텍스트 없음)"}</span>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  function bindPracticeEvents(questions) {
    const question = questions[qIndex];

    document.getElementById("opic-prev-q")?.addEventListener("click", () => {
      qIndex = Math.max(0, qIndex - 1);
      resetAnswerState();
      render();
    });
    document.getElementById("opic-next-q")?.addEventListener("click", () => {
      qIndex = Math.min(questions.length - 1, qIndex + 1);
      resetAnswerState();
      render();
    });

    document.getElementById("opic-listen-q")?.addEventListener("click", () => TTS.speak(question.question));

    document.getElementById("opic-answer-input")?.addEventListener("input", (e) => {
      answerText = e.target.value;
    });

    document.getElementById("opic-record-toggle")?.addEventListener("click", () => onRecordToggle(question.id));

    document.getElementById("opic-reveal-btn")?.addEventListener("click", () => {
      const state = OpicProgressStore.getState(question.id) || OpicProgressStore.ensureState(question.id);
      if (answerText.trim()) {
        OpicAnswerStore.add(question.id, state.levelIndex, answerText);
      }
      modelRevealed = true;
      render();
    });

    const state = OpicProgressStore.getState(question.id);
    const level = OPIC_LEVELS[state ? state.levelIndex : 0];
    document.getElementById("opic-listen-model")?.addEventListener("click", () => TTS.speak(question.modelAnswers[level.key]));

    document.getElementById("opic-retry-btn")?.addEventListener("click", async () => {
      await AudioDB.deleteRecording("opic_" + question.id);
      answerText = "";
      statusMsg = "";
      render();
    });

    document.getElementById("opic-next-level-btn")?.addEventListener("click", () => {
      OpicProgressStore.completeLevel(question.id);
      resetAnswerState();
      render();
      if (typeof App !== "undefined") App.refreshBadges();
    });

    loadOpicPlayback(question.id);
  }

  async function onRecordToggle(questionId) {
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
      await AudioDB.saveRecording("opic_" + questionId, blob);
      ActivityStore.log(ACTIVITY_TYPES.SPEAK, { questionId, kind: "opic" });
      render();
    }
  }

  async function loadOpicPlayback(questionId) {
    const area = document.getElementById("opic-playback-area");
    if (!area) return;
    const rec = await AudioDB.getRecording("opic_" + questionId);
    if (!document.getElementById("opic-playback-area")) return;
    if (!rec) {
      area.innerHTML = `<div class="field-value muted">아직 녹음한 답변이 없어요.</div>`;
      return;
    }
    const url = URL.createObjectURL(rec.blob);
    area.innerHTML = `<audio controls src="${url}" style="width:100%; margin-top:8px;"></audio>`;
  }

  // ---------- 질문 관리 ----------

  function renderManageView(questions) {
    return `
      <div class="library-toolbar">
        <h2>OPIc 질문 목록</h2>
        <button class="btn btn-primary" id="add-question-btn">+ 새 질문</button>
      </div>
      ${
        questions.length === 0
          ? `<div class="card empty-state"><p>등록된 질문이 없어요.</p></div>`
          : questions.map(renderQuestionRow).join("")
      }
    `;
  }

  function renderQuestionRow(q) {
    const state = OpicProgressStore.getState(q.id);
    const statusText = state?.isMastered ? "완료" : OPIC_LEVELS[state ? state.levelIndex : 0].label;
    return `
      <div class="sentence-row">
        <div class="sentence-row-main">
          <div class="sentence-row-en">${escapeHtml(q.question)}</div>
          <div class="sentence-row-ko">${escapeHtml(q.questionKo)} · <span class="note-tag">${escapeHtml(statusText)}</span></div>
        </div>
        <div class="sentence-row-actions">
          <button class="icon-btn" id="edit-q-${q.id}" title="수정">✏️</button>
          <button class="icon-btn" id="delete-q-${q.id}" title="삭제">🗑️</button>
        </div>
      </div>
    `;
  }

  function bindManageEvents(questions) {
    document.getElementById("add-question-btn")?.addEventListener("click", () => openQuestionForm(null));
    questions.forEach((q) => {
      document.getElementById(`edit-q-${q.id}`)?.addEventListener("click", () => openQuestionForm(q));
      document.getElementById(`delete-q-${q.id}`)?.addEventListener("click", () => {
        const ok = confirm(`이 질문을 삭제할까요?\n\n"${q.question}"`);
        if (!ok) return;
        OpicQuestionStore.remove(q.id);
        render();
      });
    });
  }

  function openQuestionForm(existing) {
    const isEdit = !!existing;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box">
        <h3>${isEdit ? "질문 수정" : "새 질문 추가"}</h3>
        <form id="question-form">
          <div class="form-group">
            <label for="qf-question">영어 질문</label>
            <input type="text" id="qf-question" value="${escapeHtml(existing?.question || "")}" placeholder="Can you introduce yourself?" required>
          </div>
          <div class="form-group">
            <label for="qf-question-ko">한국어 힌트</label>
            <input type="text" id="qf-question-ko" value="${escapeHtml(existing?.questionKo || "")}" placeholder="자기소개를 해주세요.">
          </div>
          ${OPIC_LEVELS.map(
            (l) => `
            <div class="form-group">
              <label for="qf-${l.key}">모범 답변 - ${l.label} (선택)</label>
              <textarea id="qf-${l.key}">${escapeHtml(existing?.modelAnswers?.[l.key] || "")}</textarea>
            </div>
          `
          ).join("")}
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" id="cancel-q-form">취소</button>
            <button type="submit" class="btn btn-primary">${isEdit ? "저장" : "추가"}</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.remove();
    });
    overlay.querySelector("#cancel-q-form").addEventListener("click", () => overlay.remove());

    overlay.querySelector("#question-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        question: overlay.querySelector("#qf-question").value,
        questionKo: overlay.querySelector("#qf-question-ko").value,
        modelAnswers: {
          s1: overlay.querySelector("#qf-s1").value,
          s3: overlay.querySelector("#qf-s3").value,
          s5: overlay.querySelector("#qf-s5").value,
          full: overlay.querySelector("#qf-full").value
        }
      };
      if (!data.question.trim()) {
        alert("영어 질문을 입력해주세요.");
        return;
      }
      if (isEdit) {
        OpicQuestionStore.update(existing.id, data);
      } else {
        OpicQuestionStore.add(data);
      }
      overlay.remove();
      render();
    });
  }

  return { render, resetForTabEntry };
})();
