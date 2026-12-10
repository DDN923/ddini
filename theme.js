/* 띠니 홈·페르소나 공용 테마 (라이트 / 다크 / 시스템)
   - <head>에서 CSS보다 먼저 동기 로드 → 첫 화면부터 테마가 맞게 칠해짐(깜빡임 방지)
   - 저장값(localStorage "ttini-theme"): "ivory" | "dark" | "system". 없으면 시스템 설정을 따름
   - 화면에 쓰는 값은 기존 그대로 <html data-theme="ivory|dark">, 고른 모드는 data-theme-mode
   - 테마가 바뀌면 document에 "themechange" 이벤트 ({ theme, mode })
*/
(function () {
  var KEY = "ttini-theme", MODES = ["ivory", "dark", "system"];
  var root = document.documentElement;
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  var LABEL = { ivory: "라이트", dark: "다크", system: "시스템" };
  var ICON = { ivory: "☀", dark: "☾", system: "◐" };

  function read() {
    try { var v = localStorage.getItem(KEY); return MODES.indexOf(v) > -1 ? v : "system"; }
    catch (e) { return "system"; }
  }
  var mode = read();
  var resolved = function () { return mode === "system" ? (mq && mq.matches ? "dark" : "ivory") : mode; };

  function apply() {
    var t = resolved(), changed = root.getAttribute("data-theme") !== t;
    root.setAttribute("data-theme", t);
    root.setAttribute("data-theme-mode", mode);
    root.style.colorScheme = t === "dark" ? "dark" : "light";
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: t, mode: mode, changed: changed } }));
  }

  function set(m) {
    if (MODES.indexOf(m) < 0) return;
    mode = m;
    try { localStorage.setItem(KEY, m); } catch (e) {}
    apply();
  }

  // 시스템 모드일 때 기기 테마 변경을 바로 반영
  if (mq) {
    var onSystem = function () { if (mode === "system") apply(); };
    mq.addEventListener ? mq.addEventListener("change", onSystem) : mq.addListener(onSystem);
  }
  // 다른 탭에서 바꾼 설정도 맞춤
  window.addEventListener("storage", function (e) { if (e.key === KEY) { mode = read(); apply(); } });

  apply();

  window.DDNTheme = {
    get mode() { return mode; },
    get theme() { return resolved(); },
    set: set,
    // 버튼 하나로 라이트 → 다크 → 시스템 순환. 아이콘은 지금 모드를 보여줌
    bind: function (btn) {
      if (!btn) return;
      var sync = function () {
        var next = MODES[(MODES.indexOf(mode) + 1) % 3];
        btn.textContent = ICON[mode];
        btn.title = "테마: " + LABEL[mode] + (mode === "system" ? " (지금 " + LABEL[resolved()] + ")" : "");
        btn.setAttribute("aria-label", btn.title + " · 누르면 " + LABEL[next] + (next === "system" ? "으로" : "로") + " 전환");
      };
      btn.addEventListener("click", function () { set(MODES[(MODES.indexOf(mode) + 1) % 3]); });
      document.addEventListener("themechange", sync);
      sync();
    }
  };
})();
