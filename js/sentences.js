/*
 * 문장 데이터를 다루는 부분(추가/수정/삭제/조회)과
 * "오늘 몇 번째 Day를 공부 중인지" 진행 상태를 다루는 부분.
 *
 * 문장 하나의 구조:
 * {
 *   id, day,
 *   english,        // 영어 문장
 *   meaningKo,       // 자연스러운 뜻
 *   literalKo,       // 영어 어순 직역
 *   keyExpressions,  // 핵심 표현
 *   grammarNote,     // 초보자용 쉬운 문법 설명
 *   createdAt
 * }
 *
 * 앞으로 암기복습(간격반복), 오답노트, 발음기록 같은 기능은
 * 이 문장의 id를 참조하는 별도 저장소를 추가하는 방식으로 확장한다.
 */

const SentenceStore = (() => {
  const KEY = "sentences";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function add(input) {
    const list = getAll();
    const item = {
      id: "sen_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      day: Number(input.day) || 1,
      english: (input.english || "").trim(),
      meaningKo: (input.meaningKo || "").trim(),
      literalKo: (input.literalKo || "").trim(),
      keyExpressions: (input.keyExpressions || "").trim(),
      grammarNote: (input.grammarNote || "").trim(),
      createdAt: new Date().toISOString()
    };
    list.push(item);
    saveAll(list);
    return item;
  }

  function update(id, updates) {
    const list = getAll();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      ...updates,
      day: updates.day !== undefined ? Number(updates.day) : list[idx].day
    };
    saveAll(list);
    return list[idx];
  }

  function remove(id) {
    saveAll(getAll().filter((s) => s.id !== id));
  }

  function getById(id) {
    return getAll().find((s) => s.id === id) || null;
  }

  function getByDay(day) {
    return getAll()
      .filter((s) => s.day === day)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  function getDays() {
    const days = [...new Set(getAll().map((s) => s.day))];
    return days.sort((a, b) => a - b);
  }

  return { getAll, add, update, remove, getById, getByDay, getDays };
})();

const ProgressStore = (() => {
  const KEY = "todayProgress";

  function get() {
    return Storage.get(KEY, { viewDay: 1, completedDays: [] });
  }

  function set(progress) {
    Storage.set(KEY, progress);
  }

  function setViewDay(day) {
    const p = get();
    p.viewDay = day;
    set(p);
    return p;
  }

  function completeDay(day) {
    const p = get();
    if (!p.completedDays.includes(day)) {
      p.completedDays.push(day);
    }
    const days = SentenceStore.getDays();
    const nextDay = days.find((d) => d > day);
    p.viewDay = nextDay || day + 1;
    set(p);
    return p;
  }

  return { get, set, setViewDay, completeDay };
})();
