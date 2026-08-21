/*
 * 녹음한 내 목소리(오디오 파일)를 저장하는 곳.
 * 오디오는 용량이 커서 localStorage 대신 브라우저 내장 데이터베이스인 IndexedDB를 쓴다.
 * 어떤 경우에도 외부 서버로 전송되지 않고, 이 컴퓨터의 이 브라우저 안에만 저장된다.
 * 문장 하나당 최신 녹음 1개만 보관한다(다시 녹음하면 이전 것은 덮어써진다).
 */

const AudioDB = (() => {
  const DB_NAME = "opicCoachAudioDB";
  const STORE_NAME = "recordings";
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "sentenceId" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function saveRecording(sentenceId, blob) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put({
        sentenceId,
        blob,
        recordedAt: new Date().toISOString()
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function getRecording(sentenceId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(sentenceId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteRecording(sentenceId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(sentenceId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  return { saveRecording, getRecording, deleteRecording };
})();
