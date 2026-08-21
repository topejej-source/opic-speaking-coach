/*
 * 마이크로 내 목소리를 녹음하는 기능.
 * 브라우저 내장 기능(MediaRecorder)만 사용하며, 녹음된 소리는 AudioDB(이 컴퓨터 안)에만 저장된다.
 * 외부 서버로 전송하거나, 자동으로 발음을 채점하는 기능은 없다 (직접 들어보고 비교하는 방식).
 */

const Recorder = (() => {
  let mediaRecorder = null;
  let chunks = [];
  let stream = null;

  function isSupported() {
    return !!(navigator.mediaDevices && window.MediaRecorder);
  }

  async function start() {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    mediaRecorder.start();
  }

  function stop() {
    return new Promise((resolve, reject) => {
      if (!mediaRecorder) {
        reject(new Error("녹음이 시작되지 않았습니다."));
        return;
      }
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: mediaRecorder.mimeType || "audio/webm" });
        stream.getTracks().forEach((t) => t.stop());
        resolve(blob);
      };
      mediaRecorder.stop();
    });
  }

  return { isSupported, start, stop };
})();
