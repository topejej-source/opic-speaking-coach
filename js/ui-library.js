/*
 * "문장 보관함" 화면.
 * Day별로 문장을 묶어서 보여주고, 추가/수정/삭제 기능을 제공한다.
 */

const UILibrary = (() => {
  function render() {
    const container = document.getElementById("tab-library");
    const days = SentenceStore.getDays();

    let listHtml;
    if (days.length === 0) {
      listHtml = `
        <div class="card empty-state">
          <p>아직 등록된 문장이 없어요.<br>오늘 공부한 4문장을 추가해보세요.</p>
        </div>
      `;
    } else {
      listHtml = days
        .map((day) => renderDayGroup(day, SentenceStore.getByDay(day)))
        .join("");
    }

    container.innerHTML = `
      <div class="library-toolbar">
        <h2>문장 보관함</h2>
        <button class="btn btn-primary" id="add-sentence-btn">+ 새 문장</button>
      </div>
      ${listHtml}
    `;

    document.getElementById("add-sentence-btn").addEventListener("click", () => openForm(null));

    days.forEach((day) => {
      SentenceStore.getByDay(day).forEach((s) => {
        document.getElementById(`edit-${s.id}`)?.addEventListener("click", () => openForm(s));
        document.getElementById(`delete-${s.id}`)?.addEventListener("click", () => onDelete(s));
      });
    });
  }

  function renderDayGroup(day, sentences) {
    return `
      <div class="day-group">
        <div class="day-group-title">Day ${day} · ${sentences.length}문장</div>
        ${sentences.map(renderRow).join("")}
      </div>
    `;
  }

  function renderRow(s) {
    return `
      <div class="sentence-row">
        <div class="sentence-row-main">
          <div class="sentence-row-en">${escapeHtml(s.english)}</div>
          <div class="sentence-row-ko">${escapeHtml(s.meaningKo)}</div>
        </div>
        <div class="sentence-row-actions">
          <button class="icon-btn" id="edit-${s.id}" title="수정">✏️</button>
          <button class="icon-btn" id="delete-${s.id}" title="삭제">🗑️</button>
        </div>
      </div>
    `;
  }

  function onDelete(sentence) {
    const ok = confirm(`이 문장을 삭제할까요?\n\n"${sentence.english}"`);
    if (!ok) return;
    SentenceStore.remove(sentence.id);
    render();
  }

  function openForm(existing) {
    const isEdit = !!existing;
    const suggestedDay = isEdit ? existing.day : suggestNextDay();

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box">
        <h3>${isEdit ? "문장 수정" : "새 문장 추가"}</h3>
        <form id="sentence-form">
          <div class="form-group">
            <label for="f-day">Day (학습일)</label>
            <input type="number" id="f-day" min="1" value="${suggestedDay}" required>
          </div>
          <div class="form-group">
            <label for="f-english">영어 문장</label>
            <input type="text" id="f-english" value="${escapeHtml(existing?.english || "")}" placeholder="I am tired today." required>
          </div>
          <div class="form-group">
            <label for="f-meaning">자연스러운 뜻</label>
            <input type="text" id="f-meaning" value="${escapeHtml(existing?.meaningKo || "")}" placeholder="저는 오늘 피곤해요.">
          </div>
          <div class="form-group">
            <label for="f-literal">영어 어순 직역</label>
            <input type="text" id="f-literal" value="${escapeHtml(existing?.literalKo || "")}" placeholder="나는 이다 / 피곤한 / 오늘.">
          </div>
          <div class="form-group">
            <label for="f-key">핵심 표현</label>
            <input type="text" id="f-key" value="${escapeHtml(existing?.keyExpressions || "")}" placeholder="be tired (피곤하다)">
          </div>
          <div class="form-group">
            <label for="f-grammar">초보자용 쉬운 문법 설명</label>
            <textarea id="f-grammar" placeholder="I am + 형용사는 '나는 ~하다'라는 뜻이에요.">${escapeHtml(existing?.grammarNote || "")}</textarea>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" id="cancel-form">취소</button>
            <button type="submit" class="btn btn-primary">${isEdit ? "저장" : "추가"}</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeForm(overlay);
    });
    overlay.querySelector("#cancel-form").addEventListener("click", () => closeForm(overlay));

    overlay.querySelector("#sentence-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        day: overlay.querySelector("#f-day").value,
        english: overlay.querySelector("#f-english").value,
        meaningKo: overlay.querySelector("#f-meaning").value,
        literalKo: overlay.querySelector("#f-literal").value,
        keyExpressions: overlay.querySelector("#f-key").value,
        grammarNote: overlay.querySelector("#f-grammar").value
      };
      if (!data.english.trim()) {
        alert("영어 문장을 입력해주세요.");
        return;
      }
      if (isEdit) {
        SentenceStore.update(existing.id, data);
      } else {
        SentenceStore.add(data);
      }
      closeForm(overlay);
      render();
      if (typeof App !== "undefined") App.onLibraryChanged();
    });
  }

  function closeForm(overlay) {
    overlay.remove();
  }

  function suggestNextDay() {
    const days = SentenceStore.getDays();
    if (days.length === 0) return 1;
    const lastDay = Math.max(...days);
    return SentenceStore.getByDay(lastDay).length >= 4 ? lastDay + 1 : lastDay;
  }

  return { render };
})();
