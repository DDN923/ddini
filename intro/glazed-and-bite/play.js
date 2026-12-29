/* 글레이즈드 앤 바이트 소개 페이지 · 위젯 체험 채팅창
   소개 페이지 전용으로 따로 만든 화면입니다. AI가 아니라 정해진 답만 나오고, 입력한 글은 저장하거나 보내지 않습니다. */
(() => {
  const root = document.getElementById("play");
  if (!root) return;
  const PLAY = "https://tookit.ai/character/u/4f4ce213-61c4-4227-b55b-bc04601b29b7/profile";
  const API = "https://glazedandbite.vercel.app/api/";
  const IMG = "../../widget/";

  /* 요소 만들기: 글자는 모두 텍스트로만 넣습니다 */
  const el = (name, cls, ...kids) => {
    const n = document.createElement(name);
    if (cls) n.className = cls;
    for (const k of kids.flat()) if (k || k === 0) n.append(k);
    return n;
  };
  const btn = (cls, fn, ...kids) => { const b = el("button", cls, ...kids); b.type = "button"; b.addEventListener("click", fn); return b; };
  const pic = (src, cls, alt = "") => { const i = el("img", cls); i.alt = alt; i.addEventListener("error", () => i.remove()); i.src = src; return i; };
  const ICON = {
    msg: '<path d="M4 20l1.2-4.4A8.5 8.5 0 1 1 8.6 19z"/>',
    call: '<path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    photo: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>',
    pod: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
    date: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    gift: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    net: '<path d="M3 20h0M8 20v-4M13 20v-8M18 20V8"/>',
    wifi: '<path d="M3 9.5a13 13 0 0 1 18 0M6.5 13.5a8 8 0 0 1 11 0M12 18h0"/>',
    bat: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10.5v3M10 10.5v3"/>',
  };
  const icon = k => { const s = el("span", "pw-i"); s.setAttribute("aria-hidden", "true"); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`; return s; };

  /* 진행 상태 */
  let turn, sense, mafia, step;
  const now = () => mafia ? { d: "Dec_24_2023", c: "글레이즈_패밀리", m: "!마피아" } : { d: "Dec_25_2023", c: "1막_0/3" };
  const level = v => Math.min(4, Math.floor(v / 20));
  const GLAZE = ["#f6cf92", "#f7ad86", "#ff8fa4", "#f65086", "#d92567"], CHERRY = ["#43261c", "#5b2826", "#752b32", "#952e43", "#b43a55"], FEEL = ["무감", "간지럼", "열감", "갈망", "각성"];

  /* 상태창 */
  function status(o = {}) {
    const t = { mood: "😐무심", doing: "창가 자리에 앉는다", mind: "…오늘 도넛, 왜 이렇게 달지.", ...o };
    const row = (name, v, word, color) => {
      const cells = [0, 1, 2, 3, 4].map(() => el("i"));
      const r = el("div", "ps-row", el("span", "", name), el("div", "ps-bar", cells), el("span", "ps-val"));
      r.set = (value, label, c) => { cells.forEach((x, i) => x.style.background = value > i * 20 ? c : "var(--cell,#49313e)"); r.lastChild.textContent = `${value} · ${label}`; };
      r.set(v, word, color);
      return r;
    };
    const glaze = el("div", "ps-glaze", el("div", "ps-dash", el("div", "ps-hole")));
    const feel = row("❤️‍🔥예민도", 0, "", "");
    const glazes = mafia ? CHERRY : GLAZE;
    const paint = v => { const c = glazes[level(v)]; feel.set(v, FEEL[level(v)], mafia ? CHERRY[4] : c); glaze.style.background = c; };
    paint(sense);
    const think = el("details", "", el("summary", "", "무표정 뒤의 속마음"), el("div", "", t.mind));
    const card = el("div", "pw ps" + (mafia ? " fam" : ""),
      el("div", "ps-top", el("strong", "", mafia ? "GLAZE FAMILY" : "HOLY GLAZE"), el("b", "", mafia ? "2:10 AM" : "24H · 3:21 AM")),
      el("div", "ps-turn", `Turn #${turn}`),
      el("div", "ps-who", el("div", "ps-donut", glaze),
        el("div", "ps-name", el("div", "", el("strong", "", "오언 밀턴"), el("span", "", t.mood)), el("p", "", t.doing), el("small", "", mafia ? "붕대, 검은 정장" : "눈 묻은 코트"))),
      el("div", "ps-rows",
        mafia ? row("🌙잠", 60, "나른", "#7396c2") : row("🩸내 갈증", 56, "허기", "#ff798f"), feel,
        row("💤오언 피로", 50, "퀭함", mafia ? "#acb3bd" : "#a8baf7"),
        mafia ? row("🎭노출", 10, "신임", "#c9983f") : row("🔎의심", 18, "모기", "#f5c476")),
      el("div", "ps-box", el("strong", "", mafia ? "🍩 오늘의 도넛" : "🧩단서 0/3(1막)"), mafia ? el("span", "", "체리 위스키") : ""),
      think,
      el("div", "ps-foot", mafia ? "📍 Back Room, Glaze Family" : "📍 Holy Glaze"));
    const range = el("input"); range.type = "range"; range.min = 0; range.max = 100; range.value = sense;
    range.setAttribute("aria-label", "예민도 바꿔 보기");
    range.addEventListener("input", () => { sense = +range.value; paint(sense); });
    const s = now();
    return [pic(`${API}sign?d=${s.d}&c=${encodeURIComponent(s.c)}${s.m ? "&m=" + encodeURIComponent(s.m) : ""}`, "pl-sign", "날짜와 진행 상황을 보여 주는 간판"), card,
      el("label", "pl-range", el("span", "", "예민도를 움직이면 도넛 색이 바뀝니다"), range)];
  }

  /* 내 휴대폰 */
  const CHAT = {
    owen: { name: "오언", head: "오언에게 문자: ", log: [["Are you open?", "영업합니까."], ["The window says 24 hours.", "유리창에 24시간이라고 써 있잖아요", 1], ["Noted.", "확인했습니다."]] },
    maddie: { name: "매디", head: "매디에게 문자: ", log: [["Is window guy here again??", "창가 손님 오늘도 왔어??"]] },
    elio: { name: "엘리오", head: "엘리오에게 문자: ", log: [["You skipped dinner again, didn't you?", "또 굶었지?"]] },
  };
  const APP = {
    call: { name: "전화", head: "오언에게 전화: ", list: [["잠이 안 와서 걸었어요"], ["가게에 장갑 두고 가셨어요"]] },
    photo: { name: "카메라", head: "오언에게 사진: ", list: [["오늘 만든 도넛", "글레이즈가 조금 삐뚤어졌다"], ["비어 있는 창가 자리"]] },
    pod: { name: "팟캐스트", head: "/댓글 ", list: [["이 사건 담당 형사 잠은 자나요?"], ["창가 손님 얘기 더 해 주세요"]] },
    date: { name: "약속", head: "오언에게 약속: ", up: "profile", list: [["퇴근하고 같이 아침 먹기", "교대 끝나는 아침 7시"], ["쉬는 날 영화 보기", "졸지도 모름"], ["집까지 걸어가기", "가게에서 두 블록"]] },
    gift: { name: "도넛", head: "오언에게 도넛: ", up: "profile", list: [["갓 튀긴 플레인 하나", "오늘은 서비스"], ["블랙커피 새로 내려 주기", "식은 지 한참 됐다"]] },
  };
  function phone(start) {
    const box = el("div", "pw pp");
    const two = (a, b) => el("span", "pp-two", el("span", "", a), b ? el("small", "", b) : "");
    const face = () => pic(IMG + "owen-face.webp", "pp-face");
    const room = k => { const c = CHAT[k]; return btn("pp-room", () => go(k), k === "owen" ? face() : "", two(c.name, c.log.at(-1)[1])); };
    const round = (k, label) => { const b = btn("pp-round", () => go(k), icon(k)); b.setAttribute("aria-label", label); return b; };
    const top = (back, title, right) => { const b = btn("pp-back", () => go(back), "‹"); b.setAttribute("aria-label", "뒤로"); return el("div", "pp-top", b, title, right || el("span", "pp-gap")); };
    function go(v, first) {
      box.className = "pw pp" + (v === "home" ? " home" : "");
      let kids;
      if (v === "home") kids = [
        el("div", "pp-bar", icon("lock"), el("span", ""), icon("net"), icon("wifi"), icon("bat"), "61%"),
        el("div", "", "12월 25일 월요일"), el("div", "pp-clock", "3:21", el("small", "", " AM")), room("owen"),
        el("div", "pp-apps", [["list", "msg", "메시지"], ["call", "call", "전화"], ["photo", "photo", "카메라"], ["pod", "pod", "팟캐스트"]].map(([to, ic, t]) => btn("", () => go(to), el("span", "pp-dot", icon(ic)), t)))];
      else if (v === "profile") {
        const hero = btn("pp-hero", () => go("home"), pic(IMG + "owen-dark.webp", "", "오언 밀턴 프로필")); hero.setAttribute("aria-label", "홈으로");
        kids = [hero, el("div", "pp-say", "플레인 하나."),
          el("div", "pp-acts", btn("pp-main", () => go("list"), icon("msg"), "메시지"), round("call", "전화"), round("date", "약속 잡기"), round("gift", "도넛 보내기"))];
      } else if (v === "list") kids = [top("home", el("b", "", "메시지")), Object.keys(CHAT).map(room)];
      else if (CHAT[v]) {
        const c = CHAT[v];
        kids = [top("list", v === "owen" ? btn("pp-title", () => go("profile"), face(), "오언 ›") : el("b", "", c.name), v === "owen" ? round("call", "전화") : ""),
          c.log.slice(-4).map(m => el("div", "pp-msg" + (m[2] ? " me" : ""), two(m[0], m[1]))), btn("pp-write", () => fill(c.head), "직접 쓰기")];
      } else {
        const a = APP[v];
        kids = [top(a.up || "home", el("b", "", a.name)), a.list.map(x => btn("pp-item", () => fill(a.head + x[0]), two(x[0], x[1]))), btn("pp-write", () => fill(a.head), "직접 쓰기")];
      }
      box.replaceChildren(...kids.flat());
      if (!first) box.querySelector("button")?.focus({ preventScroll: true });
    }
    go(start, true);
    return [box];
  }

  /* 신문 */
  function news() {
    const sign = (who, z, kind, star, text) => el("div", "pn-sign", el("small", "", who), el("div", "pn-z", z), el("strong", "", kind), el("div", "pn-star", star), el("p", "", text));
    const ad = (t, d) => el("div", "pn-ad", el("strong", "", t), el("p", "", d), btn("", () => fill(`신문 광고 「${t}」에 답장: `), "답장하기"));
    const PAGE = [
      ["🔮", "운세", () => [el("div", "pn-signs", sign("나 · 물고기자리", "♓", "연애운", "★★★★☆", "창가 자리를 닦다가 눈이 마주친다. 걸레는 죄가 없다."), sign("오언 · 염소자리", "♑", "수면운", "★☆☆☆☆", "오늘도 못 잔다. 원인은 커피가 아니다.")),
        el("div", "pn-match", "오늘의 궁합 ", el("strong", "", "87%"), el("p", "", "나머지 13%는 말을 안 해서"))]],
      ["🍩", "한입 소식", () => [el("div", "pn-one", el("div", "pn-z", "🍩"), el("strong", "", "플레인, 6일 연속 1위"), el("p", "", "구매자는 전부 같은 사람이다."))]],
      ["📌", "안내 광고", () => [ad("구함: 창가 자리 하나", "새벽 3시부터 해 뜰 때까지. 말 걸지 않는 조건. 넥타이 있음."), ad("찾습니다: 왼쪽 장갑", "검은 가죽. 혼자 남은 오른쪽이 외로워함.")]],
      ["☁️", "날씨", () => [el("div", "pn-one", el("div", "pn-sky", "🌨️ -4°"), el("p", "", "밤새 눈. 두 블록 정도는 같이 걸을 만하다."))]],
    ];
    const body = el("div", "pn-body");
    const tabs = PAGE.map(([i, t], n) => btn("", () => open(n), el("span", "", i), t));
    const open = n => { tabs.forEach((b, k) => b.setAttribute("aria-pressed", String(k === n))); body.replaceChildren(...PAGE[n][2]()); };
    open(0);
    return [pic(`${API}news?k=NIGHT&h=Two_Dots&hk=${encodeURIComponent("두_점")}&n=2&u=BITES&x=Snow~Coffee&d=2023.12.24`, "pl-sign", "타블로이드 신문 THE NIGHT SHIFT 1면"),
      el("div", "pw pn", el("div", "pn-head", "Third victim remembers nothing. Police refill the coffee."), el("div", "", "세 번째 피해자도 아무것도 기억하지 못했다. 경찰은 답변 대신 커피를 리필했다."), el("div", "pn-tabs", tabs), body)];
  }

  /* 채팅 */
  const log = el("div", "pl-log"); log.setAttribute("role", "log"); log.setAttribute("aria-label", "체험 채팅"); log.tabIndex = 0;
  const input = el("input"); input.type = "text"; input.maxLength = 200; input.autocomplete = "off"; input.placeholder = "/내폰, !마피아 또는 하고 싶은 말"; input.setAttribute("aria-label", "체험 채팅 입력");
  const note = el("p", "pl-note"); note.setAttribute("role", "status");
  const HINT = "정해진 예시만 나오는 체험판입니다. 입력한 글은 저장되지 않습니다.";
  let timer;
  const tell = t => { note.textContent = t; clearTimeout(timer); timer = setTimeout(() => note.textContent = HINT, 4000); };
  function fill(t) {
    if (input.value.trim() && input.value !== input.dataset.auto) return tell("입력창에 쓰던 글을 먼저 보내거나 지워 주세요.");
    input.value = input.dataset.auto = t;
    input.focus({ preventScroll: true }); input.setSelectionRange(t.length, t.length);
    tell(t.endsWith(" ") ? "입력창에 넣었습니다. 이어서 써 주세요." : "입력창에 넣었습니다. 보내기를 눌러 보세요.");
  }
  const say = (who, en, ko) => el("div", "pl-say", who ? el("b", "", who) : "", el("p", "", en), ko ? el("p", "ko", ko) : "");
  const text = t => el("p", "pl-text", t);
  const link = t => { const a = el("a", "pl-link", t); a.href = PLAY; return a; };
  const card = (en, ko) => pic(`${API}msg?n=Owen&t=Today_3:24_AM&m=${encodeURIComponent("O:" + en.replace(/ /g, "_") + "|" + ko.replace(/ /g, "_"))}`, "pl-sign", `오언의 문자: ${ko}`);
  const warm = n => { sense = Math.min(100, sense + n); turn++; };

  const SMS = [["Noted. Get home safe.", "확인했습니다. 조심히 들어가십시오."], ["I'm two blocks away.", "두 블록 거리에 있습니다."], ["Is the window seat empty?", "창가 자리 비어 있습니까."]];
  const TALK = [
    ["…Go on. I'm listening.", "…계속하십시오. 듣고 있습니다.", "펜을 내려놓고 고개를 든다", "…목소리가 좋다. 아니, 가게가 조용한 거다."],
    ["Is that a statement?", "진술입니까, 방금 그거.", "수첩을 펼쳤다가 그냥 덮는다", "…적을 게 아닌데 적고 싶다."],
    ["The donut's sweet today.", "오늘 도넛이 답니다.", "플레인 도넛을 한 입 더 문다", "…다들 원래 이렇게 느끼나."],
  ];
  const BOSS = [
    ["Stay behind me.", "뒤에 계십시오.", "문과 당신 사이에 선다", "…오늘은 좀 잤으면 좋겠는데."],
    ["You haven't slept, Boss.", "또 못 주무셨습니다, 보스.", "의자를 당신 곁으로 당긴다", "…여기 있으면 주무실까."],
  ];
  const ONLY = ["!알오", "!포식자", "!매운맛", "!한국어", "/팟캐스트", "/속마음", "/수첩", "/단톡방", "/CCTV", "/요약"];

  function answer(t) {
    const cut = p => t.startsWith(p) ? t.slice(p.length).trim() : null;
    const end = o => [...status(o)];
    let v;
    if (t === "/내폰") return phone("home");
    if (t === "/오언") return phone("profile");
    if (t === "/신문") return news();
    if (t === "!마피아") {
      if (mafia) return [text("이미 !마피아 세계입니다. !기본을 입력하면 본편으로 돌아갑니다.")];
      mafia = true; turn++; sense = 10;
      return [text("도넛 가게 뒷방. 당신 대신 다친 경호원이 셔츠 소매를 걷더니, 표정 하나 없이 붕대를 내민다."), say("오언", "…Would you.", "…감아 주시겠습니까."), pic(IMG + "owen-guard.webp", "pl-sign", "글레이즈 패밀리 경호원증"), ...end({ mood: "😐무표정", doing: "붕대를 내민다", mind: "…방금, 아팠나." })];
    }
    if (t === "!기본") {
      if (!mafia) return [text("지금 본편 세계입니다. !마피아를 입력하면 세계가 바뀝니다.")];
      mafia = false; turn++; sense = 32;
      return [text("본편으로 돌아왔습니다. 새벽 3시의 홀리 글레이즈, 창가 자리."), ...end()];
    }
    if (t === "/댓글" || (v = cut("/댓글 ")) !== null) return [say("매디", "New comment!! Reading it on air.", "댓글 달렸다!! 다음 편에서 읽을게요.")];
    if (t === "/문자" || (v = cut("/문자 ")) !== null || (v = cut("오언에게 문자:")) !== null) {
      if (!v) return [text("보낼 말을 이어서 적어 주세요. 예: /문자 오늘도 야근이에요?")];
      const s = SMS[step++ % SMS.length]; CHAT.owen.log.push([v, "", 1], s); warm(4);
      return [card(...s), ...end({ mood: "😳민망", doing: "보낸 문자를 다시 읽는다", mind: "…너무 빨리 답장했나." })];
    }
    if ((v = cut("매디에게 문자:")) !== null) { if (v) CHAT.maddie.log.push([v, "", 1], ["FINALLY. Tell me everything.", "드디어!! 전부 다 말해 봐."]); return [say("매디", "FINALLY. Tell me everything.", "드디어!! 전부 다 말해 봐.")]; }
    if ((v = cut("엘리오에게 문자:")) !== null) { if (v) CHAT.elio.log.push([v, "", 1], ["Eat something first.", "뭐라도 먹고 얘기해."]); return [say("엘리오", "Eat something first.", "뭐라도 먹고 얘기해.")]; }
    if (cut("오언에게 전화:") !== null) { warm(5); return [text("신호음이 한 번 울리기도 전에 받는다."), say("오언", "Milton. …I wasn't asleep.", "밀턴입니다. …안 자고 있었습니다."), ...end({ mood: "😳민망", doing: "휴대폰을 반대쪽 귀로 옮긴다", mind: "…끊지 말았으면." })]; }
    if (cut("오언에게 사진:") !== null) { warm(4); return [card("Received. I didn't save it.", "잘 받았습니다. 저장은 안 했습니다."), ...end({ mood: "😐무심", doing: "사진을 오래 들여다본다", mind: "…저장했다." })]; }
    if (cut("오언에게 약속:") !== null) { warm(6); return [say("오언", "I'll write it down. Not on the case page.", "적어 두겠습니다. 사건 페이지 말고."), ...end({ mood: "😳민망", doing: "수첩 맨 뒷장을 펼친다", mind: "…몇 시간 남았지." })]; }
    if (cut("오언에게 도넛:") !== null) { warm(8); return [text("오언이 상자를 열고 잠깐 말이 없다."), say("오언", "…It's plain. Why is it sweet.", "…플레인인데. 왜 답니까."), ...end({ mood: "😳민망", doing: "한 입 베어 물다 멈칫한다", mind: "…오늘 도넛, 왜 이렇게 달지." })]; }
    if (cut("신문 광고") !== null) return [say("광고 접수처", "Your reply has been received.", "답장이 접수됐습니다. 광고 주인은 오늘도 창가 자리에 있습니다.")];
    if (ONLY.some(k => t === k || t.startsWith(k + " "))) return [text(`${t.split(" ")[0]}은(는) 투킷에서 볼 수 있습니다.`), link("투킷에서 이어서 하기")];
    if (/^[!/]/.test(t)) return [text("체험판에 없는 명령어입니다. /내폰, /오언, /신문, !마피아, !기본을 입력해 보세요.")];
    const pool = mafia ? BOSS : TALK, s = pool[step++ % pool.length]; warm(4);
    return [say("오언", s[0], s[1]), ...end({ doing: s[2], mind: s[3] }), ...(step % 3 === 0 ? [link("진짜 오언과 이야기하기")] : [])];
  }
  function push(cls, kids) {
    const row = el("div", cls, kids); log.append(row);
    while (log.children.length > 30) log.firstChild.remove();
    return row;
  }
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function send(raw) {
    const t = raw.trim(); if (!t) return;
    const mine = push("pl-me", [el("span", "", t)]);
    push("pl-bot", answer(t));
    input.value = input.dataset.auto = "";
    const top = mine.offsetTop - 12; // 페이지가 아니라 채팅창 안에서만 스크롤합니다.
    requestAnimationFrame(() => log.scrollTo({ top, behavior: calm() ? "auto" : "smooth" }));
  }
  function reset() {
    turn = 2; sense = 32; mafia = false; step = 0;
    for (const [k, n] of [["owen", 3], ["maddie", 1], ["elio", 1]]) CHAT[k].log.length = n;
    log.replaceChildren(); input.value = input.dataset.auto = "";
    push("pl-bot", [text("새벽 3시, 홀리 글레이즈. 늘 오던 형사가 창가 자리에 앉는다."), say("오언", "Plain. And coffee. Black.", "플레인 하나, 블랙커피 주십시오."), ...status()]);
    log.scrollTop = 0; note.textContent = HINT;
  }

  const form = el("form", "pl-form", input, el("button", "", "보내기"));
  form.addEventListener("submit", e => { e.preventDefault(); send(input.value); });
  const chips = el("div", "pl-chips", ["/내폰", "/오언", "/신문", "!마피아", "!기본"].map(c => btn("", () => send(c), c)));
  root.replaceChildren(
    el("div", "pl-head", el("strong", "", "체험 채팅방"), btn("", reset, "처음부터")),
    log, el("div", "pl-foot", chips, form, note));
  reset();
  document.querySelectorAll("[data-try]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.try === "status") { reset(); } else send(b.dataset.try);
    if (innerWidth <= 1000) root.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  }));
})();
