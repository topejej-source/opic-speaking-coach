/*
 * 간격 반복(SRS: Spaced Repetition) 일정 관리.
 *
 * 규칙:
 *  - 문장을 처음 학습하면 1일 후 복습이 잡힌다.
 *  - 복습에서 맞히면 다음 간격(1일 -> 3일 -> 7일 -> 14일)으로 점점 늘어난다.
 *  - 14일 복습까지 맞히면 '완료(mastered)' 처리되어 더 이상 출제되지 않는다.
 *  - 복습에서 틀리면 단계가 처음(1일 후)으로 되돌아간다. -> 틀린 문장이 더 자주 출제됨.
 *
 * 문장 하나의 복습 상태:
 * {
 *   sentenceId, stage, nextReviewDate("YYYY-MM-DD"),
 *   wrongCount, reviewCount, isMastered, lastResult, lastReviewedAt
 * }
 *
 * 나중에 오답노트(5단계)는 wrongCount / lastResult 값을 그대로 활용하면 된다.
 */

const SRS_INTERVAL_DAYS = [1, 3, 7, 14];

const ReviewStore = (() => {
  const KEY = "reviewStates";

  function getAll() {
    return Storage.get(KEY, {});
  }

  function saveAll(map) {
    Storage.set(KEY, map);
  }

  function todayStr() {
    return dateToStr(new Date());
  }

  function dateToStr(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDays(dateStr, days) {
    const d = new Date(dateStr + "T00:00:00");
    d.setDate(d.getDate() + days);
    return dateToStr(d);
  }

  // 새로 학습한 문장을 복습 일정에 등록 (이미 등록된 경우는 건너뜀)
  function scheduleNew(sentenceId) {
    const map = getAll();
    if (map[sentenceId]) return;
    map[sentenceId] = {
      sentenceId,
      stage: 0,
      nextReviewDate: addDays(todayStr(), SRS_INTERVAL_DAYS[0]),
      wrongCount: 0,
      reviewCount: 0,
      isMastered: false,
      lastResult: null,
      lastReviewedAt: null
    };
    saveAll(map);
  }

  function getState(sentenceId) {
    return getAll()[sentenceId] || null;
  }

  // 주어진 문장 id들 중, 오늘 복습해야 할 것만 골라서 반환
  function getDueToday(sentenceIds) {
    const map = getAll();
    const today = todayStr();
    return sentenceIds.filter((id) => {
      const s = map[id];
      return s && !s.isMastered && s.nextReviewDate <= today;
    });
  }

  function countDueToday(sentenceIds) {
    return getDueToday(sentenceIds).length;
  }

  function recordResult(sentenceId, isCorrect) {
    const map = getAll();
    const state = map[sentenceId];
    if (!state) return null;

    state.reviewCount += 1;
    state.lastReviewedAt = new Date().toISOString();
    state.lastResult = isCorrect ? "correct" : "wrong";

    if (isCorrect) {
      const nextStage = state.stage + 1;
      if (nextStage >= SRS_INTERVAL_DAYS.length) {
        state.isMastered = true;
      } else {
        state.stage = nextStage;
        state.nextReviewDate = addDays(todayStr(), SRS_INTERVAL_DAYS[nextStage]);
      }
    } else {
      state.wrongCount += 1;
      state.stage = 0;
      state.nextReviewDate = addDays(todayStr(), SRS_INTERVAL_DAYS[0]);
    }

    saveAll(map);
    return state;
  }

  return {
    scheduleNew,
    getState,
    getDueToday,
    countDueToday,
    recordResult,
    todayStr,
    addDays,
    getAll
  };
})();
