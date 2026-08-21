/*
 * 데이터 저장 담당.
 * 지금은 브라우저의 localStorage(내 컴퓨터 안에만 저장, 외부 전송 없음)를 사용한다.
 * 나중에 저장 방식을 바꾸더라도(예: IndexedDB로 오디오 저장 추가 등)
 * 이 파일의 get/set/remove 사용법만 지키면 다른 코드는 건드릴 필요가 없도록
 * 저장 방식을 이 파일 안에 숨겨둔다.
 */

const Storage = (() => {
  const PREFIX = "opicCoach_";

  function get(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      console.error("[Storage] 읽기 실패:", key, err);
      return fallback;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (err) {
      console.error("[Storage] 저장 실패:", key, err);
    }
  }

  function remove(key) {
    localStorage.removeItem(PREFIX + key);
  }

  return { get, set, remove };
})();
