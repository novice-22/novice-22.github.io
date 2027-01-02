// ───────────────────────────────────────────────────────────
// 사이트 전체 설정 — 여기만 고치면 블로그 전반에 반영됩니다.
// ───────────────────────────────────────────────────────────

export const SITE = {
  // astro.config.mjs 의 site 와 동일하게 유지
  url: "https://novice-22.com",
  title: "novice-22",
  tagline: "security research log",
  description: "취약점 분석 · 버그바운티 · CTF 기록. 발견한 것들을 글로 남기는 공간.",
  author: "novice-22",
};

// 홈 히어로의 소속 — 바깥 배열의 각 원소가 "한 줄".
// 한 줄 안 항목은 [라벨 : 이름] 형태로 " | " 로 이어짐. role 은 선택(이름 뒤 괄호).
export const AFFILIATIONS = [
  [
    { label: "Company", name: "엔키화이트햇 컨설팅센터 2팀", role: "연구원" },
  ],
  [
    { label: "CTF Team", name: "RubiyaLab" },
    { label: "CTF 소그룹", name: "RubiyaLab Holiday", role: "Group Lead" },
  ],
];

// 사이드바 메뉴
export const NAV = [
  { label: "소개", href: "/about" },
  { label: "홈", href: "/" },
];

// 카테고리 — slug(URL용)와 name(표시용)을 분리.
// 글의 category 값은 name 과 똑같이 적는다.
// "취약점 분석"만 하위 분야(children)로 한 번 더 나뉜다.
// 취약점 분석 글은 노션 "분야" 속성으로 분야를 지정한다.
export const CATEGORIES = [
  {
    slug: "vuln",
    name: "취약점 분석",
    children: [
      { slug: "web", name: "웹" },
      { slug: "iot", name: "IoT/펌웨어" },
      { slug: "aimcp", name: "AI/MCP" },
    ],
  },
  { slug: "report", name: "취약점 제보" },
  { slug: "project", name: "프로젝트" },
  // 주통기 점검 항목 — 노션의 별도 DB("주통기 웹 애플리케이션 21항목")에서 직접 읽어온다.
  { slug: "cii", name: "주요통신기반시설" },
  // 개인 연구·공부 기록 — 노션의 별도 DB("Research")에서 직접 읽어온다.
  // 분야가 늘면 아래 children 에 { slug, name } 한 줄만 추가하면 된다.
  {
    slug: "research",
    name: "Research",
    children: [
      { slug: "mcp", name: "MCP" },
      { slug: "llm", name: "LLM" },
      { slug: "n2sf", name: "N2SF" },
    ],
  },
  // 설치·사용법 실습 기록 — 노션의 별도 DB("Lab")에서 직접 읽어온다.
  // 분야(AI · Tools · Infra · Cloud)는 그 분야 첫 글이 나올 때 children 에 한 줄씩 추가한다.
  {
    slug: "lab",
    name: "Lab",
    children: [
      { slug: "ai", name: "AI" },
      { slug: "infra", name: "Infra" },
      { slug: "cloud", name: "Cloud" },
    ],
  },
  // 일상·회고 글 — 블로그 Pipeline DB의 "카테고리"를 Life 로 지정한다.
  { slug: "life", name: "Life" },
];

// 방문자 카운터 Worker 주소 (Cloudflare Workers)
export const VISITOR_API = "https://visitor-counter.gmemod6602.workers.dev";

