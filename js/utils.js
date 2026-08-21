/*
 * 여러 화면에서 공통으로 쓰는 작은 도우미 함수들.
 */

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

function nl2br(str) {
  return escapeHtml(str).replace(/\n/g, "<br>");
}
