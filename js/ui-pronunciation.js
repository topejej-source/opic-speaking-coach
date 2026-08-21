/*
 * "발음 연습" 화면.
 * 원어민 음성 듣기 -> shadowing -> 내 목소리 녹음 -> 원어민 음성과 비교(직접 들어보기) ->
 * 자주 틀리는 발음/강세/연음을 태그로 기록하는 흐름.
 */

const UIPronunciation = (() => {
  let viewDay = null;
  let cardIndex = 0;
  let isRecording = false;
  let noteInput = "";
  let statusMsg = "";

  function render() {
    const container = document.getElementById("tab-pronunciation");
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

    const hasPrevDay = days.some((d) => d < viewDay);
    const hasNextDay = days.some((d) => d > viewDay);

    container.innerHTML = `
      <div class="today-header">
        <button class="day-nav-btn" id="pron-prev-day" ${hasPrevDay ? "" : "disabled"}>‹</button>
        <h2>Day ${viewDay} 발음 연습</h2>
        <button class="day-nav-btn" id="pron-next-day" ${hasNextDay ? "" : "disabled"}>›</button>
      </div>

      <div class="card">
        <div class="sentence-top">
          <button class="listen-btn" id="pron-listen-native" title="원어민 발음 듣기">🔊</button>
          <p class="sentence-en">${escapeHtml(sentence.english)}</p>
        </div>
        <div class="field-value muted" style="margin-bottom:16px;">${escapeHtml(sentence.meaningKo)}</div>

        <div class="record-section">
          <div class="field-label">내 목소리 녹음</div>
          <div class="record-controls">
            <button class="btn ${isRecording ? "btn-danger" : "btn-primary"}" id="record-toggle">
              ${isRecording ? "⏹ 정지" : "🎙️ 녹음 시작"}
            </button>
            <button class="btn btn-secondary" id="pron-listen-native-2">🔊 원어민 다시 듣기</button>
          </div>
          ${statusMsg ? `<div class="record-status">${escapeHtml(statusMsg)}</div>` : ""}
          <div id="playback-area" class="playback-area"></div>
        </div>

        <div class="mistake-section">
          <div class="field-label">자주 틀리는 부분 기록</div>
          <input type="text" id="note-input" class="quiz-input" placeholder="메모 (선택 사항)" value="${escapeHtml(noteInput)}">
          <div class="tag-btns">
            <button class="btn btn-secondary" data-tag="발음">발음</button>
            <button class="btn btn-secondary" data-tag="강세">강세</button>
            <button class="btn btn-secondary" data-tag="연음">연음</button>
          </div>
          <div id="notes-list" class="notes-list"></div>
        </div>
      </div>

      <div class="today-nav">
        <button class="btn btn-secondary" id="pron-prev-card" ${cardIndex === 0 ? "disabled" : ""}>이전 문장</button>
        <button class="btn btn-secondary" id="pron-next-card" ${cardIndex === daySentences.length - 1 ? "disabled" : ""}>다음 문장</button>
      </div>
    `;

    bindEvents(sentence, days, daySentences);
    renderNotesList(sentence.id);
    loadPlayback(sentence.id);
  }

  function bindEvents(sentence, days, daySentences) {
    document.getElementById("pron-prev-day")?.addEventListener("click", () => {
      const target = [...days].reverse().find((d) => d < viewDay);
      if (target !== undefined) {
        viewDay = target;
        cardIndex = 0;
        resetTransientState();
        render();
      }
    });
    document.getElementById("pron-next-day")?.addEventListener("click", () => {
      const target = days.find((d) => d > viewDay);
      if (target !== undefined) {
        viewDay = target;
        cardIndex = 0;
        resetTransientState();
        render();
      }
    });
    document.getElementById("pron-prev-card")?.addEventListener("click", () => {
      cardIndex = Math.max(0, cardIndex - 1);
      resetTransientState();
      render();
    });
    document.getElementById("pron-next-card")?.addEventListener("click", () => {
      cardIndex = Math.min(daySentences.length - 1, cardIndex + 1);
      resetTransientState();
      render();
    });

    document.getElementById("pron-listen-native")?.addEventListener("click", () => TTS.speak(sentence.english));
    document.getElementById("pron-listen-native-2")?.addEventListener("click", () => TTS.speak(sentence.english));

    document.getElementById("record-toggle")?.addEventListener("click", () => onRecordToggle(sentence.id));

    document.getElementById("note-input")?.addEventListener("input", (e) => {
      noteInput = e.target.value;
    });
    document.querySelectorAll(".tag-btns .btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        PronunciationNoteStore.add(sentence.id, btn.dataset.tag, noteInput);
        noteInput = "";
        render();
      });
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
      await AudioDB.saveRecording(sentenceId, blob);
      ActivityStore.log(ACTIVITY_TYPES.SPEAK, { sentenceId, kind: "pronunciation" });
      render();
    }
  }

  async function loadPlayback(sentenceId) {
    const area = document.getElementById("playback-area");
    if (!area) return;
    const rec = await AudioDB.getRecording(sentenceId);
    // 화면이 이미 다른 문장으로 넘어갔으면(비동기 도중 카드가 바뀌면) 반영하지 않음
    const stillSameCard = document.getElementById("playback-area");
    if (!stillSameCard) return;

    if (!rec) {
      area.innerHTML = `<div class="field-value muted">아직 녹음한 목소리가 없어요.</div>`;
      return;
    }
    const url = URL.createObjectURL(rec.blob);
    area.innerHTML = `
      <audio controls src="${url}" style="width:100%; margin-top:8px;"></audio>
      <button class="btn btn-ghost" id="delete-recording-btn">🗑 이 녹음 삭제</button>
    `;
    document.getElementById("delete-recording-btn")?.addEventListener("click", async () => {
      await AudioDB.deleteRecording(sentenceId);
      statusMsg = "";
      render();
    });
  }

  function renderNotesList(sentenceId) {
    const list = document.getElementById("notes-list");
    if (!list) return;
    const notes = PronunciationNoteStore.getBySentence(sentenceId);
    if (notes.length === 0) {
      list.innerHTML = "";
      return;
    }
    list.innerHTML = notes
      .map(
        (n) => `
        <div class="note-row">
          <span class="note-tag">${escapeHtml(n.tag)}</span>
          <span class="note-text">${escapeHtml(n.note) || "-"}</span>
          <button class="icon-btn" data-note-id="${n.id}" title="삭제">🗑️</button>
        </div>
      `
      )
      .join("");
    list.querySelectorAll("[data-note-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        PronunciationNoteStore.remove(btn.dataset.noteId);
        renderNotesList(sentenceId);
      });
    });
  }

  function resetTransientState() {
    isRecording = false;
    statusMsg = "";
    noteInput = "";
  }

  return { render };
})();
