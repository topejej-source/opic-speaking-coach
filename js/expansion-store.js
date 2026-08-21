/*
 * 문장 확장 연습에서 내가 써본 확장 문장을 저장해두는 곳.
 * 자동 채점/교정은 하지 않는다. 나중에 스스로 다시 읽어보거나,
 * 원하면 대화창에 그대로 붙여넣어 확인받는 용도로 쓴다.
 */

const ExpansionStore = (() => {
  const KEY = "expansionAttempts";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function add(sentenceId, hintWord, text) {
    const list = getAll();
    const item = {
      id: "ex_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      sentenceId,
      hintWord,
      text: (text || "").trim(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function getBySentence(sentenceId) {
    return getAll()
      .filter((a) => a.sentenceId === sentenceId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function remove(id) {
    saveAll(getAll().filter((a) => a.id !== id));
  }

  return { getAll, add, getBySentence, remove };
})();
