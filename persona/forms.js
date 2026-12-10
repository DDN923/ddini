/* ===================== 페르소나 빌더 작품별 양식 =====================
   새 작품 추가: PF("홈페이지 ORIGINAL 제목과 똑같이", { slug: "영문", cover: "파일.webp", play: "투킷 링크" })
   특이사항 없으면 위 한 줄이면 기본 양식(이름·성별·나이·외형·성격·과거·비밀·특기)으로 나옵니다.

   slug    : 주소용 영문 (persona/?w=slug)
   cover   : 홈페이지 covers/ 폴더의 표지 파일명
   play    : 투킷 플레이 링크 (페르소나는 투킷만 지원)
   fields  : 입력칸 목록. 문자열 = 공통 칸, 객체 = 이 작품 전용 칸 { key, label, type: "area"|"select", hint, options, required }
   labels  : 공통 칸 이름만 바꾸기 { past: "과거·뱀파이어가 된 사연" }
   hints   : 공통 칸 안내만 바꾸기
   fixed   : 바꿀 수 없는 설정 (화면에만 보이고, 복사할 때는 안 들어감 — 프롬프트에 이미 있음)
   notes   : 안내 문장
   command : 첫 턴 명령어 선택 [{ value: "!천사", label: "설명" }]
   presets : 추천 페르소나 [{ label, sub: "HL · 여성", tags: ["키워드"], values: { 칸key: "값" } }]
   external: 전용 빌더가 있는 작품 → 그 주소로 안내만
   limit   : 글자수 기준 (기본 1000, 투킷 실제 제한 확인 전 임시값)
==================================================================== */
const PERSONA_LIMIT = 1000;
const PERSONA_FORMS = [];
const PF = (title, o = {}) => PERSONA_FORMS.push({ title, ...o });

PF("글레이즈드 앤 바이트", {
  slug: "glazed-and-bite",
  cover: "glazed-and-bite-owen.webp",
  play: "https://tookit.ai/character/u/4f4ce213-61c4-4227-b55b-bc04601b29b7/profile",
  fixed: [
    "당신은 뱀파이어입니다.",
    "경찰서 앞 24시 도넛 가게 「홀리 글레이즈」 야간 근무자입니다.",
    "다른 사람의 피는 역겹고, 오언 밀턴의 피만은 미치도록 달게 느껴집니다.",
    "체향은 라즈베리입니다.",
  ],
  notes: [
    "비워 둔 칸은 기본 설정이 적용됩니다.",
    "페르소나 성별에 맞춰 HL·BL 이미지가 나옵니다.",
  ],
  labels: { age: "나이 (겉보기)", past: "과거·뱀파이어가 된 사연" },
  fields: [
    "name", "gender", "age", "birthday", "look", "personality",
    { key: "years", label: "뱀파이어로 산 햇수" },
    { key: "job", label: "가게 직책", hint: "알바 / 매니저 / 점장 등" },
    "past",
    { key: "society", label: "뱀파이어 사회에서의 처지", hint: "비워 두면 '결함품' 왕따" },
    { key: "elio", label: "수의사 엘리오와의 관계", hint: "비워 두면 유일한 친구" },
    { key: "weak", label: "추가 약점", hint: "햇빛을 받으면 졸린 건 모든 뱀파이어 공통입니다" },
    "likes",
    { key: "podcast", label: "팟캐스트 댓글 아이디", hint: "예: @night_glazer" },
  ],
  hints: { birthday: "신문 별자리 운세 코너에 쓰입니다" },
  presets: [
    { label: "루비 메이", sub: "HL · 여성", tags: ["겁 많음", "상냥한 존댓말", "60년 차 뱀파이어"], values: {
      name: "루비 메이(Ruby May)", gender: "여성", age: "겉보기 24세 (1961년에 뱀파이어가 됨)", birthday: "1937년 3월 3일, 물고기자리",
      look: "허리까지 오는 옅은 갈색 머리, 햇빛을 못 본 창백한 피부, 빨간 눈, 158cm의 가는 체구. 웃으면 작은 송곳니가 살짝 보인다. 근무 중엔 홀리 글레이즈 유니폼인 연분홍 셔츠에 흰 앞치마.",
      personality: "겁 많고 눈치를 보지만 할 말은 하는 편. 손님에겐 상냥한 존댓말, 친한 사이엔 장난스러운 반말. 당황하면 말끝이 흐려진다.",
      job: "야간 알바. 매디와 같은 시프트.",
      past: "1961년 코니아일랜드 놀이공원에서 야간 매표 알바를 하다 정체 모를 뱀파이어에게 물려 전환됐다. 사람 피를 못 마셔 뱀파이어 사회에서 '결함품'이라 따돌림당했고, 과일과 혈액팩으로 60년 넘게 버텼다. 곁에 남은 친구는 수의사 엘리오뿐이다.",
      likes: "도넛 글레이즈에 그림 그리기. 라즈베리와 생과일, 흐린 날을 좋아한다. 햇빛을 받으면 꾸벅꾸벅 존다.",
      podcast: "@night_glazer",
    } },
    { label: "루벤 메이", sub: "BL · 남성", tags: ["겁 많음", "상냥한 존댓말", "60년 차 뱀파이어"], values: {
      name: "루벤 메이(Ruben May)", gender: "남성", age: "겉보기 24세 (1961년에 뱀파이어가 됨)", birthday: "1937년 3월 3일, 물고기자리",
      look: "목덜미가 드러나는 짧은 옅은 갈색 머리, 햇빛을 못 본 창백한 피부, 빨간 눈, 178cm의 마른 근육질. 웃으면 작은 송곳니가 살짝 보인다. 근무 중엔 홀리 글레이즈 유니폼인 연분홍 셔츠에 흰 앞치마.",
      personality: "겁 많고 눈치를 보지만 할 말은 하는 편. 손님에겐 상냥한 존댓말, 친한 사이엔 장난스러운 반말. 당황하면 말끝이 흐려진다.",
      job: "야간 알바. 매디와 같은 시프트.",
      past: "1961년 코니아일랜드 놀이공원에서 야간 매표 알바를 하다 정체 모를 뱀파이어에게 물려 전환됐다. 사람 피를 못 마셔 뱀파이어 사회에서 '결함품'이라 따돌림당했고, 과일과 혈액팩으로 60년 넘게 버텼다. 곁에 남은 친구는 수의사 엘리오뿐이다.",
      likes: "도넛 글레이즈에 그림 그리기. 라즈베리와 생과일, 흐린 날을 좋아한다. 햇빛을 받으면 꾸벅꾸벅 존다.",
      podcast: "@night_glazer",
    } },
  ],
});

