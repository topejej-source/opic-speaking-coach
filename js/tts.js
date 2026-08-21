/*
 * 문장 듣기 기능.
 * 외부 서비스나 API를 쓰지 않고, 브라우저에 내장된 음성 합성 기능(Web Speech API)만 사용한다.
 * -> 별도 설치나 요금, 개인정보 전송이 전혀 없음.
 */

const TTS = (() => {
  function speak(text) {
    if (!("speechSynthesis" in window)) {
      alert("이 브라우저는 음성 듣기 기능을 지원하지 않아요. 최신 크롬/엣지 브라우저를 사용해보세요.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  }

  return { speak };
})();
