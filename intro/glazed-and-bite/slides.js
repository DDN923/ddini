/* 소개 페이지 슬라이드: 위 항목 버튼, 아래 이전·다음, 옆으로 밀기, 방향키, 마우스 휠로 한 장씩 넘깁니다. */
(() => {
  const deck = document.getElementById("deck"), slides = [...deck.querySelectorAll(".slide")], tabs = [...document.querySelectorAll(".tabs a")];
  const prev = document.getElementById("prev"), next = document.getElementById("next"), nowAt = document.getElementById("nowAt");
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let at = -1, going = null;
  function mark(i){
    if (i === at) return;
    at = i;
    slides.forEach((s, n) => s.inert = n !== i); // 화면 밖 버튼으로 초점이 가지 않게
    tabs.forEach((t, n) => n === i ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current"));
    const bar = tabs[i].parentElement;
    bar.scrollTo({ left: tabs[i].offsetLeft - bar.offsetLeft - (bar.clientWidth - tabs[i].offsetWidth) / 2, behavior: calm() ? "auto" : "smooth" });
    nowAt.textContent = i + 1;
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    prev.querySelector("span").textContent = i ? tabs[i - 1].textContent : "";
    next.querySelector("span").textContent = i < slides.length - 1 ? tabs[i + 1].textContent : "";
    document.body.classList.toggle("dark-slide", slides[i].id === "mafia");
    try { history.replaceState(null, "", i ? "#" + slides[i].id : location.pathname + location.search); } catch {}
  }
  function go(i, jump){
    i = Math.max(0, Math.min(slides.length - 1, i));
    going = i; mark(i);
    slides[i].scrollTop = 0;
    deck.scrollTo({ left: i * deck.clientWidth, behavior: jump || calm() ? "instant" : "smooth" });
  }
  let idle;
  deck.addEventListener("scroll", () => {
    const i = Math.round(deck.scrollLeft / deck.clientWidth);
    if (going === null) mark(i); else if (i === going && Math.abs(deck.scrollLeft - i * deck.clientWidth) < 2) going = null;
    clearTimeout(idle); idle = setTimeout(() => { going = null; mark(Math.round(deck.scrollLeft / deck.clientWidth)); }, 160);
  }, { passive: true });
  tabs.forEach((t, i) => t.addEventListener("click", e => { e.preventDefault(); go(i); }));
  prev.addEventListener("click", () => go(at - 1));
  next.addEventListener("click", () => go(at + 1));
  addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input,textarea,select")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); }
  });
  // 휠: 그 장을 끝까지 읽은 뒤 한 번 더 굴리면 다음 장으로
  let last = 0, turned = 0;
  deck.addEventListener("wheel", e => {
    if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.target.closest(".pl-log")) return;
    const s = slides[at], t = Date.now(), fresh = t - last > 180;
    last = t;
    const end = e.deltaY > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 1;
    if (!end || !fresh || t - turned < 700) return;
    turned = t; go(at + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });
  addEventListener("resize", () => { going = at; deck.scrollTo({ left: at * deck.clientWidth, behavior: "instant" }); });
  const fromHash = () => slides.findIndex(s => "#" + s.id === location.hash);
  addEventListener("hashchange", () => { const i = fromHash(); if (i >= 0) go(i); });
  go(Math.max(0, fromHash()), true);

  // 인물·장면 고르기
  const pick = (attr, box) => {
    const all = [...document.querySelectorAll(`[${attr}]`)], pages = [...document.querySelectorAll(box)];
    all.forEach((b, i) => b.addEventListener("click", () => {
      all.forEach((x, n) => x.setAttribute("aria-pressed", String(n === i)));
      pages.forEach((p, n) => p.hidden = n !== i);
    }));
  };
  // 휴대폰에서 한 항목을 두 화면으로 나눠 보기
  document.querySelectorAll(".seg").forEach(g => [...g.children].forEach((b, i) => b.addEventListener("click", () => {
    [...g.children].forEach((x, n) => x.setAttribute("aria-pressed", String(n === i)));
    const s = g.closest(".slide"); s.classList.toggle("b", i === 1); s.scrollTop = 0;
  })));
  pick("data-who", ".who"); pick("data-shot", ".shots figure");
})();
