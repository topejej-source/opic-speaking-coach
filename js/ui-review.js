/*
 * "복습" 화면.
 * 오늘 복습해야 할 문장들을 순서대로 보여주고, 매번 무작위로
 * 한국어->영어 말하기 / 빈칸 채우기 / 단어 순서 맞추기 중 하나를 출제한다.
 */

const UIReview = (() => {
  let queue = [];
  let queuePos = 0;
  let stats = { correct: 0, wrong: 0 };
  let quizType = null;
  let blankState = null;
  let orderState = null;
  let revealed = false;
  let checked = false;
  let lastCorrect = null;

  function startSession() {
    const allIds = SentenceStore.getAll().map((s) => s.id);
    queue = ReviewStore.getDueToday(allIds);
    queuePos = 0;
    stats = { correct: 0, wrong: 0 };
    prepareCurrentQuiz();
  }

  function prepareCurrentQuiz() {
    revealed = false;
    checked = false;
    lastCorrect = null;
    blankState = null;
    orderState = null;
    if (queuePos >= queue.length) return;

    const sentence = SentenceStore.getById(queue[queuePos]);
    const types = ["ko-en", "blank", "order"];
    quizType = types[Math.floor(Math.random() * types.length)];

    if (quizType === "blank") {
      blankState = { userInput: "", blankInfo: Quiz.makeBlank(sentence) };
    } else if (quizType === "order") {
      orderState = Quiz.makeWordOrder(sentence);
    }
  }

  function render() {
    const container = document.getElementById("tab-review");
    const allSentences = SentenceStore.getAll();

    if (allSentences.length === 0) {
      container.innerHTML = `
        <div class="card empty-state">
          <p>아직 등록된 문장이 없어요.<br>먼저 '오늘의 4문장'을 학습하면 복습 일정이 자동으로 만들어져요.</p>
        </div>
      `;
      return;
    }

    if (queuePos >= queue.length) {
      container.innerHTML = renderSessionEnd();
      bindSessionEndEvents();
      return;
    }

    const sentence = SentenceStore.getById(queue[queuePos]);
    container.innerHTML = `
      <div class="today-header">
        <div></div>
        <h2>복습 ${queuePos + 1} / ${queue.length}</h2>
        <div></div>
      </div>
      ${renderQuizCard(sentence)}
    `;
    bindQuizEvents(sentence);
  }

  function renderQuizCard(sentence) {
    if (quizType === "ko-en") return renderKoEn(sentence);
    if (quizType === "blank") return renderBlank(sentence);
    if (quizType === "order") return renderOrder(sentence);
    return "";
  }

  // ---------- 한국어 -> 영어 말하기 ----------
  function renderKoEn(sentence) {
    return `
      <div class="card">
        <div class="field-label">이 뜻을 영어로 말해보세요</div>
        <p class="sentence-en" style="font-size:1.15rem;">${escapeHtml(sentence.meaningKo)}</p>

        ${
          !revealed
            ? `<button class="btn btn-primary" id="reveal-btn" style="width:100%;">정답 보기</button>`
            : `
              <div class="field-block" style="border-top:none; padding-top:0;">
                <div class="sentence-top">
                  <button class="listen-btn" id="listen-btn" title="듣기">🔊</button>
                  <p class="sentence-en">${escapeHtml(sentence.english)}</p>
                </div>
                <div class="field-value muted">${escapeHtml(sentence.literalKo)}</div>
              </div>
              <div class="self-grade">
                <p class="field-label">내가 말한 게 맞았나요?</p>
                <div class="self-grade-btns">
                  <button class="btn btn-danger" id="grade-wrong">틀렸어요</button>
                  <button class="btn btn-primary" id="grade-correct">맞았어요</button>
                </div>
              </div>
            `
        }
      </div>
    `;
  }

  // ---------- 빈칸 채우기 ----------
  function renderBlank(sentence) {
    const info = blankState.blankInfo;
    return `
      <div class="card">
        <div class="field-label">빈칸에 알맞은 단어를 넣어보세요</div>
        <p class="sentence-en" style="font-size:1.1rem;">${escapeHtml(info.displaySentence)}</p>
        <div class="field-value muted" style="margin-bottom:12px;">${escapeHtml(sentence.meaningKo)}</div>

        <input type="text" id="blank-input" class="quiz-input" placeholder="정답 입력"
          value="${escapeHtml(blankState.userInput)}" ${checked ? "disabled" : ""} autocomplete="off">

        ${
          checked
            ? `<div class="quiz-feedback ${lastCorrect ? "correct" : "wrong"}">
                 ${lastCorrect ? "정답이에요! 🎉" : `아쉬워요. 정답은 <b>${escapeHtml(info.answer)}</b> 이에요.`}
               </div>
               <button class="btn btn-primary" id="next-btn" style="width:100%;">다음</button>`
            : `<button class="btn btn-primary" id="check-blank-btn" style="width:100%;">확인</button>`
        }
      </div>
    `;
  }

  // ---------- 단어 순서 맞추기 ----------
  function renderOrder(sentence) {
    return `
      <div class="card">
        <div class="field-label">뜻에 맞게 단어를 순서대로 눌러보세요</div>
        <div class="field-value muted" style="margin-bottom:12px;">${escapeHtml(sentence.meaningKo)}</div>

        <div class="word-answer-area" id="answer-area">
          ${orderState.answer.map((w) => `<span class="word-tile answer" data-id="${w.id}">${escapeHtml(w.text)}</span>`).join("") || `<span class="word-answer-placeholder">여기를 채워보세요</span>`}
        </div>

        <div class="word-pool-area" id="pool-area">
          ${orderState.pool.map((w) => `<span class="word-tile pool" data-id="${w.id}">${escapeHtml(w.text)}</span>`).join("")}
        </div>

        ${
          checked
            ? `<div class="quiz-feedback ${lastCorrect ? "correct" : "wrong"}">
                 ${lastCorrect ? "정답이에요! 🎉" : `아쉬워요. 정답은 <b>${escapeHtml(orderState.original.join(" "))}</b> 이에요.`}
               </div>
               <button class="btn btn-primary" id="next-btn" style="width:100%;">다음</button>`
            : `<button class="btn btn-primary" id="check-order-btn" style="width:100%;" ${orderState.pool.length ? "" : ""}>확인</button>`
        }
      </div>
    `;
  }

  function renderSessionEnd() {
    const total = stats.correct + stats.wrong;
    if (total === 0) {
      return `
        <div class="card empty-state">
          <p>오늘 복습할 문장이 없어요.<br>모두 완료했거나, 아직 복습 일정이 없어요.</p>
        </div>
      `;
    }
    return `
      <div class="card day-complete-box">
        <p style="font-size:1.05rem; font-weight:700;">오늘 복습 끝! 🎉</p>
        <p class="field-value muted">총 ${total}개 중 맞음 ${stats.correct}개 · 틀림 ${stats.wrong}개</p>
        <button class="btn btn-secondary" id="restart-review">다시 확인하기</button>
      </div>
    `;
  }

  function bindSessionEndEvents() {
    document.getElementById("restart-review")?.addEventListener("click", () => {
      startSession();
      render();
    });
  }

  function bindQuizEvents(sentence) {
    if (quizType === "ko-en") {
      document.getElementById("reveal-btn")?.addEventListener("click", () => {
        revealed = true;
        render();
      });
      document.getElementById("listen-btn")?.addEventListener("click", () => TTS.speak(sentence.english));
      document.getElementById("grade-correct")?.addEventListener("click", () => gradeAndNext(sentence, true));
      document.getElementById("grade-wrong")?.addEventListener("click", () => gradeAndNext(sentence, false));
    }

    if (quizType === "blank") {
      const input = document.getElementById("blank-input");
      input?.addEventListener("input", (e) => {
        blankState.userInput = e.target.value;
      });
      document.getElementById("check-blank-btn")?.addEventListener("click", () => {
        const isCorrect = Quiz.checkBlankAnswer(blankState.blankInfo, blankState.userInput);
        checked = true;
        lastCorrect = isCorrect;
        render();
      });
      document.getElementById("next-btn")?.addEventListener("click", () => gradeAndNext(sentence, lastCorrect));
    }

    if (quizType === "order") {
      document.querySelectorAll("#pool-area .word-tile").forEach((el) => {
        el.addEventListener("click", () => {
          if (checked) return;
          const id = el.dataset.id;
          const idx = orderState.pool.findIndex((w) => w.id === id);
          if (idx === -1) return;
          const [word] = orderState.pool.splice(idx, 1);
          orderState.answer.push(word);
          render();
        });
      });
      document.querySelectorAll("#answer-area .word-tile").forEach((el) => {
        el.addEventListener("click", () => {
          if (checked) return;
          const id = el.dataset.id;
          const idx = orderState.answer.findIndex((w) => w.id === id);
          if (idx === -1) return;
          const [word] = orderState.answer.splice(idx, 1);
          orderState.pool.push(word);
          render();
        });
      });
      document.getElementById("check-order-btn")?.addEventListener("click", () => {
        checked = true;
        lastCorrect = Quiz.checkWordOrder(orderState);
        render();
      });
      document.getElementById("next-btn")?.addEventListener("click", () => gradeAndNext(sentence, lastCorrect));
    }
  }

  function gradeAndNext(sentence, isCorrect) {
    ReviewStore.recordResult(sentence.id, isCorrect);
    ActivityStore.log(ACTIVITY_TYPES.REVIEW, { sentenceId: sentence.id, correct: isCorrect });
    if (isCorrect) {
      stats.correct += 1;
    } else {
      stats.wrong += 1;
      logMistake(sentence);
    }
    queuePos += 1;
    prepareCurrentQuiz();
    render();
    if (typeof App !== "undefined") App.refreshBadges();
  }

  // 어떤 문제 유형에서 틀렸는지에 따라 오답노트 카테고리를 자동으로 분류해서 기록한다.
  function logMistake(sentence) {
    if (quizType === "order") {
      MistakeLogStore.add(sentence.id, "문장", "단어 순서를 헷갈렸어요.");
    } else if (quizType === "blank" && blankState) {
      const category = blankState.blankInfo.fromKeyExpression ? "표현" : "단어";
      MistakeLogStore.add(sentence.id, category, `정답: ${blankState.blankInfo.answer}`);
    } else if (quizType === "ko-en") {
      MistakeLogStore.add(sentence.id, "문법", "한국어를 보고 영어로 바로 말하기 어려웠어요.");
    }
  }

  function reset() {
    queue = [];
    queuePos = 0;
  }

  return { render, startSession, reset };
})();
