/*
 * 내가 실제로 적어본 OPIc 답변을 기록해두는 곳 (질문/단계별 이력).
 * 자동 채점이나 교정은 하지 않고, 나중에 직접 다시 읽어보거나
 * '나의 성장' 화면에서 답변 개수 등을 보여줄 때 재사용할 예정이다.
 */

const OpicAnswerStore = (() => {
  const KEY = "opicAnswers";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function add(questionId, levelIndex, answerText) {
    const list = getAll();
    const item = {
      id: "oa_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      questionId,
      levelIndex,
      answerText: (answerText || "").trim(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function getByQuestion(questionId) {
    return getAll()
      .filter((a) => a.questionId === questionId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return { getAll, add, getByQuestion };
})();
