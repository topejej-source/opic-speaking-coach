/*
 * OPIc 질문별 진행 단계(1문장 -> 3문장 -> 5문장 -> 자연스러운 전체 답변)와
 * "며칠 뒤 같은 질문 재출제" 일정을 관리한다. 날짜 계산은 srs.js의 ReviewStore 도우미를 재사용한다.
 *
 * 규칙: 한 단계를 마치면 다음 단계는 며칠 뒤에 다시 출제된다.
 *   1문장 완료 -> 3일 뒤 3문장 단계
 *   3문장 완료 -> 5일 뒤 5문장 단계
 *   5문장 완료 -> 7일 뒤 전체 답변 단계
 *   전체 답변 완료 -> '완료' 처리
 */

const OPIC_LEVEL_INTERVAL_DAYS = [3, 5, 7];

const OpicProgressStore = (() => {
  const KEY = "opicProgress";

  function getAll() {
    return Storage.get(KEY, {});
  }

  function saveAll(map) {
    Storage.set(KEY, map);
  }

  function getState(questionId) {
    return getAll()[questionId] || null;
  }

  function ensureState(questionId) {
    const map = getAll();
    if (!map[questionId]) {
      map[questionId] = {
        questionId,
        levelIndex: 0,
        nextAskDate: null,
        isMastered: false,
        lastAnsweredAt: null
      };
      saveAll(map);
    }
    return map[questionId];
  }

  // 아직 한 번도 연습하지 않은 질문은 언제든 바로 연습 가능(= due)하다고 본다.
  function isDue(questionId) {
    const s = getState(questionId);
    if (!s) return true;
    if (s.isMastered) return false;
    if (!s.nextAskDate) return true;
    return s.nextAskDate <= ReviewStore.todayStr();
  }

  // 예약된 재출제 중 오늘 도래한 것만 센다 (신규 미연습 질문은 제외 - 항상 가능하므로 알림 의미가 없음)
  function countScheduledDue(questionIds) {
    const map = getAll();
    const today = ReviewStore.todayStr();
    return questionIds.filter((id) => {
      const s = map[id];
      return s && !s.isMastered && s.nextAskDate && s.nextAskDate <= today;
    }).length;
  }

  function completeLevel(questionId) {
    const map = getAll();
    const s = map[questionId] || ensureState(questionId);
    s.lastAnsweredAt = new Date().toISOString();

    const nextLevel = s.levelIndex + 1;
    if (nextLevel >= OPIC_LEVELS.length) {
      s.isMastered = true;
      s.nextAskDate = null;
    } else {
      s.levelIndex = nextLevel;
      s.nextAskDate = ReviewStore.addDays(ReviewStore.todayStr(), OPIC_LEVEL_INTERVAL_DAYS[nextLevel - 1]);
    }

    map[questionId] = s;
    saveAll(map);
    return s;
  }

  return { getAll, getState, ensureState, isDue, countScheduledDue, completeLevel };
})();
