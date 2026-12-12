// 언어 고르기: 주소의 #ko 같은 표시 → 기기 언어 → 영어
(function () {
  var supported = ["ko", "en", "ja", "es", "de", "zh-Hant"];
  function normalize(tag) {
    if (!tag) return null;
    var t = tag.toLowerCase();
    if (t.indexOf("zh") === 0) {
      return (t.indexOf("hant") > -1 || t.indexOf("tw") > -1 || t.indexOf("hk") > -1 || t.indexOf("mo") > -1) ? "zh-Hant" : null;
    }
    var base = t.split("-")[0];
    return supported.indexOf(base) > -1 ? base : null;
  }
  function pick() {
    var fromHash = normalize(location.hash.replace("#", ""));
    if (fromHash) return fromHash;
    var list = navigator.languages || [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var l = normalize(list[i]);
      if (l) return l;
    }
    return "en";
  }
  function show(lang) {
    document.documentElement.lang = lang;
    var sections = document.querySelectorAll("section.lang");
    for (var i = 0; i < sections.length; i++) {
      sections[i].classList.toggle("on", sections[i].getAttribute("lang") === lang);
    }
    var links = document.querySelectorAll("nav.langs a");
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle("on", links[j].getAttribute("href") === "#" + lang);
    }
  }
  document.documentElement.classList.add("js");
  document.addEventListener("DOMContentLoaded", function () { show(pick()); });
  window.addEventListener("hashchange", function () { show(pick()); });
})();
