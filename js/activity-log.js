/*
 * 학습 활동을 가볍게 기록해두는 곳. '나의 성장' 화면의 통계(연속 학습일 등)를 계산할 때 쓴다.
 * 어떤 화면에서 학습/복습/말하기 행동이 있었는지 시간과 함께만 남기고, 그 자체로는 아무것도 안 한다.
 */

const ACTIVITY_TYPES = {
  LEARN: "learn", // 오늘의 4문장 학습 완료
  REVIEW: "review", // 복습 문제 1개 채점
  SPEAK: "speak" // 발음/OPIc 녹음 저장
};

const ActivityStore = (() => {
  const KEY = "activityLog";

  function getAll() {
    return Storage.get(KEY, []);
  }

  function saveAll(list) {
    Storage.set(KEY, list);
  }

  function log(type, meta) {
    const list = getAll();
    list.push({ type, meta: meta || null, createdAt: new Date().toISOString() });
    saveAll(list);
  }

  function getByType(type) {
    return getAll().filter((e) => e.type === type);
  }

  return { getAll, log, getByType };
})();
