/* 공통 스크립트: 연구성과 연도 펼치기 */
(function () {
  "use strict";

  // ---------- 연구성과: 연도 링크를 누르면 접힌 연도를 펼침 ----------
  function openYear() {
    var el = /^#y\d{4}$/.test(location.hash) && document.querySelector(location.hash);
    if (el) { el.open = true; el.scrollIntoView(); }
  }
  window.addEventListener("hashchange", openYear);
  document.querySelectorAll(".year-nav a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(openYear, 0); });
  });
  openYear();
})();
