/*
 * 복습 화면에서 쓰는 문제(퀴즈) 생성/채점 로직.
 * - 빈칸 채우기, 단어 순서 맞추기는 프로그램이 자동으로 채점한다.
 * - 한국어->영어 말하기는 음성 인식 없이(3단계에서 추가 예정) 본인이 정답을 보고 직접 채점한다.
 */

const Quiz = (() => {
  function tokenize(english) {
    return english.trim().split(/\s+/).filter(Boolean);
  }

  // 문장에서 빈칸으로 만들 단어 하나를 고른다. 핵심 표현에 있는 단어를 우선 선택.
  function makeBlank(sentence) {
    const words = tokenize(sentence.english);
    let targetIndex = -1;
    let fromKeyExpression = false;

    if (sentence.keyExpressions) {
      const candidates = sentence.keyExpressions
        .split(/[,()]/)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const cand of candidates) {
        const candWord = (cand.split(/\s+/)[0] || "").replace(/[^a-zA-Z']/g, "");
        if (!candWord) continue;
        const idx = words.findIndex(
          (w) => w.replace(/[^a-zA-Z']/g, "").toLowerCase() === candWord.toLowerCase()
        );
        if (idx !== -1) {
          targetIndex = idx;
          fromKeyExpression = true;
          break;
        }
      }
    }

    if (targetIndex === -1) {
      const pickable = words.length <= 2 ? words.map((_, i) => i) : words.map((_, i) => i).slice(1, -1);
      targetIndex = pickable[Math.floor(Math.random() * pickable.length)];
    }

    const answerClean = words[targetIndex].replace(/[^a-zA-Z']/g, "");
    const displaySentence = words.map((w, i) => (i === targetIndex ? "____" : w)).join(" ");

    // fromKeyExpression: 핵심 표현에서 고른 빈칸이면 '표현' 실수, 아니면 '단어' 실수로 분류하는 데 사용(오답노트).
    return { blankIndex: targetIndex, answer: answerClean, displaySentence, fromKeyExpression };
  }

  function checkBlankAnswer(blankInfo, userInput) {
    return userInput.trim().toLowerCase() === blankInfo.answer.toLowerCase();
  }

  // 단어 순서 맞추기용 데이터 생성 (섞인 단어 more, 정답 순서 원본)
  function makeWordOrder(sentence) {
    const original = tokenize(sentence.english);
    let pool;
    do {
      pool = original
        .map((text, i) => ({ id: "w" + i, text }))
        .sort(() => Math.random() - 0.5);
    } while (original.length > 2 && pool.map((w) => w.text).join(" ") === original.join(" "));

    return { original, pool, answer: [] };
  }

  function checkWordOrder(state) {
    const answerText = state.answer.map((w) => w.text).join(" ");
    return answerText.trim() === state.original.join(" ").trim();
  }

  return { tokenize, makeBlank, checkBlankAnswer, makeWordOrder, checkWordOrder };
})();
