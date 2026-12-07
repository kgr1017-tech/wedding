// ★ 여기만 고치면 청첩장 내용이 바뀝니다. 따옴표(")는 지우지 마세요.
window.CFG = {
  // Supabase 연결 정보 (가이드 3단계에서 복사해 붙여넣기). 비워두면 샘플 연락처로 동작합니다.
  SUPABASE_URL: "https://dfywseeovbjtgfaporur.supabase.co",
  SUPABASE_KEY: "",   // 반드시 anon(또는 publishable) 키만! service_role/secret 키 금지
FONT: "GoyangIlsan",
TITLE_FONT: "",
KAKAO_KEY: "aec8707d1f32e67756f31fc8a674c215",

  groom: "엄익호", bride: "김규리",
  groomParents: "엄진섭 · 고춘자", brideParents: "김주언 · 김혜경",
  date: [2027, 5, 15], time: "오전 11시 20분",
  venue: "로얄파크 컨벤션", hall: "1층 파크홀",
  addr: "서울특별시 용산구 이태원로 29",
  music: "",          // 예: "music/bgm.mp3" (비어 있으면 음악 버튼이 숨겨집니다)

  // 예식장 정보. 실제 위치와 운영 정보를 확인한 뒤 내용을 채워 주세요.
  venueInfo: [
    ["주차 안내", "-전쟁기념관내 지상, 지하 주차 가능 - 지상, 지하 주차 1,000대 가능 -2시간 무료"],
    ["식사 안내", "식사 장소와 시간을 입력해 주세요.\n(예: 예식 후 1층 연회장)"],
    ["ATM 안내", "ATM 위치를 입력해 주세요."],
    ["신부 대기실", "신부 대기실 위치를 입력해 주세요."],
    ["화환 안내", "화환 안내 문구를 입력해 주세요.\n(예: 화환은 정중히 사양합니다)"]
  ],

  // 오시는 길 (예식장 확인 후 수정)
  transit: [
    ["지하철", "가까운 역 안내를 입력해 주세요"],
    ["버스", "버스 노선 안내를 입력해 주세요"],
    ["자가용", "내비게이션에 '로얄파크 컨벤션' 검색"],
    ["주차", "주차 안내를 입력해 주세요"]
  ],

  // 계좌 안내: 신랑·신부 및 양가 부모님 모두 bank / account / holder에 입력하면 표시됩니다.
  // Supabase를 연결하기 전에 보이는 샘플(가짜) 정보
  people: [
    { side: "groom", role: "신랑", name: "엄익호", phone: "010-0000-0000", bank: "국민은행", account: "000000-00-000000", holder: "엄익호" },
    { side: "groom", role: "신랑 아버지", name: "엄진섭", phone: "010-0000-0001", bank: "농협은행", account: "000-0000-0000-00", holder: "엄진섭" },
    { side: "groom", role: "신랑 어머니", name: "고춘자", phone: "010-0000-0002", bank: "우리은행", account: "0000-000-000000", holder: "고춘자" },
    { side: "bride", role: "신부", name: "김규리", phone: "010-0000-0003", bank: "신한은행", account: "000-000-000000", holder: "김규리" },
    { side: "bride", role: "신부 아버지", name: "김주언", phone: "010-0000-0004", bank: "하나은행", account: "000-000000-00000", holder: "김주언" },
    { side: "bride", role: "신부 어머니", name: "김혜경", phone: "010-0000-0005", bank: "카카오뱅크", account: "0000-00-0000000", holder: "김혜경" }
  ]
};
