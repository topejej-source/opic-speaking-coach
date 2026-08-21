/*
 * 앱을 처음 실행했을 때 화면이 비어있지 않도록 넣어두는 예시 문장.
 * (교재 문장을 그대로 옮긴 것이 아니라, 초보자 학습 방식을 보여주기 위한 샘플입니다.
 *  실제 학습은 "문장 보관함"에서 본인이 공부한 교재 문장으로 채워 넣으면 됩니다.)
 */

const SEED_SENTENCES = [
  {
    day: 1,
    english: "I am tired today.",
    meaningKo: "저는 오늘 피곤해요.",
    literalKo: "나는 이다 / 피곤한 / 오늘.",
    keyExpressions: "be tired (피곤하다)",
    grammarNote: "「I am + 형용사」는 '나는 ~하다'라는 뜻이에요. am 대신 is/are를 쓰기도 하는데, 주어가 I(나)일 때는 항상 am을 써요."
  },
  {
    day: 1,
    english: "I like coffee very much.",
    meaningKo: "저는 커피를 아주 좋아해요.",
    literalKo: "나는 좋아한다 / 커피를 / 아주 많이.",
    keyExpressions: "like ~ (~을 좋아하다), very much (아주 많이)",
    grammarNote: "영어는 '누가 + 한다 + 무엇을' 순서로 말해요. 우리말은 '누가 + 무엇을 + 한다' 순서라서 헷갈리기 쉬워요."
  },
  {
    day: 1,
    english: "Can you help me?",
    meaningKo: "저 좀 도와주시겠어요?",
    literalKo: "할 수 있나요 당신은 / 돕다 / 나를?",
    keyExpressions: "Can you ~? (~해 줄 수 있어요?), help me (나를 돕다)",
    grammarNote: "부탁할 때는 문장 맨 앞에 Can you를 붙이면 돼요. 끝을 올려 읽으면 질문이라는 게 더 잘 들려요."
  },
  {
    day: 1,
    english: "I go to work by bus.",
    meaningKo: "저는 버스를 타고 출근해요.",
    literalKo: "나는 간다 / 회사에 / 버스로.",
    keyExpressions: "go to work (출근하다), by bus (버스로)",
    grammarNote: "'무엇을 타고'는 「by + 교통수단」으로 말해요. by bus, by car, by subway처럼 뒤에 관사(a/the) 없이 바로 붙여요."
  }
];

function seedInitialDataIfEmpty() {
  const existing = Storage.get("sentences", null);
  if (existing === null) {
    Storage.set("sentences", []);
    SEED_SENTENCES.forEach((s) => SentenceStore.add(s));
  }
}

/*
 * OPIc 연습용 예시 질문. 모범 답변은 AI가 만든 게 아니라 직접 써넣은 샘플이며,
 * '질문 관리'에서 본인 상황에 맞게 자유롭게 수정/추가할 수 있다.
 */
const SEED_OPIC_QUESTIONS = [
  {
    question: "Can you introduce yourself?",
    questionKo: "자기소개를 해주세요.",
    modelAnswers: {
      s1: "My name is Jiwon, and I work in Seoul.",
      s3: "My name is Jiwon, and I work in Seoul. I have worked at my company for three years. In my free time, I enjoy watching movies.",
      s5: "My name is Jiwon, and I work in Seoul. I have worked at my company for three years. I live with my family near the office. In my free time, I enjoy watching movies. I also like drinking coffee on weekends.",
      full: "Hi, my name is Jiwon. I'm an office worker living in Seoul, and I've been at my current company for about three years now. I live with my family near my office, so my commute is pretty short. When I have free time, I really enjoy watching movies, and I also like relaxing with a good cup of coffee on the weekends."
    }
  },
  {
    question: "What do you usually do on weekends?",
    questionKo: "주말에 보통 무엇을 하나요?",
    modelAnswers: {
      s1: "I usually meet my friends on weekends.",
      s3: "I usually meet my friends on weekends. We often have lunch together. Sometimes we watch a movie, too.",
      s5: "I usually meet my friends on weekends. We often have lunch together. Sometimes we watch a movie, too. On Sunday mornings, I like to go for a walk. In the evening, I just relax at home.",
      full: "On weekends, I usually meet up with my friends. We often grab lunch together and sometimes watch a movie afterward. On Sunday mornings, I like to go for a walk in the park near my house, and in the evening, I just relax at home and get ready for the week ahead."
    }
  },
  {
    question: "Can you describe the place where you live?",
    questionKo: "당신이 사는 곳을 설명해주세요.",
    modelAnswers: {
      s1: "I live in an apartment in Seoul.",
      s3: "I live in an apartment in Seoul. It is close to a subway station. I have lived there for two years.",
      s5: "I live in an apartment in Seoul. It is close to a subway station. I have lived there for two years. My apartment is small but comfortable. There is a nice park nearby, too.",
      full: "I live in a small apartment in Seoul, close to a subway station, which makes getting around very convenient. I've lived there for about two years now. It's not very big, but it's comfortable, and there's a nice park just a short walk away where I like to take walks in the evening."
    }
  }
];

function seedOpicQuestionsIfEmpty() {
  const existing = Storage.get("opicQuestions", null);
  if (existing === null) {
    Storage.set("opicQuestions", []);
    SEED_OPIC_QUESTIONS.forEach((q) => OpicQuestionStore.add(q));
  }
}
