/*
 * '나의 성장' 화면에서 보여줄 통계를 계산한다.
 * 이 파일은 아무것도 새로 저장하지 않고, 다른 저장소(SentenceStore/ReviewStore/ActivityStore/
 * MistakeLogStore/PronunciationNoteStore/OpicQuestionStore 등)에 이미 쌓인 기록을 읽어서 집계만 한다.
 */

const GrowthStats = (() => {
  function countLearnedSentences() {
    const ids = SentenceStore.getAll().map((s) => s.id);
    const reviewMap = ReviewStore.getAll();
    return ids.filter((id) => !!reviewMap[id]).length;
  }

  function countTotalReviews() {
    const reviewMap = ReviewStore.getAll();
    return Object.values(reviewMap).reduce((sum, s) => sum + (s.reviewCount || 0), 0);
  }

  function countSpeakingEvents() {
    return ActivityStore.getByType(ACTIVITY_TYPES.SPEAK).length;
  }

  function computeStreakDays() {
    const dates = new Set(ActivityStore.getAll().map((e) => e.createdAt.slice(0, 10)));
    const today = ReviewStore.todayStr();
    let checkDate = dates.has(today) ? today : ReviewStore.addDays(today, -1);
    let streak = 0;
    while (dates.has(checkDate)) {
      streak++;
      checkDate = ReviewStore.addDays(checkDate, -1);
    }
    return streak;
  }

  function getMistakeCategoryCounts() {
    const counts = { 문법: 0, 단어: 0, 표현: 0, 발음: 0, 문장: 0 };
    MistakeLogStore.getAll().forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    PronunciationNoteStore.getAll().forEach(() => {
      counts["발음"] = (counts["발음"] || 0) + 1;
    });
    return counts;
  }

  function getTopMistakeSentences(limit) {
    const bySentence = {};
    MistakeLogStore.getAll().forEach((m) => {
      bySentence[m.sentenceId] = (bySentence[m.sentenceId] || 0) + 1;
    });
    PronunciationNoteStore.getAll().forEach((n) => {
      bySentence[n.sentenceId] = (bySentence[n.sentenceId] || 0) + 1;
    });
    return Object.entries(bySentence)
      .map(([sentenceId, count]) => ({ sentence: SentenceStore.getById(sentenceId), count }))
      .filter((e) => e.sentence)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit || 5);
  }

  // 날짜별 활동 횟수 맵 (달력 화면에서 씀). { "YYYY-MM-DD": 횟수 }
  function getActivityCountsByDate() {
    const counts = {};
    ActivityStore.getAll().forEach((e) => {
      const date = e.createdAt.slice(0, 10);
      counts[date] = (counts[date] || 0) + 1;
    });
    return counts;
  }

  function getOpicProgressSummary() {
    const questions = OpicQuestionStore.getAll();
    const progressMap = OpicProgressStore.getAll();
    const masteredCount = questions.filter((q) => progressMap[q.id]?.isMastered).length;
    const totalAnswers = OpicAnswerStore.getAll().length;
    const perQuestion = questions.map((q) => ({
      question: q.question,
      levelIndex: progressMap[q.id]?.levelIndex ?? 0,
      isMastered: progressMap[q.id]?.isMastered || false
    }));
    return { masteredCount, totalQuestions: questions.length, totalAnswers, perQuestion };
  }

  return {
    countLearnedSentences,
    countTotalReviews,
    countSpeakingEvents,
    computeStreakDays,
    getActivityCountsByDate,
    getMistakeCategoryCounts,
    getTopMistakeSentences,
    getOpicProgressSummary
  };
})();
