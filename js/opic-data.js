/*
 * OPIc 말하기 질문 데이터를 다루는 부분.
 * "1문장 -> 3문장 -> 5문장 -> 자연스러운 전체 답변"으로 단계적으로 발전시키는 구조라서,
 * 질문 하나마다 단계별 모범 답변(선택 사항)을 같이 저장한다.
 *
 * 질문 하나의 구조:
 * {
 *   id, question, questionKo,
 *   modelAnswers: { s1, s3, s5, full },  // 단계별 모범 답변 (직접 채워 넣는 텍스트, AI 자동생성 아님)
 *   createdAt
 * }
 */

const OPIC_LEVELS = [
  { key: "s1", label: "1문장으로 답변" },
  { key: "s3", label: "3문장으로 답변" },
  { key: "s5", label: "5문장으로 답변" },
  { key: "full", label: "자연스러운 전체 답변" }
];

const OpicQuestionStore = (() => {
  const KEY = "opicQuestions";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function emptyModelAnswers(existing) {
    return {
      s1: existing?.s1 || "",
      s3: existing?.s3 || "",
      s5: existing?.s5 || "",
      full: existing?.full || ""
    };
  }

  function add(input) {
    const list = getAll();
    const item = {
      id: "q_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      question: (input.question || "").trim(),
      questionKo: (input.questionKo || "").trim(),
      modelAnswers: {
        s1: (input.modelAnswers?.s1 || "").trim(),
        s3: (input.modelAnswers?.s3 || "").trim(),
        s5: (input.modelAnswers?.s5 || "").trim(),
        full: (input.modelAnswers?.full || "").trim()
      },
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function update(id, updates) {
    const list = getAll();
    const idx = list.findIndex((q) => q.id === id);
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      question: updates.question !== undefined ? updates.question : list[idx].question,
      questionKo: updates.questionKo !== undefined ? updates.questionKo : list[idx].questionKo,
      modelAnswers: updates.modelAnswers
        ? { ...list[idx].modelAnswers, ...updates.modelAnswers }
        : list[idx].modelAnswers
    };
    saveAll(list);
    return list[idx];
  }

  function remove(id) {
    saveAll(getAll().filter((q) => q.id !== id));
  }

  function getById(id) {
    return getAll().find((q) => q.id === id) || null;
  }

  return { getAll, add, update, remove, getById, emptyModelAnswers };
})();
