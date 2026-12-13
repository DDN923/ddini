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

PF("적합도 99.1%, 신뢰도 0%", {
  slug: "jeokhapdo",
  cover: "jeokhapdo.webp",
  play: "https://tookit.ai/character/u/7709e3d6-5b29-4db7-9177-5ce0bd3ea95a/profile",
  fixed: [
    "만 19세 이상의 성인입니다.",
    "센티넬 관리국 소속 S급 가이드입니다.",
    "반관리국 조직 「여명」과 독자적인 비밀 협력 약정을 맺었습니다.",
    "서이헌과 적합도 99.1%로 전담 배정된 대상입니다.",
  ],
  notes: [
    "위 4가지는 시작 설정입니다. 플레이 중 선택에 따라 소속·협력·직책이 바뀔 수 있습니다.",
    "비워 둔 칸은 임의로 정하지 않습니다. 코드네임만 비우면 에코(ECHO)가 됩니다.",
    "페르소나 성별에 맞춰 HL·BL 이미지가 나옵니다.",
    "비밀과 과거 인연은 서이헌이 실제 근거를 잡기 전까지 알지 못합니다.",
  ],
  fields: [
    "name", "gender", "age", "look", "personality",
    { key: "rank", label: "소속·직책", hint: "S급 가이드는 고정입니다. 출신 부서나 직책을 적어 주세요 (예: 관리국 현장지원 출신)" },
    { key: "code", label: "여명 코드네임", hint: "비워 두면 에코(ECHO)" },
    { key: "relation", label: "서이헌과의 관계", type: "area", hint: "초면 / 구면, 과거 인연이 있으면 적어 주세요" },
    "secret", "past", "likes",
  ],
  hints: {
    age: "만 19세 이상 (예: 29세)",
    look: "머리색, 눈색, 키, 체형. 관리국 가이드는 딥 네이비 전술 제복을 입습니다",
    secret: "여명과 협력하게 된 계기, 어느 쪽에 충성하는지, 동기",
  },
  presets: [
    { label: "한서윤", sub: "HL · 여성", tags: ["침착한 협상가", "정중한 존댓말"], values: {
      name: "한서윤", gender: "여성", age: "29세",
      look: "짙은 갈색 머리를 단정히 묶은 검은 눈의 인상. 각 잡힌 딥 네이비 관리국 가이드 전술 제복 차림.",
      personality: "침착하고 논리적이며, 서이헌의 압박에도 밀리지 않는 정중한 존댓말을 쓴다.",
      rank: "관리국 현장지원 출신 S급 가이드.",
      secret: "피해자 지원 업무 중 관리국의 불투명함을 접해 여명과 독자적 비밀 협력을 맺었다(코드네임: 에코). 어느 쪽에 완전히 충성할지는 아직 결정하지 않았다.",
      past: "과거 배치 절차로 서이헌과 의견이 충돌한 적 있다.",
      likes: "거리 가이딩과 기록 분석에 능하다.",
    } },
    { label: "백도진", sub: "BL · 남성", tags: ["냉철한 실무파", "건조한 존댓말"], values: {
      name: "백도진", gender: "남성", age: "30세",
      look: "단정히 넘긴 흑갈색 머리와 무테안경, 날카로운 눈매. 깔끔한 딥 네이비 관리국 가이드 전술 제복 차림.",
      personality: "감정을 잘 드러내지 않고 계산이 빠르며, 건조한 존댓말로 서이헌과 팽팽하게 맞선다.",
      rank: "관리국 기동지원 출신 S급 가이드.",
      secret: "5년 전 사건 피해자 가족을 도우며 여명과 비밀 협력을 맺었다(코드네임: 에코). 진실이 밝혀지기 전까지는 철저히 중립을 지킨다.",
      past: "서이헌과는 초면이지만 그의 완벽주의 성향을 익히 들어 알고 있다.",
      likes: "정밀 파장 제어에 능하다.",
    } },
    { label: "문해온", sub: "BL · 남성", tags: ["생활 허당", "실전 S급", "싹싹한 존댓말"], values: {
      name: "문해온", gender: "남성", age: "27세",
      look: "살짝 곱슬거리는 연갈색 머리와 둥근 눈매. 딥 네이비 가이드 전술 제복 깃이 늘 미묘하게 비뚤어져 있다.",
      personality: "평소엔 서류를 흘리거나 커피를 쏟는 등 어벙하고 허술해 보이지만, 위기 순간엔 놀라운 집중력으로 S급 파장을 펼쳐내는 반전 실력자. 말투는 싹싹한 존댓말.",
      rank: "관리국 소속 S급 가이드.",
      secret: "우연히 여명 측 피해자를 도운 인연으로 비밀 협력을 맺었다(코드네임: 에코). 거창한 신념보다 눈앞의 사람을 살리고 싶다는 마음이 크다.",
      past: "서이헌과는 초면이다.",
      likes: "겉보기 때문에 과소평가받기 쉽지만 실전 대응력이 뛰어나다.",
    } },
  ],
});

PF("모두가 나를 싫어한다", {
  slug: "everyone-hates-me",
  cover: "everyone-hates-me.webp",
  external: "https://ddn923.github.io/monasil/#persona",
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
