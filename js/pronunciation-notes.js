/*
 * 발음 연습 중 자주 틀리는 부분(발음/강세/연음)을 태그와 함께 기록해두는 곳.
 * 나중에 만들 '오답노트' 화면에서 이 기록들을 모아서 보여줄 예정이라
 * 지금부터 문장 id를 기준으로 쌓아둔다.
 */

const PronunciationNoteStore = (() => {
  const KEY = "pronunciationNotes";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function add(sentenceId, tag, note) {
    const list = getAll();
    const item = {
      id: "pn_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      sentenceId,
      tag,
      note: (note || "").trim(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function getBySentence(sentenceId) {
    return getAll()
      .filter((n) => n.sentenceId === sentenceId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function remove(id) {
    saveAll(getAll().filter((n) => n.id !== id));
  }

  return { getAll, add, getBySentence, remove };
})();
