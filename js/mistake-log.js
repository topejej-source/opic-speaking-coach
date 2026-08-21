/*
 * 오답노트에 쌓이는 기록.
 * 복습(간격 반복) 문제를 틀렸을 때, 어떤 유형에서 틀렸는지 자동으로 분류해서 쌓아둔다.
 *  - 단어 순서 맞추기를 틀림 -> '문장' (어순 실수)
 *  - 빈칸 채우기를 틀림 -> 핵심 표현에서 낸 빈칸이면 '표현', 아니면 '단어'
 *  - 한국어->영어 말하기에서 스스로 '틀렸어요'를 선택 -> '문법'
 * 발음/강세/연음 기록은 '발음 연습' 화면의 PronunciationNoteStore를 그대로 재사용해서
 * 오답노트 화면에서 함께 모아 보여준다 (따로 저장하지 않음).
 */

const MISTAKE_CATEGORIES = ["문법", "단어", "표현", "문장"];

const MistakeLogStore = (() => {
  const KEY = "mistakeLogs";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function add(sentenceId, category, detail) {
    const list = getAll();
    const item = {
      id: "ml_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      sentenceId,
      category,
      detail: (detail || "").trim(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function getBySentence(sentenceId) {
    return getAll().filter((m) => m.sentenceId === sentenceId);
  }

  function remove(id) {
    saveAll(getAll().filter((m) => m.id !== id));
  }

  return { getAll, add, getBySentence, remove };
})();