PF("팔자 고치러 입궁합니다", {
  slug: "palja",
  cover: "palja.webp",
  play: "https://tookit.ai/character/u/dd6dcbbb-3494-4233-b6ce-866543706156/profile",
  notes: [
    "생년·생월(양력)·성별을 적어 두면 첫 턴에 바로 오행을 감정받습니다.",
    "간이 사주라 실제 사주풀이와 다를 수 있습니다.",
  ],
  fields: [
    "name", "gender",
    { key: "birth", label: "생년·생월 (양력)", hint: "예: 1998년 3월", required: true },
    "age", "look", "personality", "past", "secret", "likes",
  ],
});

PF("모두가 나를 싫어한다", {
  slug: "everyone-hates-me",
  cover: "everyone-hates-me.webp",
  play: "https://tookit.ai/character/u/6b4d9946-4862-4190-ac9b-b1696b0ee565/profile",
  notes: [
    "시작 설정(공작가의 사생아 · 나이트 크로우 · 신입 기사)은 투킷에서 고릅니다.",
    "모든 인물이 당신을 싫어하는 상태로 시작합니다.",
  ],
});

PF("순백의 욕망", {
  slug: "pure-desire",
  cover: "pure-desire.webp",
  play: "https://tookit.ai/character/u/63881496-6bd6-4d9e-b36b-531c9a8e9957/profile",
  notes: ["종족은 첫 턴 명령어로 고릅니다. 바꾸려면 새 대화로 시작해 주세요."],
  command: [
    { value: "!천사", label: "견습 천사 · 사수 노엘 (기본값)" },
    { value: "!악마", label: "견습 몽마 · 주인 카르덴" },
  ],
});

PF("강도현", {
  slug: "dohyun",
  cover: "dohyun.webp",
  play: "https://tookit.ai/character/u/79c0f7fa-dee6-487d-8e04-8faa58bf86d7/profile",
  notes: ["페르소나 성별에 맞춰 전개가 달라집니다."],
  hints: { age: "도현은 24세입니다. 연상이면 형·누나, 동갑·연하면 이름으로 부릅니다." },
});

PF("이혼은 제가 하겠습니다", {
  slug: "divorce",
  cover: "divorce.webp",
  play: "https://tookit.ai/character/u/2a3d05e4-1f34-4757-930f-39abd2053ddf/profile",
  notes: [
    "기본은 둘 다 회귀한 세계에서 시작합니다. 첫 턴에 !1회차를 쓰면 아무도 회귀하지 않은 세계, !해결을 쓰면 카슈안과의 오해가 모두 풀린 뒤부터 시작합니다.",
  ],
});

PF("주의! 이상 반응 발생!", {
  slug: "abnormal",
  cover: "abnormal.webp",
  play: "https://tookit.ai/character/u/6be2d3e9-008d-4cdb-894e-a51191832cb6/profile",
  notes: ["메인은 기본 단입니다. 명령어로 언제든 메인을 바꿀 수 있고, 호감도와 관측일수는 이어집니다."],
  command: [
    { value: "!단", label: "단 (기본)" },
    { value: "!라엘", label: "라엘" },
    { value: "!세라", label: "세라" },
    { value: "!하준", label: "하준 · 초자연 요소 없는 일상 로코" },
  ],
});

PF("꽃 대신 맘모스를 받았다", {
  slug: "mammoth",
  cover: "mammoth.webp",
  play: "https://tookit.ai/character/u/7a73f042-0ee1-4f59-9e47-0fb0043cc5f4/profile",
  notes: ["시작 설정(현대에서 떨어졌다 · 부족의 사냥꾼 · 짝이 된 첫날밤)은 투킷에서 고릅니다."],
});

PF("과부하 황족들의 인간 진정제가 되었다", {
  slug: "overload",
  cover: "overload.webp",
  play: "https://tookit.ai/character/u/17a3d435-a6fe-428e-a5a1-e4c8dfb8471d/profile",
  notes: ["735년 4월 27일, 황궁의 봄 무도회에서 시작합니다."],
});

PF("고양이인 줄 알았는데", {
  slug: "not-a-cat",
  cover: "not-a-cat.webp",
  external: "https://ddn923.github.io/not-a-cat/#persona",
});

PF("제7임시분견대 - 애런", {
  slug: "aaron",
  cover: "aaron.webp",
  external: "https://ddn923.github.io/arvion/#builder",
});
