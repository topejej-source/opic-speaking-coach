/*
 * "오답노트" 화면.
 * 복습에서 틀린 기록(MistakeLogStore)과 발음 연습에서 남긴 기록(PronunciationNoteStore)을
 * 한 곳에 모아서 문법/단어/표현/발음/문장별로 걸러 볼 수 있게 보여준다.
 * 두 저장소 모두 이미 다른 화면(복습/발음 연습)에서 자동으로 쌓이므로, 이 화면은 그걸 모아 보여주기만 한다.
 */

const UIMistakes = (() => {
  const CATEGORY_OPTIONS = ["전체", "문법", "단어", "표현", "발음", "문장"];
  let activeCategory = "전체";

  function getUnifiedEntries() {
    const mistakes = MistakeLogStore.getAll().map((m) => ({
      id: m.id,
      source: "mistake",
      sentenceId: m.sentenceId,
      category: m.category,
      detail: m.detail,
      createdAt: m.createdAt
    }));
    const pronNotes = PronunciationNoteStore.getAll().map((n) => ({
      id: n.id,
      source: "pronunciation",
      sentenceId: n.sentenceId,
      category: "발음",
      detail: n.note ? `${n.tag} · ${n.note}` : n.tag,
      createdAt: n.createdAt
    }));
    return [...mistakes, ...pronNotes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function render() {
    const container = document.getElementById("tab-mistakes");
    const allEntries = getUnifiedEntries();

    if (allEntries.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <p>아직 쌓인 오답 기록이 없어요.<br>'복습'에서 문제를 풀거나 '발음 연습'에서 기록을 남기면 여기에 자동으로 모여요.</p>
        </div>
      `;
      return;
    }

    const counts = { 전체: allEntries.length };
    allEntries.forEach((e) => {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });

    const filtered = activeCategory === "전체" ? allEntries : allEntries.filter((e) => e.category === activeCategory);

    container.innerHTML = `
      <div class="category-chips">
        ${CATEGORY_OPTIONS.map(
          (c) => `
          <button class="chip ${activeCategory === c ? "active" : ""}" data-cat="${c}">
            ${c}${counts[c] ? ` (${counts[c]})` : ""}
          </button>
        `
        ).join("")}
      </div>
      ${
        filtered.length === 0
          ? `<div class="card empty-state"><p>이 항목에는 아직 기록이 없어요.</p></div>`
          : filtered.map(renderEntryRow).join("")
      }
    `;

    bindEvents(filtered);
  }

  function renderEntryRow(entry) {
    const sentence = SentenceStore.getById(entry.sentenceId);
    const dateStr = entry.createdAt.slice(0, 10);
    return `
      <div class="sentence-row">
        <div class="sentence-row-main">
          <div class="sentence-row-en">${escapeHtml(sentence?.english || "(삭제된 문장)")}</div>
          <div class="sentence-row-ko">
            <span class="note-tag">${escapeHtml(entry.category)}</span>
            ${escapeHtml(entry.detail)} · ${dateStr}
          </div>
        </div>
        <div class="sentence-row-actions">
          <button class="icon-btn" data-entry-id="${entry.id}" data-entry-source="${entry.source}" title="삭제">🗑️</button>
        </div>
      </div>
    `;
  }

  function bindEvents(filtered) {
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.dataset.cat;
        render();
      });
    });
    document.querySelectorAll("[data-entry-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const { entryId, entrySource } = btn.dataset;
        if (entrySource === "mistake") MistakeLogStore.remove(entryId);
        else PronunciationNoteStore.remove(entryId);
        render();
      });
    });
  }

  return { render };
})();
