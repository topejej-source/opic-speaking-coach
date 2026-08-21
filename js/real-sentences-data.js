/*
 * 사용자가 실제로 '왕초보 영어회화 100일의 기적'으로 공부한 문장 148개 (Day 1~37).
 * 데모용 SEED_SENTENCES를 대체하는 진짜 학습 데이터.
 *
 * 각 문장은 사용자가 준 원문(영어/직역)을 그대로 쓰고,
 * 자연스러운 뜻 / 핵심 표현 / 초보자용 문법 설명은 이 파일에서 새로 채워 넣었다.
 */

const REAL_SENTENCES = [
  // Day 1
  { day: 1, english: "I'm sorry for the late reply.", meaningKo: "답장이 늦어서 죄송해요.", literalKo: "나는 미안해 / 늦은 답장에 대해.", keyExpressions: "I'm sorry for ~ (~해서 미안하다)", grammarNote: "「I'm sorry for + 명사」는 '~해서 미안하다'는 뜻이에요. for 뒤에는 이유가 되는 명사(구)가 와요." },
  { day: 1, english: "Never mind. It's not important.", meaningKo: "신경 쓰지 마. 중요한 거 아니야.", literalKo: "신경 쓰지 마. / 그건 중요하지 않아.", keyExpressions: "Never mind (신경 쓰지 마, 괜찮아)", grammarNote: "Never mind는 상대를 안심시킬 때 쓰는 짧은 표현이에요. 문장 하나로 외워두면 바로 쓸 수 있어요." },
  { day: 1, english: "Dinner is ready. Come and get it.", meaningKo: "저녁 다 됐어. 와서 먹어.", literalKo: "저녁은 준비됐어. / 와서 먹어.", keyExpressions: "be ready (준비되다), come and get it (와서 가져가다/먹어라)", grammarNote: "「Come and + 동사원형」은 '와서 ~해라'는 뜻으로, 두 동작을 자연스럽게 이어줘요." },
  { day: 1, english: "Smells good. What are we having?", meaningKo: "냄새 좋다. 우리 뭐 먹어?", literalKo: "냄새 좋다. / 뭘 / 우리는 먹는 거야?", keyExpressions: "smell + 형용사 (~한 냄새가 나다), have (먹다)", grammarNote: "smell 뒤에 good처럼 형용사를 바로 쓰면 '~한 냄새가 나다'는 뜻이 돼요. have는 '먹다'라는 뜻으로도 자주 쓰여요." },

  // Day 2
  { day: 2, english: "You made it. Congratulations!", meaningKo: "너 해냈구나. 축하해!", literalKo: "너 해냈어. / 축하해!", keyExpressions: "make it (해내다, 성공하다)", grammarNote: "make it은 '시간 맞춰 도착하다' 또는 '성공하다'는 뜻으로 아주 많이 쓰이는 표현이에요." },
  { day: 2, english: "Let's toast! Bottoms up!", meaningKo: "건배하자! 원샷!", literalKo: "우리 건배하자! / 원샷!", keyExpressions: "Let's toast (건배하자), Bottoms up (원샷, 잔을 비우자)", grammarNote: "「Let's + 동사원형」은 '~하자'는 제안 표현이에요. 술자리에서 바로 쓸 수 있는 짧은 문장들이에요." },
  { day: 2, english: "Hello? We're stuck in the elevator.", meaningKo: "여보세요? 저희 엘리베이터에 갇혔어요.", literalKo: "여보세요? / 우리는 갇혔어 / 엘리베이터 안에.", keyExpressions: "be stuck in ~ (~에 갇히다)", grammarNote: "be stuck in은 '~안에 갇혀 있다'는 뜻으로, 위급 상황을 설명할 때 유용해요." },
  { day: 2, english: "Please calm down. I'll send someone in a minute.", meaningKo: "제발 진정하세요. 곧 사람을 보낼게요.", literalKo: "제발 진정하세요. / 내가 사람을 보낼게요 / 곧.", keyExpressions: "calm down (진정하다), in a minute (곧, 금방)", grammarNote: "「I'll + 동사원형」은 지금 결정해서 하기로 한 일을 말할 때 써요. in a minute은 '금방, 곧'이라는 시간 표현이에요." },

  // Day 3
  { day: 3, english: "I'm starving. Let's grab a bite.", meaningKo: "나 배고파 죽겠어. 우리 뭐 좀 먹자.", literalKo: "나는 배고파 죽겠어. / 우리 뭐 좀 먹자.", keyExpressions: "starving (배고파 죽겠는), grab a bite (간단히 먹다)", grammarNote: "grab a bite는 '간단히 요기하다'는 뜻의 구어 표현이에요. grab 뒤에 음식 관련 단어를 넣어 자주 써요." },
  { day: 3, english: "I'm way too tired to eat.", meaningKo: "나 너무 피곤해서 먹을 힘도 없어.", literalKo: "나는 너무 피곤해 / 먹기에는.", keyExpressions: "too ~ to (너무 ~해서 …할 수 없다)", grammarNote: "「too + 형용사 + to + 동사원형」은 '너무 ~해서 …할 수 없다'는 뜻이에요. way는 too를 강조하는 구어체 표현이에요." },
  { day: 3, english: "You look down today. What's wrong?", meaningKo: "오늘 너 우울해 보여. 무슨 일 있어?", literalKo: "너는 우울해 보여 / 오늘. / 뭐가 문제야?", keyExpressions: "look down (우울해 보이다), What's wrong? (무슨 일이야?)", grammarNote: "「look + 형용사」는 '~해 보이다'는 뜻이에요. down은 여기서 '기분이 가라앉은'이라는 형용사로 쓰였어요." },
  { day: 3, english: "My mother was hospitalized yesterday.", meaningKo: "어제 우리 엄마가 입원하셨어.", literalKo: "우리 엄마는 입원했어 / 어제.", keyExpressions: "be hospitalized (입원하다)", grammarNote: "hospitalize는 '입원시키다'라는 동사라서, '입원하다'라고 말할 땐 수동태 be hospitalized로 써요." },

  // Day 4
  { day: 4, english: "Slow down. You're driving too fast.", meaningKo: "천천히 가. 너 너무 빨리 운전하고 있어.", literalKo: "천천히 가. / 너는 운전하고 있어 / 너무 빠르게.", keyExpressions: "slow down (속도를 줄이다)", grammarNote: "「be동사 + -ing」는 지금 진행 중인 동작을 말할 때 써요. 여기서는 지금 운전하고 있는 상황을 나타내요." },
  { day: 4, english: "We have to hurry to make it by seven.", meaningKo: "7시까지 도착하려면 서둘러야 해.", literalKo: "우리는 서둘러야 해 / 7시까지 도착하려면.", keyExpressions: "make it by ~ (~까지 도착하다/해내다)", grammarNote: "「have to + 동사원형」은 '~해야 한다'는 뜻이에요. make it by는 앞서 배운 make it에 '시간'을 붙인 표현이에요." },
  { day: 4, english: "You're the most beautiful woman ever.", meaningKo: "당신은 지금까지 본 여자 중에 제일 아름다워요.", literalKo: "당신은 가장 아름다운 여자야 / 지금까지.", keyExpressions: "the most + 형용사 (가장 ~한), ever (지금까지)", grammarNote: "「the most + 형용사」는 최상급 표현이에요. ever를 문장 끝에 붙이면 '지금까지 중에'라는 뜻이 더해져요." },
  { day: 4, english: "I'm flattered. You make me blush.", meaningKo: "그렇게 말해주니 부끄럽네요.", literalKo: "나는 과찬을 받았네. / 당신은 나를 부끄럽게 해.", keyExpressions: "be flattered (과찬이다), make me + 동사원형 (나를 ~하게 만들다)", grammarNote: "「make + 사람 + 동사원형」은 '누구를 ~하게 만들다'는 사역동사 구문이에요." },

  // Day 5
  { day: 5, english: "I can't work up the courage to do it.", meaningKo: "그걸 할 용기가 안 나.", literalKo: "나는 낼 수 없어 / 용기를 / 그걸 할.", keyExpressions: "work up the courage (용기를 내다)", grammarNote: "work up은 '(감정 등을) 끌어올리다'는 뜻으로, work up the courage는 '용기를 짜내다'는 뜻의 세트 표현이에요." },
  { day: 5, english: "Don't be such a baby. It's pathetic.", meaningKo: "그렇게 엄살 좀 부리지 마. 한심하다.", literalKo: "그렇게 엄살떨지 마. / 그건 한심해.", keyExpressions: "such a baby (엄살쟁이, 어린애처럼 구는 사람)", grammarNote: "「Don't be ~」는 '~하지 마'라는 명령문이에요. such a + 명사는 '정말 ~한'이라는 뜻으로 강조할 때 써요." },
  { day: 5, english: "Your English is very good. I'm impressed.", meaningKo: "너 영어 정말 잘한다. 감동이야.", literalKo: "네 영어는 정말 좋아. / 나는 감탄했어.", keyExpressions: "be impressed (감명받다, 감탄하다)", grammarNote: "impress는 '감명을 주다'는 뜻이라, 내가 감탄했다고 할 땐 수동태 I'm impressed로 표현해요." },
  { day: 5, english: "Thanks, but I still have a long way to go.", meaningKo: "고마워. 근데 나는 아직 갈 길이 멀어.", literalKo: "고마워. / 하지만 나는 아직 가지고 있어 / 가야 할 먼 길을.", keyExpressions: "have a long way to go (아직 갈 길이 멀다)", grammarNote: "「have a long way to go」는 목표까지 아직 많이 남았다는 뜻의 관용 표현이에요." },

  // Day 6
  { day: 6, english: "I'm sorry if I hurt your feelings.", meaningKo: "혹시 내가 네 마음 상하게 했다면 미안해.", literalKo: "나는 미안해 / 만약 내가 네 마음을 상하게 했다면.", keyExpressions: "hurt one's feelings (마음을 상하게 하다)", grammarNote: "「if + 주어 + 동사」는 '만약 ~라면'이라는 조건을 나타내요. 사과할 때 자주 붙는 패턴이에요." },
  { day: 6, english: "Don't bother. It's too late.", meaningKo: "애쓸 필요 없어. 이미 늦었어.", literalKo: "애쓰지 마. / 너무 늦었어.", keyExpressions: "Don't bother (신경 쓰지 마, 애쓰지 마)", grammarNote: "Don't bother는 굳이 그럴 필요 없다고 말할 때 쓰는 짧고 자주 쓰이는 표현이에요." },
  { day: 6, english: "I failed to pass the test. I think I should give up.", meaningKo: "나 시험에 떨어졌어. 포기해야 할 것 같아.", literalKo: "나는 시험에 떨어졌어. / 나는 생각해 / 내가 포기해야 한다고.", keyExpressions: "fail to ~ (~하는 데 실패하다), give up (포기하다)", grammarNote: "「I think + 주어 + 동사」는 '나는 ~라고 생각해'라는 뜻이에요. that은 생략할 수 있어요." },
  { day: 6, english: "Don't say that. Think positive.", meaningKo: "그런 말 하지 마. 긍정적으로 생각해.", literalKo: "그런 말 하지 마. / 긍정적으로 생각해.", keyExpressions: "think positive (긍정적으로 생각하다)", grammarNote: "Don't + 동사원형은 '~하지 마'라는 명령문이에요. 두 문장 다 짧은 명령문 형태예요." },

  // Day 7
  { day: 7, english: "Unbelievable! How could you say that?", meaningKo: "믿을 수가 없네! 어떻게 그런 말을 할 수 있어?", literalKo: "믿을 수 없어! / 어떻게 네가 그런 말을 할 수 있어?", keyExpressions: "How could you ~? (어떻게 네가 ~할 수 있어?)", grammarNote: "「How could you + 동사원형?」은 상대의 행동에 놀라거나 서운할 때 쓰는 표현이에요." },
  { day: 7, english: "Sorry, I think I overreacted.", meaningKo: "미안해. 내가 좀 오버한 것 같아.", literalKo: "미안해. / 나는 생각해 / 내가 과민반응했다고.", keyExpressions: "overreact (과민반응하다)", grammarNote: "overreact는 '지나치게 반응하다'는 뜻이에요. 과거에 한 행동을 인정할 때 과거형으로 써요." },
  { day: 7, english: "I want to bring a coat. It'll get chilly tonight.", meaningKo: "코트 가져가고 싶어. 오늘 밤 쌀쌀해질 거야.", literalKo: "나는 코트를 가져가고 싶어. / 쌀쌀해질 거야 / 오늘 밤.", keyExpressions: "get chilly (쌀쌀해지다)", grammarNote: "「get + 형용사」는 '~해지다'라는 변화를 나타내요. will의 축약형 'll도 함께 익혀두세요." },
  { day: 7, english: "Suit yourself, but I don't need one.", meaningKo: "네 맘대로 해. 나는 안 필요해.", literalKo: "네 마음대로 해. / 하지만 나는 하나 필요 없어.", keyExpressions: "Suit yourself (네 마음대로 해)", grammarNote: "Suit yourself는 상대의 선택을 존중하되 나는 다른 생각임을 나타낼 때 쓰는 표현이에요." },

  // Day 8
  { day: 8, english: "I can't believe it. Are you sure?", meaningKo: "믿기지가 않아. 너 확실해?", literalKo: "나는 그걸 믿을 수 없어. / 너 확실해?", keyExpressions: "I can't believe it (믿을 수가 없어)", grammarNote: "「can't believe + 목적어」는 놀라움을 표현할 때 아주 자주 쓰는 패턴이에요." },
  { day: 8, english: "Absolutely. I'm 100% positive.", meaningKo: "당연하지. 100% 확실해.", literalKo: "물론이지. / 나는 100% 확신해.", keyExpressions: "be positive (확신하다)", grammarNote: "positive는 '긍정적인'뿐 아니라 '확신하는'이라는 뜻으로도 자주 쓰여요." },
  { day: 8, english: "What do you want to have?", meaningKo: "너 뭐 먹고 싶어?", literalKo: "무엇을 / 너는 먹고 싶어?", keyExpressions: "want to have (먹고 싶다)", grammarNote: "의문사 What이 문장 맨 앞에 오고, 「do you want to + 동사원형?」이 이어지는 의문문 구조예요." },
  { day: 8, english: "I don't care. It's up to you.", meaningKo: "나는 상관없어. 너한테 달렸어.", literalKo: "나는 상관없어. / 그건 달렸어 / 너에게.", keyExpressions: "be up to you (너에게 달려 있다)", grammarNote: "be up to는 '~에게 달려 있다'는 뜻으로 결정권을 상대에게 넘길 때 써요." },

  // Day 9
  { day: 9, english: "We're going to the movies. Want to join us?", meaningKo: "우리 영화 보러 갈 건데. 같이 갈래?", literalKo: "우리는 갈 거야 / 영화 보러. / 우리와 함께할래?", keyExpressions: "join us (우리와 함께하다)", grammarNote: "「be going to + 동사원형」은 이미 정해진 가까운 미래 계획을 말할 때 써요." },
  { day: 9, english: "I'd love to. Thanks a lot.", meaningKo: "완전 좋지. 정말 고마워.", literalKo: "나는 정말 그러고 싶어. / 정말 고마워.", keyExpressions: "I'd love to (완전 좋아, 그러고 싶어)", grammarNote: "I'd love to는 I would love to의 줄임말로, 제안을 반갑게 수락할 때 쓰는 표현이에요." },
  { day: 9, english: "I can't talk for long. I gotta go.", meaningKo: "오래 통화 못 해. 나 가야 돼.", literalKo: "나는 이야기할 수 없어 / 오래. / 나는 가야 해.", keyExpressions: "gotta (have got to의 줄임말, ~해야 한다)", grammarNote: "gotta는 have got to를 편하게 줄인 구어체 표현으로, '~해야 한다'는 뜻이에요." },
  { day: 9, english: "So you're not available now? I'll call you back later then.", meaningKo: "그럼 지금 통화 안 돼? 그럼 나중에 다시 전화할게.", literalKo: "그럼 너는 시간이 안 돼 / 지금? / 내가 다시 전화할게 / 나중에 그러면.", keyExpressions: "call back (다시 전화하다)", grammarNote: "available은 '시간이 되는, 이용 가능한'이라는 뜻으로 약속을 잡을 때 자주 써요." },

  // Day 10
  { day: 10, english: "Did you know he would come to the party?", meaningKo: "그 사람 파티에 올 거라는 거 알고 있었어?", literalKo: "너 알고 있었어? / 그가 올 거라는 걸 / 파티에.", keyExpressions: "know + 절 (~라는 걸 알다)", grammarNote: "주절이 과거(Did you know)일 때, 그 안의 미래(will)는 would로 바뀌어요." },
  { day: 10, english: "I had no idea. He's a party pooper.", meaningKo: "전혀 몰랐어. 걔 분위기 깨는 애잖아.", literalKo: "나는 전혀 몰랐어. / 그는 분위기 깨는 사람이야.", keyExpressions: "have no idea (전혀 모르다), party pooper (분위기 깨는 사람)", grammarNote: "have no idea는 '전혀 모른다'는 뜻으로 I don't know보다 더 강한 느낌이에요." },
  { day: 10, english: "Can you get me some water, please?", meaningKo: "나 물 좀 가져다줄 수 있어?", literalKo: "너 가져다줄 수 있어? 나에게 / 물 좀.", keyExpressions: "get me ~ (나에게 ~을 가져다주다)", grammarNote: "「get + 사람 + 사물」은 '누구에게 무엇을 가져다주다'는 뜻이에요." },
  { day: 10, english: "Sure. Here you go.", meaningKo: "그럼. 여기 있어.", literalKo: "물론이지. / 여기 있어.", keyExpressions: "Here you go (여기 있어)", grammarNote: "Here you go는 무언가를 건네줄 때 쓰는 아주 흔한 표현이에요." },

  // Day 11
  { day: 11, english: "You got caught cheating by your teacher.", meaningKo: "너 선생님한테 부정행위하다 걸렸잖아.", literalKo: "너는 걸렸어 / 부정행위하다가 / 선생님에게.", keyExpressions: "get caught -ing (~하다가 걸리다)", grammarNote: "「get caught + -ing」는 '~하다가 걸리다'는 뜻이에요. by 뒤에는 누구에게 걸렸는지가 나와요." },
  { day: 11, english: "I'm so screwed. I can't get away with this this time.", meaningKo: "나 완전히 망했어. 이번엔 그냥 못 넘어갈 것 같아.", literalKo: "나는 완전히 망했어. / 나는 이걸 그냥 넘어갈 수 없어 / 이번에는.", keyExpressions: "be screwed (완전히 망하다), get away with (~을 하고도 처벌을 피하다)", grammarNote: "get away with는 잘못을 하고도 아무 문제 없이 넘어간다는 뜻의 표현이에요." },
  { day: 11, english: "Mom, I got an A+ in math.", meaningKo: "엄마, 나 수학에서 A+ 받았어.", literalKo: "엄마, / 나 A+ 받았어 / 수학에서.", keyExpressions: "get an A+ in ~ (~에서 A+를 받다)", grammarNote: "in 뒤에 과목 이름을 넣으면 '어느 과목에서'라는 뜻이 돼요." },
  { day: 11, english: "Good for you! Let's have a party.", meaningKo: "잘됐다! 우리 파티하자.", literalKo: "잘됐다! / 우리 파티하자.", keyExpressions: "Good for you! (잘됐다, 축하해)", grammarNote: "Good for you!는 상대에게 좋은 일이 생겼을 때 축하해주는 짧은 표현이에요." },

  // Day 12
  { day: 12, english: "Who wants to answer this question?", meaningKo: "이 질문에 누가 대답하고 싶어?", literalKo: "누가 원해? / 이 질문에 대답하기를.", keyExpressions: "Who wants to ~? (누가 ~하고 싶어?)", grammarNote: "Who가 주어로 쓰이면 3인칭 단수 취급해서 wants처럼 -s를 붙여요." },
  { day: 12, english: "I'll go first. It's a breeze.", meaningKo: "내가 먼저 할게. 완전 쉬워.", literalKo: "내가 먼저 할게. / 그건 아주 쉬워.", keyExpressions: "a breeze (아주 쉬운 일)", grammarNote: "breeze는 원래 '산들바람'인데, '식은 죽 먹기'처럼 아주 쉬운 일이라는 비유로도 써요." },
  { day: 12, english: "Could you hurry up, please?", meaningKo: "좀 서둘러 줄 수 있어?", literalKo: "너 좀 서둘러 줄래 / 제발?", keyExpressions: "hurry up (서두르다)", grammarNote: "「Could you + 동사원형?」은 Can you보다 더 공손한 부탁 표현이에요." },
  { day: 12, english: "Don't rush me. I need to take my time.", meaningKo: "나 재촉하지 마. 천천히 하고 싶어.", literalKo: "나를 재촉하지 마. / 나는 천천히 할 필요가 있어.", keyExpressions: "take one's time (천천히 하다, 서두르지 않다)", grammarNote: "take one's time은 '서두르지 않고 자기 속도대로 하다'는 뜻의 표현이에요." },

  // Day 13
  { day: 13, english: "My computer is not working properly.", meaningKo: "내 컴퓨터가 제대로 작동을 안 해.", literalKo: "내 컴퓨터가 / 제대로 작동하지 않아.", keyExpressions: "work properly (제대로 작동하다)", grammarNote: "물건이 주어일 때 work는 '작동하다'는 뜻이에요. not working처럼 진행형 부정으로 자주 써요." },
  { day: 13, english: "That's too bad. Let me see if I can fix it.", meaningKo: "그거 안됐다. 내가 고칠 수 있는지 한번 볼게.", literalKo: "그거 안됐네. / 내가 한번 볼게 / 내가 그걸 고칠 수 있는지.", keyExpressions: "Let me see if ~ (~인지 한번 볼게)", grammarNote: "「Let me + 동사원형」은 '내가 ~해볼게'라는 뜻이에요. if는 여기서 '~인지 아닌지'라는 의미예요." },
  { day: 13, english: "In my opinion, you're a gold digger.", meaningKo: "내 생각엔 너 완전 돈만 보고 만나는 사람이야.", literalKo: "내 생각에는 / 너는 돈만 보는 사람이야.", keyExpressions: "gold digger (돈만 보고 만나는 사람)", grammarNote: "In my opinion은 문장 앞에 붙여서 '내 생각에는'이라고 의견을 말할 때 쓰는 표현이에요." },
  { day: 13, english: "You got me. Money changes everything.", meaningKo: "딱 걸렸네. 돈이 다 바꿔놓지.", literalKo: "너 나를 잡았네(딱 걸렸네). / 돈은 모든 걸 바꿔.", keyExpressions: "You got me (딱 걸렸다, 인정한다)", grammarNote: "You got me는 상대 말이 맞다고 인정할 때 쓰는 표현이에요." },

  // Day 14
  { day: 14, english: "Daddy, today is my birthday.", meaningKo: "아빠, 오늘 내 생일이야.", literalKo: "아빠, / 오늘은 내 생일이야.", keyExpressions: "today is ~ (오늘은 ~이다)", grammarNote: "today가 주어로 쓰이면 be동사는 항상 is를 써요." },
  { day: 14, english: "What do you want? A toy? A doll? You name it.", meaningKo: "뭘 갖고 싶어? 장난감? 인형? 뭐든 말해봐.", literalKo: "뭘 원해? / 장난감? 인형? / 뭐든 말해.", keyExpressions: "You name it (뭐든 말만 해)", grammarNote: "You name it은 원하는 걸 뭐든 말하라고 할 때 쓰는 표현이에요." },
  { day: 14, english: "Look who's here! It's a small world.", meaningKo: "이게 누구야! 세상 참 좁다.", literalKo: "봐, 누가 여기 있는지! / 세상 참 좁다.", keyExpressions: "It's a small world (세상 참 좁다)", grammarNote: "Look who's here!는 뜻밖의 사람을 만났을 때 반갑게 쓰는 표현이에요." },
  { day: 14, english: "Yeah. I haven't seen you in years.", meaningKo: "그러게. 몇 년 만에 보네.", literalKo: "그러게. / 나는 너를 못 봤어 / 몇 년 동안.", keyExpressions: "haven't seen ~ in years (몇 년 동안 못 보다)", grammarNote: "「haven't + 과거분사 + in + 기간」은 '얼마 동안 ~하지 않았다'는 현재완료 표현이에요." },

  // Day 15
  { day: 15, english: "You don't like it? What about this?", meaningKo: "이거 안 좋아해? 그럼 이건 어때?", literalKo: "너 이거 안 좋아해? / 이건 어때?", keyExpressions: "What about ~? (~는 어때?)", grammarNote: "What about + 명사?는 다른 걸 제안할 때 쓰는 간단한 표현이에요." },
  { day: 15, english: "You should wear a dress, if you ask me.", meaningKo: "내 생각엔 원피스 입는 게 좋겠어.", literalKo: "너는 원피스를 입는 게 좋겠어 / 내 생각을 묻는다면.", keyExpressions: "if you ask me (내 생각을 말하자면)", grammarNote: "if you ask me는 문장 뒤에 붙여서 '내 의견을 말하자면'이라는 뜻을 더해줘요." },
  { day: 15, english: "Can you do it by yourself? Need some help?", meaningKo: "그거 혼자 할 수 있어? 도움 필요해?", literalKo: "너 그걸 할 수 있어? / 혼자서? / 도움 좀 필요해?", keyExpressions: "by yourself (혼자서)", grammarNote: "by oneself는 '누구의 도움도 없이 혼자서'라는 뜻이에요." },
  { day: 15, english: "No, I can manage. Thanks.", meaningKo: "아니, 나 혼자 할 수 있어. 고마워.", literalKo: "아니, / 나는 할 수 있어. / 고마워.", keyExpressions: "manage (그럭저럭 해내다)", grammarNote: "manage는 여기서 '어떻게든 해내다'는 뜻으로, 목적어 없이도 자주 쓰여요." },

  // Day 16
  { day: 16, english: "We're out of time. Make it quick.", meaningKo: "시간 다 됐어. 빨리 해.", literalKo: "우리는 시간이 다 됐어. / 빨리 해.", keyExpressions: "be out of time (시간이 다 되다)", grammarNote: "be out of + 명사는 '~이 다 떨어지다, 없다'는 뜻이에요. out of time은 '시간이 없다'는 뜻이 돼요." },
  { day: 16, english: "I know. Don't remind me.", meaningKo: "알아. 나한테 그 얘기 좀 하지 마.", literalKo: "나 알아. / 나에게 상기시키지 마.", keyExpressions: "remind me (나에게 상기시키다)", grammarNote: "remind는 '~에게 상기시키다'는 뜻으로, 「remind + 사람」 형태로 자주 써요." },
  { day: 16, english: "I can't believe she dumped me.", meaningKo: "그녀가 날 찼다는 게 믿기지 않아.", literalKo: "나는 믿을 수 없어 / 그녀가 나를 찼다는 걸.", keyExpressions: "dump (차다, 헤어지자고 하다)", grammarNote: "dump는 연인 관계에서 '일방적으로 차다'는 뜻으로 자주 쓰이는 구어 표현이에요." },
  { day: 16, english: "Let's face it. There are a lot of fish in the sea.", meaningKo: "현실을 받아들이자. 세상에 사람 많아.", literalKo: "현실을 받아들이자. / 많은 물고기가 있어(다른 사람도 많아) / 바다에는.", keyExpressions: "Let's face it (현실을 받아들이자), plenty of fish in the sea (세상에 사람 많다)", grammarNote: "There are a lot of fish in the sea는 '다른 좋은 사람도 많다'는 위로할 때 쓰는 관용 표현이에요." },

  // Day 17
  { day: 17, english: "He's gonna know you're behind this.", meaningKo: "네가 이 일 뒤에 있다는 걸 걔가 알게 될 거야.", literalKo: "그는 알게 될 거야 / 네가 이 일의 배후라는 걸.", keyExpressions: "be behind this (이 일의 배후이다), gonna (going to의 줄임말)", grammarNote: "gonna는 going to를 편하게 줄인 구어체 발음 표기예요." },
  { day: 17, english: "That'll be the day. Just act normal.", meaningKo: "그럴 일은 절대 없을걸. 그냥 평소처럼 행동해.", literalKo: "그럴 일은 없을 거야. / 그냥 평소처럼 행동해.", keyExpressions: "That'll be the day (그럴 리 없다), act normal (평소처럼 행동하다)", grammarNote: "That'll be the day는 그런 일은 절대 일어나지 않을 거라고 비꼬듯 말하는 표현이에요." },
  { day: 17, english: "I'm bored to death. Care to dance?", meaningKo: "너무 지루해 죽겠어. 춤출래?", literalKo: "나는 지루해 죽겠어. / 춤출래?", keyExpressions: "bored to death (지루해 죽겠는), Care to ~? (~할래?)", grammarNote: "「형용사 + to death」는 '~해서 죽겠다'는 정도로 강조하는 표현이에요." },
  { day: 17, english: "No, thanks. I'm not good at dancing.", meaningKo: "아니, 괜찮아. 나 춤 잘 못 춰.", literalKo: "아니, 고마워. / 나는 잘하지 못해 / 춤추는 걸.", keyExpressions: "be good at ~ (~을 잘하다)", grammarNote: "「be good at + 명사/동명사」는 '~을 잘하다'는 뜻으로, at 뒤에는 동사를 쓸 때 -ing 형태로 써요." },

  // Day 18
  { day: 18, english: "I called you twice. Are you avoiding me?", meaningKo: "너한테 두 번이나 전화했어. 나 피하는 거야?", literalKo: "나는 너에게 전화했어 / 두 번. / 너 나를 피하고 있어?", keyExpressions: "avoid (피하다)", grammarNote: "avoid는 뒤에 동명사(-ing)를 목적어로 쓰는 동사예요. 여기선 me가 목적어로 왔어요." },
  { day: 18, english: "Don't be silly. Why would I do that?", meaningKo: "바보 같은 소리 하지 마. 내가 왜 그러겠어?", literalKo: "바보 같은 소리 하지 마. / 왜 내가 그러겠어?", keyExpressions: "Don't be silly (바보 같은 소리 하지 마)", grammarNote: "Why would I ~?는 '내가 왜 그러겠어?'라는 뜻으로, 그럴 리 없다고 반문할 때 써요." },
  { day: 18, english: "It's dark in here. Watch your step.", meaningKo: "여기 어둡네. 발밑 조심해.", literalKo: "어두워 / 여기 안이. / 네 발밑을 조심해.", keyExpressions: "Watch your step (발밑 조심해)", grammarNote: "「Watch your + 명사」는 '~을 조심해'라는 뜻으로 안전을 당부할 때 자주 써요." },
  { day: 18, english: "Thanks for the heads-up.", meaningKo: "미리 알려줘서 고마워.", literalKo: "고마워 / 미리 알려줘서.", keyExpressions: "heads-up (미리 알려주는 정보, 귀띔)", grammarNote: "「Thanks for + 명사」는 '~해줘서 고마워'라는 뜻이에요. heads-up은 미리 주는 알림이나 귀띔을 뜻해요." },

  // Day 19
  { day: 19, english: "Who are you gonna vote for?", meaningKo: "너 누구한테 투표할 거야?", literalKo: "누구에게 / 너는 투표할 거야?", keyExpressions: "vote for ~ (~에게 투표하다)", grammarNote: "vote for 뒤에 투표 대상이 와요. 의문사 Who가 for의 목적어라서 문장 맨 앞으로 나왔어요." },
  { day: 19, english: "I'm not sure. What's the point?", meaningKo: "잘 모르겠어. 그게 무슨 의미가 있어?", literalKo: "나는 확실하지 않아. / 그게 무슨 소용이야?", keyExpressions: "What's the point? (그게 무슨 소용이야?)", grammarNote: "What's the point?는 어떤 행동이 의미가 없다고 느낄 때 쓰는 표현이에요." },
  { day: 19, english: "I heard you dated her. How did it go?", meaningKo: "너 그녀랑 데이트했다며. 어떻게 됐어?", literalKo: "나는 들었어 / 네가 그녀와 데이트했다고. / 어떻게 됐어?", keyExpressions: "How did it go? (어떻게 됐어?)", grammarNote: "How did it go?는 지나간 일의 결과를 물을 때 아주 자주 쓰는 표현이에요." },
  { day: 19, english: "It was terrific. I want to meet her again.", meaningKo: "정말 좋았어. 또 만나고 싶어.", literalKo: "그건 정말 좋았어. / 나는 그녀를 만나고 싶어 / 다시.", keyExpressions: "terrific (정말 좋은, 멋진)", grammarNote: "terrific은 very good보다 더 강한 느낌의 감탄 형용사예요." },

  // Day 20
  { day: 20, english: "You don't know how to cook?", meaningKo: "너 요리할 줄 몰라?", literalKo: "너 몰라? / 요리하는 방법을?", keyExpressions: "know how to ~ (~하는 법을 알다)", grammarNote: "「how to + 동사원형」은 '~하는 방법'이라는 뜻으로 know 뒤에 자주 붙어요." },
  { day: 20, english: "I'm sorry, but I always mess up when I try. I can't help it.", meaningKo: "미안한데, 나는 해보면 항상 망쳐. 나도 어쩔 수가 없어.", literalKo: "나는 미안해. / 하지만 나는 항상 망쳐 / 내가 해볼 때. / 나도 어쩔 수 없어.", keyExpressions: "mess up (망치다), can't help it (어쩔 수 없다)", grammarNote: "can't help it은 '나도 어쩔 수 없다'는 뜻으로, 자기 행동을 통제하기 힘들 때 써요." },
  { day: 20, english: "Thank you for the present. I love it.", meaningKo: "선물 고마워. 완전 마음에 들어.", literalKo: "고마워 / 선물에 대해. / 나 이거 정말 좋아해.", keyExpressions: "Thank you for ~ (~에 대해 고마워)", grammarNote: "「Thank you for + 명사」는 구체적으로 무엇에 대해 고마운지 말할 때 쓰는 기본 패턴이에요." },
  { day: 20, english: "I knew it. Glad you like it.", meaningKo: "그럴 줄 알았어. 마음에 든다니 기뻐.", literalKo: "나는 알고 있었어. / 기뻐 / 네가 그걸 좋아해서.", keyExpressions: "I knew it (그럴 줄 알았어)", grammarNote: "Glad 뒤에는 (that) 주어+동사가 이어지며, 기쁜 이유를 설명해요." },

  // Day 21
  { day: 21, english: "You're such a good cook. You're a natural.", meaningKo: "너 요리 진짜 잘한다. 타고났나 봐.", literalKo: "너는 정말 좋은 요리사야. / 너는 타고났어.", keyExpressions: "a natural (타고난 사람)", grammarNote: "such a + 형용사 + 명사는 '정말 ~한 …'이라고 강조하는 표현이에요." },
  { day: 21, english: "Thanks, but I'm not cut out for it.", meaningKo: "고마워. 근데 나는 그런 거에 안 맞는 것 같아.", literalKo: "고마워. / 하지만 나는 적합하지 않아 / 그 일에.", keyExpressions: "be cut out for ~ (~에 적합하다, 타고나다)", grammarNote: "be cut out for는 원래 '~을 위해 마름질되다'는 뜻에서 나온 '~에 적합하다'는 관용 표현이에요." },
  { day: 21, english: "Thanks for seeing me off. You're very sweet.", meaningKo: "배웅해줘서 고마워. 너 진짜 다정하다.", literalKo: "고마워 / 나를 배웅해줘서. / 너 정말 다정해.", keyExpressions: "see someone off (배웅하다)", grammarNote: "see off는 '배웅하다'는 뜻의 구동사로, 사람을 가운데 넣어 see me off처럼 써요." },
  { day: 21, english: "That's okay. Don't mention it.", meaningKo: "괜찮아. 별말을 다 하네.", literalKo: "괜찮아. / 그걸 말하지 마(별말을).", keyExpressions: "Don't mention it (별말씀을요)", grammarNote: "Don't mention it은 고맙다는 말에 겸손하게 답할 때 쓰는 표현이에요." },

  // Day 22
  { day: 22, english: "Should I wear a safety belt?", meaningKo: "나 안전벨트 매야 돼?", literalKo: "내가 매야 할까? / 안전벨트를?", keyExpressions: "wear a safety belt (안전벨트를 매다)", grammarNote: "Should I ~?는 '내가 ~해야 할까?'라고 조언을 구할 때 쓰는 의문문이에요." },
  { day: 22, english: "Of course. Please put it on.", meaningKo: "당연하지. 그거 매.", literalKo: "물론이지. / 제발 그걸 매.", keyExpressions: "put on (착용하다, 매다)", grammarNote: "put on은 '입다, 매다, 쓰다'처럼 몸에 뭔가를 걸치는 동작에 두루 쓰는 구동사예요." },
  { day: 22, english: "I'm sorry I'm late. The traffic was heavy.", meaningKo: "늦어서 미안해. 차가 많이 막혔어.", literalKo: "나는 미안해 / 내가 늦어서. / 교통이 많이 막혔어.", keyExpressions: "heavy traffic (교통 체증)", grammarNote: "traffic 앞에 heavy를 쓰면 '차가 많이 막힌다'는 뜻이 돼요." },
  { day: 22, english: "That's OK. You should leave a little earlier next time.", meaningKo: "괜찮아. 다음엔 좀 더 일찍 출발하는 게 좋겠다.", literalKo: "괜찮아. / 너는 출발하는 게 좋겠어 / 조금 더 일찍 / 다음에는.", keyExpressions: "a little earlier (조금 더 일찍)", grammarNote: "「You should + 동사원형」은 '~하는 게 좋겠다'는 부드러운 조언 표현이에요." },

  // Day 23
  { day: 23, english: "I'm so beat. How much farther should we go?", meaningKo: "나 완전 지쳤어. 얼마나 더 가야 해?", literalKo: "나는 너무 지쳤어. / 얼마나 더 멀리 / 우리는 가야 해?", keyExpressions: "be beat (완전히 지치다)", grammarNote: "beat는 여기서 형용사처럼 쓰여 '녹초가 된'이라는 뜻이에요. tired보다 구어적인 표현이에요." },
  { day: 23, english: "We're almost there. Just hang in there.", meaningKo: "거의 다 왔어. 조금만 버텨.", literalKo: "우리는 거의 다 왔어. / 그냥 조금만 버텨.", keyExpressions: "hang in there (조금만 버텨, 힘내)", grammarNote: "hang in there는 힘든 상황에서 조금만 더 견디라고 응원할 때 쓰는 표현이에요." },
  { day: 23, english: "I'm so sorry. I dropped your cell phone.", meaningKo: "정말 미안해. 네 휴대폰을 떨어뜨렸어.", literalKo: "나는 정말 미안해. / 내가 네 휴대폰을 떨어뜨렸어.", keyExpressions: "drop (떨어뜨리다)", grammarNote: "drop은 실수로 물건을 떨어뜨렸을 때 쓰는 동사로, 과거형 dropped로 자주 등장해요." },
  { day: 23, english: "No problem. These things happen.", meaningKo: "괜찮아. 그럴 수도 있지.", literalKo: "문제없어. / 이런 일들은 생겨.", keyExpressions: "These things happen (그럴 수도 있지, 흔한 일이야)", grammarNote: "These things happen은 실수를 대수롭지 않게 넘길 때 쓰는 위로 표현이에요." },

  // Day 24
  { day: 24, english: "I'm so distracted by your toys. Put these away.", meaningKo: "네 장난감 때문에 정신이 하나도 없어. 이거 좀 치워.", literalKo: "나는 너무 정신이 산만해 / 네 장난감 때문에. / 이것들을 치워.", keyExpressions: "be distracted by ~ (~때문에 정신이 산만하다), put away (치우다)", grammarNote: "「put + 물건 + away」 순서로도 쓸 수 있어요: put these away, put away these." },
  { day: 24, english: "OK, I'm coming. I'll clean up my room.", meaningKo: "알았어, 갈게. 내 방 치울게.", literalKo: "알았어, 나 가고 있어. / 내가 내 방을 치울게.", keyExpressions: "clean up (치우다, 청소하다)", grammarNote: "I'm coming은 상대에게 가고 있다고 대답할 때 쓰는 표현이에요. go가 아니라 come을 쓰는 점에 주의하세요." },
  { day: 24, english: "I made out with her last night.", meaningKo: "나 어젯밤에 걔랑 진하게 키스했어.", literalKo: "나는 그녀와 진하게 키스했어 / 어젯밤에.", keyExpressions: "make out with ~ (~와 진하게 애정표현을 하다)", grammarNote: "make out with는 연인 사이의 진한 스킨십을 뜻하는 구어 표현이에요." },
  { day: 24, english: "You move fast. Are you two going out?", meaningKo: "너 진도 빠르다. 너희 둘 사귀는 거야?", literalKo: "너는 진도가 빠르네. / 너희 둘 사귀고 있어?", keyExpressions: "go out (사귀다)", grammarNote: "go out은 '사귀다'는 뜻으로도 자주 쓰여요. 여기선 진행형으로 지금 사귀고 있는지 묻고 있어요." },

  // Day 25
  { day: 25, english: "If you don't listen to me, you'll be sorry.", meaningKo: "내 말 안 들으면 후회할 거야.", literalKo: "만약 네가 내 말을 듣지 않으면 / 너는 후회할 거야.", keyExpressions: "be sorry (후회하다)", grammarNote: "If절(조건)에서는 현재시제를 쓰고, 결과절에는 will을 쓰는 것이 기본 규칙이에요." },
  { day: 25, english: "Who are you to lecture me?", meaningKo: "네가 뭔데 나를 훈계해?", literalKo: "너는 누구야 / 나를 훈계할?", keyExpressions: "Who are you to ~? (네가 뭔데 ~해?), lecture (훈계하다)", grammarNote: "「Who are you to + 동사원형?」은 상대의 자격을 따지며 반박할 때 쓰는 표현이에요." },
  { day: 25, english: "I got you something from Jeju Island.", meaningKo: "제주도에서 너 줄 거 하나 샀어.", literalKo: "나는 너에게 줄 무언가를 샀어 / 제주도에서.", keyExpressions: "get someone something (누구에게 무엇을 사주다)", grammarNote: "「get + 사람 + 사물」은 buy처럼 '~에게 …을 사주다'는 뜻으로 쓸 수 있어요." },
  { day: 25, english: "You bought me a gift? You shouldn't have.", meaningKo: "선물을 샀다고? 안 그래도 되는데.", literalKo: "네가 나에게 선물을 샀어? / 그러지 않아도 됐는데.", keyExpressions: "You shouldn't have (안 그래도 됐는데)", grammarNote: "You shouldn't have는 뜻밖의 선물이나 호의에 고마움과 미안함을 함께 표현하는 인사예요." },

  // Day 26
  { day: 26, english: "It's an emergency. Call the police.", meaningKo: "비상 상황이야. 경찰에 전화해.", literalKo: "그건 비상 상황이야. / 경찰에 전화해.", keyExpressions: "an emergency (비상 상황)", grammarNote: "Call + 목적어는 '~에게 전화하다'는 뜻으로, to 없이 바로 목적어를 써요." },
  { day: 26, english: "Relax. What's going on?", meaningKo: "진정해. 무슨 일이야?", literalKo: "진정해. / 무슨 일이 일어나고 있어?", keyExpressions: "What's going on? (무슨 일이야?)", grammarNote: "What's going on?은 지금 벌어지고 있는 상황을 물을 때 쓰는 아주 흔한 표현이에요." },
  { day: 26, english: "Are you finished with the report?", meaningKo: "보고서 다 끝냈어?", literalKo: "너 끝냈어? / 보고서를?", keyExpressions: "be finished with ~ (~을 끝내다)", grammarNote: "be finished with는 '~을 끝마친 상태이다'는 뜻으로, finish보다 완료된 상태를 강조해요." },
  { day: 26, english: "Not yet. I can get it done by tomorrow.", meaningKo: "아직. 내일까지는 끝낼 수 있어.", literalKo: "아직 아니야. / 나는 그걸 끝낼 수 있어 / 내일까지.", keyExpressions: "get it done (끝내다, 완료하다)", grammarNote: "「get + 목적어 + 과거분사」는 '~가 …되게 하다'는 뜻으로, get it done은 '그것을 끝내다'는 의미예요." },

  // Day 27
  { day: 27, english: "Check, please! How much is it?", meaningKo: "계산서 주세요! 얼마예요?", literalKo: "계산서 주세요! / 그거 얼마예요?", keyExpressions: "Check, please! (계산서 주세요)", grammarNote: "Check, please!는 식당에서 계산서를 요청할 때 쓰는 짧은 표현이에요." },
  { day: 27, english: "Hold on a sec. This one is on me.", meaningKo: "잠깐만. 이건 내가 살게.", literalKo: "잠깐만. / 이건 내가 낼게.", keyExpressions: "on me (내가 낼게, 내가 살게)", grammarNote: "This is on me는 '이건 내가 계산할게'라는 뜻으로, 식사비를 낼 때 자주 쓰는 표현이에요." },
  { day: 27, english: "I'm exhausted. Let's take a break.", meaningKo: "완전 지쳤어. 우리 좀 쉬자.", literalKo: "나는 완전히 지쳤어. / 우리 좀 쉬자.", keyExpressions: "take a break (잠깐 쉬다)", grammarNote: "exhausted는 tired보다 훨씬 강한 '완전히 지친'이라는 뜻의 형용사예요." },
  { day: 27, english: "Come on! The peak is just right there.", meaningKo: "힘내! 정상 바로 저기야.", literalKo: "힘내! / 정상은 바로 저기 있어.", keyExpressions: "right there (바로 저기)", grammarNote: "Come on!은 상황에 따라 '힘내', '빨리', '에이 왜 이래' 등 다양한 뜻으로 쓰이는 만능 표현이에요." },

  // Day 28
  { day: 28, english: "What brings you here? Do you live around here?", meaningKo: "여긴 웬일이야? 이 근처에 살아?", literalKo: "무엇이 너를 여기로 데려왔어?(여긴 웬일이야?) / 너 이 근처에 살아?", keyExpressions: "What brings you here? (여긴 웬일이야?)", grammarNote: "What brings you here?는 '무엇이 너를 여기로 데려왔니'라는 직역에서 나온, 이유를 묻는 자연스러운 인사 표현이에요." },
  { day: 28, english: "I was in the neighborhood and dropped by.", meaningKo: "근처에 있었어서 그냥 들렀어.", literalKo: "나는 근처에 있었어 / 그래서 들렀어.", keyExpressions: "drop by (잠깐 들르다)", grammarNote: "drop by는 예고 없이 잠깐 들를 때 쓰는 표현이에요." },
  { day: 28, english: "This is my idea. What do you think?", meaningKo: "이게 내 아이디어야. 어떻게 생각해?", literalKo: "이게 내 아이디어야. / 너는 어떻게 생각해?", keyExpressions: "What do you think? (어떻게 생각해?)", grammarNote: "What do you think?는 상대의 의견을 물을 때 쓰는 가장 기본적인 표현이에요." },
  { day: 28, english: "Sounds good to me. You're a genius.", meaningKo: "나는 좋은 것 같아. 너 천재다.", literalKo: "좋게 들려 / 나에게는. / 너는 천재야.", keyExpressions: "Sounds good to me (내 생각엔 좋아)", grammarNote: "「Sound + 형용사」는 '~하게 들리다'는 뜻으로, 듣고 난 느낌을 말할 때 써요." },

  // Day 29
  { day: 29, english: "I think he is a reliable person.", meaningKo: "내 생각에 그는 믿을 만한 사람이야.", literalKo: "나는 생각해 / 그가 믿을 만한 사람이라고.", keyExpressions: "reliable (믿을 만한)", grammarNote: "reliable은 rely(의지하다)에서 나온 형용사로, '의지할 수 있는, 믿을 만한'이라는 뜻이에요." },
  { day: 29, english: "I don't think so. He's two-faced.", meaningKo: "난 그렇게 생각 안 해. 걔 앞뒤가 달라.", literalKo: "나는 그렇게 생각하지 않아. / 그는 앞뒤가 달라.", keyExpressions: "two-faced (앞뒤가 다른, 이중적인)", grammarNote: "two-faced는 '얼굴이 두 개'라는 직역에서 나온 '겉과 속이 다른'이라는 뜻의 형용사예요." },
  { day: 29, english: "I hear your wife went into labor.", meaningKo: "아내분 진통 시작하셨다면서요.", literalKo: "나는 들었어 / 네 아내가 진통을 시작했다고.", keyExpressions: "go into labor (진통이 시작되다, 분만에 들어가다)", grammarNote: "I hear (that) ~는 '~라고 들었어'라는 뜻으로 소문이나 들은 소식을 전할 때 써요." },
  { day: 29, english: "OK. I'll go get the car.", meaningKo: "알았어. 내가 가서 차 가져올게.", literalKo: "알았어. / 내가 가서 차를 가져올게.", keyExpressions: "go get ~ (가서 ~을 가져오다)", grammarNote: "구어체에서는 go and get을 and 없이 go get처럼 붙여 쓰는 경우가 많아요." },

  // Day 30
  { day: 30, english: "Are you saying that I'm fat?", meaningKo: "지금 내가 뚱뚱하다는 거야?", literalKo: "너 말하는 거야? / 내가 뚱뚱하다고?", keyExpressions: "Are you saying ~? (~라는 거야?)", grammarNote: "「Are you saying (that) + 절?」은 상대가 한 말의 의미를 확인하며 되물을 때 써요." },
  { day: 30, english: "Don't get me wrong. I didn't mean it like that.", meaningKo: "오해하지 마. 그런 뜻으로 말한 거 아니야.", literalKo: "오해하지 마 / 나를. / 나는 그걸 뜻하지 않았어 / 그런 식으로.", keyExpressions: "Don't get me wrong (오해하지 마)", grammarNote: "Don't get me wrong은 오해를 미리 막고 싶을 때 문장 앞에 붙이는 표현이에요." },
  { day: 30, english: "Why didn't you answer your phone?", meaningKo: "왜 전화 안 받았어?", literalKo: "왜 너는 받지 않았어 / 네 전화를?", keyExpressions: "answer the phone (전화를 받다)", grammarNote: "answer는 '대답하다'뿐 아니라 '전화를 받다'는 뜻으로도 자주 쓰여요." },
  { day: 30, english: "I turned it off. My battery was really low.", meaningKo: "꺼놨었어. 배터리가 거의 없었거든.", literalKo: "나는 그걸 껐어. / 내 배터리가 정말 얼마 안 남았어.", keyExpressions: "turn off (끄다), battery is low (배터리가 부족하다)", grammarNote: "「turn + 목적어 + off」처럼 목적어가 대명사(it)일 땐 turn off it이 아니라 turn it off로 써요." },

  // Day 31
  { day: 31, english: "Why are you up at this hour?", meaningKo: "이 시간에 왜 안 자고 있어?", literalKo: "왜 너는 깨어 있어 / 이 시간에?", keyExpressions: "be up (깨어 있다), at this hour (이 시간에)", grammarNote: "be up은 잠자리에 들지 않고 '깨어 있다'는 뜻으로 쓰이는 표현이에요." },
  { day: 31, english: "I'm working on my paper. It's due tomorrow.", meaningKo: "과제 하고 있어. 내일까지야.", literalKo: "나는 작업하고 있어 / 내 과제를. / 그건 내일까지야.", keyExpressions: "work on ~ (~을 작업하다), be due (마감이다)", grammarNote: "be due는 '~가 마감이다, ~할 예정이다'는 뜻으로 기한을 말할 때 자주 써요." },
  { day: 31, english: "You can't quit. You're fired!", meaningKo: "그만두긴 뭘 그만둬. 너 해고야!", literalKo: "너는 그만둘 수 없어. / 너는 해고야!", keyExpressions: "quit (그만두다), be fired (해고당하다)", grammarNote: "fire는 '해고하다'는 뜻의 동사라서, '해고당하다'라고 할 땐 수동태 be fired로 써요." },
  { day: 31, english: "I beg your pardon? I can't catch you.", meaningKo: "뭐라고 하셨죠? 잘 못 알아들었어요.", literalKo: "뭐라고요? / 나는 당신 말을 알아들을 수 없어요.", keyExpressions: "I beg your pardon? (다시 말씀해주시겠어요?), catch (알아듣다)", grammarNote: "여기서 catch는 '잡다'가 아니라 '(말을) 알아듣다'는 뜻으로 쓰였어요." },

  // Day 32
  { day: 32, english: "The screen is frozen. Is she still online?", meaningKo: "화면이 멈췄어. 걔 아직 접속해 있어?", literalKo: "화면이 멈췄어. / 그녀는 아직 접속 중이야?", keyExpressions: "be frozen (멈추다, 얼다), online (접속 중인)", grammarNote: "컴퓨터 화면이 멈췄을 때도 freeze(얼다)를 써서 be frozen이라고 표현해요." },
  { day: 32, english: "I'm not sure. Use your smartphone to check it.", meaningKo: "잘 모르겠어. 스마트폰으로 확인해봐.", literalKo: "나는 확실하지 않아. / 네 스마트폰을 사용해 / 그걸 확인하려고.", keyExpressions: "to check it (그걸 확인하려고)", grammarNote: "여기서 to check it은 '목적'을 나타내는 to부정사로, '~하기 위해서'라는 뜻이에요." },
  { day: 32, english: "Why are you taking it out on him?", meaningKo: "왜 걔한테 화풀이하는 거야?", literalKo: "왜 너는 화풀이하고 있어 / 그에게?", keyExpressions: "take it out on someone (~에게 화풀이하다)", grammarNote: "take it out on은 자기 화를 엉뚱한 사람에게 푼다는 뜻의 구동사 표현이에요." },
  { day: 32, english: "It pisses me off when he talks back to me.", meaningKo: "걔가 나한테 말대꾸하면 진짜 짜증나.", literalKo: "그건 나를 화나게 해 / 그가 나에게 말대꾸할 때.", keyExpressions: "piss someone off (화나게 하다), talk back (말대꾸하다)", grammarNote: "piss off는 매우 구어적인 '화나게 하다'는 표현이에요. talk back은 '말대꾸하다'는 뜻이에요." },

  // Day 33
  { day: 33, english: "We're having a year-end party. Want to come?", meaningKo: "우리 송년회 할 건데. 올래?", literalKo: "우리는 송년회를 할 거야. / 오고 싶어?", keyExpressions: "year-end party (송년회)", grammarNote: "「be having + 명사」는 가까운 미래에 열릴 행사를 말할 때 자주 쓰는 진행형 표현이에요." },
  { day: 33, english: "I think I'll pass. I have too much work to do.", meaningKo: "난 안 갈 것 같아. 할 일이 너무 많아.", literalKo: "나는 생각해 / 나는 안 갈 거야. / 나는 너무 많은 일이 있어 / 해야 할.", keyExpressions: "pass (사양하다, 패스하다)", grammarNote: "pass는 게임에서 '차례를 넘기다'는 뜻에서, 제안을 정중히 거절할 때도 쓰여요." },
  { day: 33, english: "She's in a bad mood for some reason.", meaningKo: "걔 무슨 이유에서인지 기분이 안 좋아.", literalKo: "그녀는 기분이 안 좋아 / 어떤 이유로.", keyExpressions: "be in a bad mood (기분이 안 좋다)", grammarNote: "「be in a ~ mood」는 '~한 기분 상태이다'는 뜻으로, bad/good 등을 넣어 다양하게 써요." },
  { day: 33, english: "I got a bunch of flowers. I hope this works.", meaningKo: "꽃다발 준비했어. 이게 효과가 있으면 좋겠다.", literalKo: "나는 꽃다발을 준비했어. / 나는 바라 / 이게 효과가 있기를.", keyExpressions: "a bunch of ~ (한 다발의 ~), work (효과가 있다)", grammarNote: "여기서 work는 '일하다'가 아니라 '효과가 있다, 통하다'는 뜻으로 쓰였어요." },

  // Day 34
  { day: 34, english: "Let me pay for this. What's the total?", meaningKo: "이건 내가 낼게. 총 얼마야?", literalKo: "내가 내게 해줘 / 이것을. / 총 얼마야?", keyExpressions: "pay for ~ (~에 대해 지불하다)", grammarNote: "pay는 뒤에 for를 붙여야 구체적인 대상(이것, 저것)을 말할 수 있어요." },
  { day: 34, english: "Thanks. I owe you a beer.", meaningKo: "고마워. 내가 맥주 한잔 살게(빚졌어).", literalKo: "고마워. / 나는 너에게 맥주 한잔 빚졌어.", keyExpressions: "owe someone something (~에게 …을 빚지다)", grammarNote: "「owe + 사람 + 사물」은 신세를 졌다는 걸 가볍게 표현할 때도 자주 써요." },
  { day: 34, english: "He is coming around quite well.", meaningKo: "그 사람 꽤 잘 회복하고 있어.", literalKo: "그는 회복하고 있어 / 꽤 잘.", keyExpressions: "come around (회복하다, 의식을 되찾다)", grammarNote: "come around는 아프거나 안 좋았던 상태에서 '나아지다, 회복하다'는 뜻이에요." },
  { day: 34, english: "That's good to hear. Is it OK to visit him?", meaningKo: "그거 다행이다. 문병 가도 괜찮아?", literalKo: "그거 들으니 좋네. / 괜찮아? / 그를 방문해도?", keyExpressions: "That's good to hear (그거 다행이다)", grammarNote: "「It's OK to + 동사원형?」은 '~해도 괜찮아?'라고 허락을 구하는 표현이에요." },

  // Day 35
  { day: 35, english: "He's the total package. Handsome and intelligent.", meaningKo: "그 사람 완전 다 갖췄어. 잘생기고 똑똑해.", literalKo: "그는 모든 걸 갖췄어. / 잘생기고 똑똑해.", keyExpressions: "the total package (모든 걸 갖춘 사람)", grammarNote: "the total package는 외모, 능력 등 여러 장점을 다 갖춘 사람을 가리키는 표현이에요." },
  { day: 35, english: "Don't fall for it. He could be a playboy.", meaningKo: "거기에 넘어가지 마. 걔 바람둥이일 수도 있어.", literalKo: "그것에 넘어가지 마. / 그는 바람둥이일 수도 있어.", keyExpressions: "fall for it (속아 넘어가다), playboy (바람둥이)", grammarNote: "fall for는 '~에게 반하다' 또는 '~에 속아 넘어가다'라는 두 가지 뜻으로 다 쓰여요." },
  { day: 35, english: "How was your blind date last week?", meaningKo: "지난주 소개팅 어땠어?", literalKo: "어땠어? / 네 소개팅 / 지난주에?", keyExpressions: "blind date (소개팅)", grammarNote: "「How was + 명사?」는 지난 일이 어땠는지 물을 때 쓰는 기본 패턴이에요." },
  { day: 35, english: "It didn't work out. He's not my type.", meaningKo: "잘 안 됐어. 내 스타일 아니야.", literalKo: "그건 잘되지 않았어. / 그는 내 스타일이 아니야.", keyExpressions: "work out (잘 되다, 성사되다)", grammarNote: "work out은 '운동하다'뿐 아니라 '일이 잘 풀리다'는 뜻으로도 자주 쓰여요." },

  // Day 36
  { day: 36, english: "You are too much. How could you dump her?", meaningKo: "너 너무한다. 어떻게 걔를 찰 수가 있어?", literalKo: "너 너무한다. / 어떻게 네가 그녀를 찰 수 있어?", keyExpressions: "You are too much (너 너무한다)", grammarNote: "You are too much는 상대의 행동이 지나치다고 나무랄 때 쓰는 표현이에요." },
  { day: 36, english: "Just hear me out. She turned me down.", meaningKo: "일단 내 말 좀 끝까지 들어봐. 걔가 날 찼어.", literalKo: "그냥 내 말을 끝까지 들어봐. / 그녀가 나를 거절했어.", keyExpressions: "hear someone out (~의 말을 끝까지 듣다), turn down (거절하다)", grammarNote: "hear out은 중간에 끊지 않고 끝까지 들어달라고 할 때 쓰는 구동사예요." },
  { day: 36, english: "Don't be upset by what I said.", meaningKo: "내가 한 말 때문에 속상해하지 마.", literalKo: "속상해하지 마 / 내가 말한 것 때문에.", keyExpressions: "be upset by ~ (~때문에 속상하다)", grammarNote: "「be upset by + 명사」는 '~때문에 속상하다'는 뜻으로, by 뒤에 원인이 와요." },
  { day: 36, english: "Do you mind? I feel really awful.", meaningKo: "그만 좀 할래? 나 진짜 기분 별로야.", literalKo: "그만 좀 할래? / 나는 정말 기분이 안 좋아.", keyExpressions: "Do you mind? (그만 좀 해줄래?), feel awful (기분이 정말 안 좋다)", grammarNote: "Do you mind?는 상황에 따라 정중한 부탁이 되기도, 짜증 섞인 항의가 되기도 해요." },

  // Day 37
  { day: 37, english: "I can't take the smoke over there.", meaningKo: "저쪽 담배 연기 진짜 못 참겠어.", literalKo: "나는 못 참겠어 / 그 담배 연기를 / 저쪽에 있는.", keyExpressions: "can't take ~ (~을 못 참다)", grammarNote: "take는 여기서 '참다, 견디다'는 뜻으로 쓰였어요. can't stand와 비슷한 뜻이에요." },
  { day: 37, english: "Exactly. It's driving me crazy.", meaningKo: "맞아. 그것 때문에 진짜 미치겠어.", literalKo: "맞아. / 그게 나를 미치게 해.", keyExpressions: "drive someone crazy (~를 미치게 하다)", grammarNote: "「drive + 사람 + 형용사」는 '누구를 ~한 상태로 몰아가다'는 뜻이에요." },
  { day: 37, english: "Long time no see. How are you doing?", meaningKo: "오랜만이야. 어떻게 지내?", literalKo: "오랜만이야. / 너 어떻게 지내고 있어?", keyExpressions: "Long time no see (오랜만이야)", grammarNote: "Long time no see는 문법을 따지지 않고 굳어진 인사 표현으로, 그대로 외워두면 돼요." },
  { day: 37, english: "I'm doing great. Time sure flies.", meaningKo: "완전 잘 지내지. 시간 진짜 빠르다.", literalKo: "나는 아주 잘 지내고 있어. / 시간은 정말 빨리 간다.", keyExpressions: "Time flies (시간이 빨리 간다)", grammarNote: "Time flies는 '시간이 쏜살같이 흐른다'는 뜻의 굳어진 표현이에요." }
];

// 데모 데이터 -> 실제 학습 데이터로 한 번만 교체 (버전 플래그로 재적용 방지)
function applyRealSentencesIfNeeded() {
  const CONTENT_VERSION = 2;
  const currentVersion = Storage.get("contentVersion", 1);
  if (currentVersion >= CONTENT_VERSION) return;

  Storage.set("sentences", []);
  REAL_SENTENCES.forEach((s) => SentenceStore.add(s));

  // 새 문장으로 교체됐으니 진행 상태도 처음부터 다시 시작
  Storage.set("todayProgress", { viewDay: 1, completedDays: [] });

  Storage.set("contentVersion", CONTENT_VERSION);
}