// 외부 링크
export const SOCIAL = [
  { label: "GITHUB", href: "https://github.com/novice-22" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/novice22" },
  { label: "DISCORD", href: "https://discord.com/users/443427199585091614" },
  { label: "CTF팀", href: "https://ctftime.org/team/443097" },
  { label: "vuln", href: "https://vuln.novice-22.com" },
  { label: "TAJA", href: "https://taja.novice-22.com" },
  { label: "VOCA", href: "https://voca.novice-22.com" },
  { label: "File", href: "https://file.novice-22.com" },
  { label: "webhook", href: "http://webhook.novice-22.com:3100" },
  { label: "RSS", href: "/rss.xml" },
];

// ───────────────────────────────────────────────────────────
// 소개(About) 페이지 — 아래 틀에 내용만 채우면 됩니다.
// 용도: 이력서가 아니라 "이 블로그 주인이 어떤 사람인지" 정도.
// ───────────────────────────────────────────────────────────
export const ABOUT = {
  heading: "소개",

  // ① 나를 보여주는 소개 — 한 줄에 하나씩, 2~3줄 권장.
  //    사이드바 문구와 겹치지 않게, 좀 더 "사람"이 보이는 문장으로.
  //    예: "취약점을 찾고 분석하는 과정을 좋아합니다."
  lines: [
    "현재는 엔키화이트햇 컨설팅센터 2팀 연구원으로 모의해킹 및 침투 테스트 업무를 하고 있습니다.",
    "RubiyaLab에 속해 있으며, 소그룹인 RubiyaLab Holiday에서 CTF에 참여하고 있고 그룹 리더를 맡고 있습니다. 오픈소스 프로젝트에서 제로데이 취약점을 찾고 있으며, 버그바운티도 같이 진행하고 있습니다. 제일 관심 있는 분야는 LLM 활용입니다.",
  ],

  // ② 관심 분야 태그 — 증명용 스킬이 아니라 "요즘 파는 것" 태그.
  //    자유롭게 추가/삭제.
  skills: ["Web", "IoT/펌웨어", "AI/MCP", "1-day 분석", "버그바운티", "CTF"],

  // ③ 이력 — 이력서 스타일 섹션. 항목이 하나도 없는 섹션은 페이지에 표시되지 않음.
  //    when: 연도/기간(비워도 됨) · name: 이름 · desc: 한 줄 설명(선택)
  //    ▼ 아래 (괄호) 부분을 실제 내용으로 채우세요.
  //   ▼ 섹션 순서 = 페이지 표시 순서.
  resume: [
    {
      label: "CTF",
      items: [
        { when: "2026.08 ~ 현재", name: "RubiyaLab Holiday", desc: "소그룹 · Group Lead", href: "https://ctftime.org/team/443097" },
        { when: "2025.12 ~ 현재", name: "RubiyaLab", desc: "", href: "https://rubiyalab.team/" },
      ],
    },
    // CTF 대회 기록 — CTFtime 기준 상위권만. 최신 대회가 위. 링크는 CTFtime 대회 페이지.
    //   패턴: { when: "#순위", name: "대회명", desc: "", href: "CTFtime 대회 주소" }
    {
      label: "CTF 대회 기록 · 2026",
      items: [
        { when: "#17", name: "GlacierCTF 2026", desc: "", href: "https://ctftime.org/event/3337/" },
        { when: "#24", name: "FortID CTF 2026", desc: "", href: "https://ctftime.org/event/3440/" },
        { when: "#9", name: "WATCHLIST", desc: "", href: "https://ctftime.org/event/3326/" },
        { when: "#18", name: "BrunnerCTF 2026", desc: "", href: "https://ctftime.org/event/3065/" },
      ],
    },
    {
      label: "Wargame",
      items: [
        { when: "webhacking.kr", name: "novice-22 · 랭킹 3위 (6770점, all clear)", desc: "", href: "https://webhacking.kr" },
      ],
    },
    {
      label: "교육 · 수료",
      items: [
        { when: "2026.06", name: "버그헌팅 실습훈련 중급과정 [8차]", desc: "KISA 실전형 사이버훈련장 (Security-Gym)" },
        { when: "2026.03~05", name: "K-Shield Jr. 16기 모의해킹 및 취약점 진단", desc: "" },
      ],
    },
    {
      label: "프로젝트",
      items: [
        {
          when: "2026.07~10",
          name: "KISA 정보보안 취업스터디",
          desc: "Team Lead",
        },
        {
          when: "2026.06~07",
          name: "1-day 취약점 분석 프로젝트",
          desc: "KISA 정보보안 프로젝트 멘토링 · Team Lead",
        },
        {
          when: "2026.03~05",
          name: "IoT 취약점 분석 프로젝트",
          desc: "K-Shield Jr. 16기 모의해킹 및 취약점 진단",
        },
      ],
    },
    {
      label: "수상 · 성과",
      items: [
        {
          when: "2026.09",
          name: "Black Hat Europe 2026 · MSRC 비공개 행사 초청",
          desc: "invite-only researcher celebration",
        },
        {
          when: "2026.09",
          name: "Microsoft MSRC Special Mentions · novice-22",
          desc: "Researcher Recognition Program · FY2027",
          href: "https://msrc.microsoft.com/special-mention",
        },
        {
          when: "2026.08",
          name: "Black Hat USA 2026 · MSRC 비공개 행사 초청",
          desc: "invite-only researcher celebration",
        },
        { when: "2026.05", name: "IoT 취약점 분석 프로젝트", desc: "최우수 프로젝트" },
      ],
    },
    // Microsoft 취약점 제보 — MSRC 접수 건. 링크는 MSRC 업데이트 가이드 권고문.
    //   패턴: { when: "제품명", name: "CVE 번호", desc: "한 줄 비고" }
    {
      label: "취약점 제보 · Microsoft (CVE)",
      items: [
        { when: "ASP.NET Core", name: "CVE-2026-133302", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133302" },
        { when: "ASP.NET Core", name: "CVE-2026-133299", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133299" },
        { when: "ASP.NET Core", name: "CVE-2026-133297", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133297" },
        { when: "ASP.NET Core", name: "CVE-2026-133288", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133288" },
        { when: "Visual Studio Code", name: "CVE-2026-121661", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-121661" },
        { when: "Aspire", name: "CVE-2026-120006", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-120006" },
        { when: "ASP.NET Core", name: "CVE-2026-118741", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118741" },
        { when: ".NET", name: "CVE-2026-114155", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114155" },
        { when: "ASP.NET Core", name: "CVE-2026-114150", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-114150" },
        { when: "Windows (QUIC)", name: "CVE-2026-103577", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-103577" },
        { when: ".NET", name: "CVE-2026-96959", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96959" },
        { when: ".NET", name: "CVE-2026-96225", desc: "", href: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96225" },
      ],
    },
    // AWS 취약점 제보 — AWS Security(CVD) 접수 건. 링크는 AWS 보안 공지(Security Bulletin).
    //   패턴: { when: "제품명", name: "CVE 번호", desc: "한 줄 비고" }
    {
      label: "취약점 제보 · AWS (CVE)",
      items: [
        { when: "mcp-gateway-registry", name: "CVE-2026-100307", desc: "", href: "https://aws.amazon.com/security/security-bulletins/rss/2026-179-aws/" },
        { when: "mcp-gateway-registry", name: "CVE-2026-125926", desc: "", href: "https://aws.amazon.com/security/security-bulletins/rss/2026-180-aws/" },
      ],
    },
    // 오픈소스 취약점 제보 — GitHub 프로젝트 대상. 새 제보는 아래 줄에 계속 추가.
    //   패턴: { when: "대상 프로젝트", name: "CVE 번호(또는 발급 대기)", desc: "CWE 등 비고" }
    {
      label: "취약점 제보 · 오픈소스 (CVE)",
      items: [
        { when: "mcpvault", name: "CVE-2026-57441", desc: "", href: "https://github.com/bitbonsai/mcpvault/security/advisories/GHSA-j99q-93c9-h869" },
        { when: "browse-mcp", name: "CVE-2026-55557", desc: "", href: "https://github.com/That1Drifter/browse-mcp/security/advisories/GHSA-m9mq-7m7q-xc6p" },
        { when: "pdf-reader-mcp", name: "CVE-2026-62264", desc: "", href: "https://github.com/SylphxAI/pdf-reader-mcp/security/advisories/GHSA-q344-5v34-gm84" },
        { when: "mssql-mcp-core", name: "CVE-2026-63129", desc: "", href: "https://github.com/ConnorBritain/mssql-mcp-core/security/advisories/GHSA-2m9m-6cr5-9x25" },
        { when: "nginx-ui", name: "CVE-2026-84316", desc: "", href: "https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-cf23-7qxj-xmhr" },
        { when: "nginx-ui", name: "CVE-2026-84317", desc: "", href: "https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-76pm-mq2q-9gcr" },
        { when: "nginx-ui", name: "CVE-2026-107812", desc: "", href: "https://github.com/0xJacky/nginx-ui/security/advisories/GHSA-662p-52hx-cmh2" },
        { when: "fast-agent", name: "CVE-2026-102610", desc: "", href: "https://github.com/evalstate/fast-agent/security/advisories/GHSA-9vhv-g5hf-m7m7" },
        // 2026-08-20 공개 (CERT/CC 조율). GHSA 가 비공개라 NVD 로 연결.
        { when: "neo", name: "CVE-2026-18482", desc: "", href: "https://nvd.nist.gov/vuln/detail/CVE-2026-18482" },
        { when: "kubeshark", name: "CVE-2026-129236", desc: "", href: "https://github.com/kubeshark/kubeshark/security/advisories/GHSA-8vf2-hxg5-crqh" },
        { when: "kubeshark", name: "CVE-2026-129235", desc: "", href: "https://github.com/kubeshark/kubeshark/security/advisories/GHSA-gj7r-p794-hhq5" },
        { when: "mcphub", name: "CVE-2026-79747", desc: "", href: "https://github.com/samanhappy/mcphub/security/advisories/GHSA-9wx9-prgc-gmjr" },
      ],
    },
    // 버그바운티 — 플랫폼별로 항목이 쌓임.
    //   · 같은 플랫폼(FinderGap 등)에서 리포트가 더 나오면 그 아래 줄만 추가.
    //   · 새 플랫폼(HackerOne 등)이 생기면 when 에 플랫폼명을 넣어 이어서 추가.
    //   패턴: { when: "플랫폼", name: "리포트번호", desc: "상태 · 포인트" }
    {
      label: "버그바운티 · FinderGap",
      items: [
        { when: "FinderGap", name: "FVE-2026-615c-74655", desc: "유효 리포트 · 47 point", href: "https://hacker.findthegap.co.kr/certification/JPlOMpTwPxp6hSxQkqvGx" },
        { when: "FinderGap", name: "FVE-2026-615c-74656", desc: "유효 리포트 · 40 point", href: "https://hacker.findthegap.co.kr/certification/JPlOMpTwPxp6hSxQkqvGx" },
        { when: "FinderGap", name: "FVE-2026-615c-74668", desc: "유효 리포트 · 40 point", href: "https://hacker.findthegap.co.kr/certification/JPlOMpTwPxp6hSxQkqvGx" },
        { when: "FinderGap", name: "FVE-2026-615c-74684", desc: "유효 리포트 · 47 point", href: "https://hacker.findthegap.co.kr/certification/JPlOMpTwPxp6hSxQkqvGx" },
      ],
    },
    // MSRC 버그바운티 — 결과가 확정된 건만 한 줄씩 추가. 비어 있으면 페이지에 안 보임.
    //   패턴: { when: "제품명", name: "Bounty Awarded", desc: "" }
    {
      label: "버그바운티 · MSRC",
      items: [],
    },
    {
      label: "자격증",
      items: [
        { when: "2026", name: "정보보안기사", desc: "필기 합격" },
        { when: "2023.05", name: "정보보안산업기사", desc: "" },
        { when: "2022.07", name: "리눅스마스터 2급", desc: "" },
        { when: "2022.04", name: "네트워크관리사 2급", desc: "" },
      ],
    },
  ],

  // ④ 연락처 — 외부(헤드헌팅 등) 연락 받을 메일.
  contact: "gmemod6602@gmail.com",
};

// 카테고리 헬퍼
export const categoryNameToSlug = (name: string) =>
  CATEGORIES.find((c) => c.name === name)?.slug ?? "etc";

export const categorySlugToName = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;

// 하위 분야를 가진 카테고리 (취약점 분석)
export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);

export const fieldNameToSlug = (catSlug: string, fieldName: string) =>
  getCategory(catSlug)?.children?.find((f) => f.name === fieldName)?.slug ?? "etc";

export const fieldSlugToName = (catSlug: string, fieldSlug: string) =>
  getCategory(catSlug)?.children?.find((f) => f.slug === fieldSlug)?.name ?? fieldSlug;
