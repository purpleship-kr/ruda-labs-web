export type GameStatus = 'released' | 'in-dev' | 'prototype';

export interface GameItem {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  platform: string[];
  status: GameStatus;
  version: string;
  releaseDate: string;
  image: string;
  video?: string;
  accentColor: string;
  description: string;
  highlights: string[];
}

export type NoticeCategory = 'notice' | 'patch' | 'devlog';

export interface NoticeItem {
  id: string;
  category: NoticeCategory;
  title: string;
  gameTag?: string;
  date: string;
  version?: string;
  pinned?: boolean;
  summary: string;
  details: string[];
}

export const STUDIO_INFO = {
  name: 'RudaLabs',
  tagline: 'Cozy Worlds, Clever Systems',
  koreanTagline: '작지만 오래 남는 세계를 만드는 인디 게임 스튜디오',
  description:
    '루다랩스(RudaLabs)는 따뜻한 감성의 타운 시뮬레이션부터 깊이 있는 무림 경영 전략까지, 손끝에서 살아 숨 쉬는 인디 게임을 만듭니다.',
  email: 'support@rudalabs.com',
};

export const GAMES: GameItem[] = [
  {
    id: 'capybara-drop',
    title: 'Capybara Drop',
    subtitle: '유자향 가득한 물리 퍼즐 드롭',
    genre: 'Cozy Physics Puzzle',
    platform: ['Web', 'Mobile'],
    status: 'released',
    version: 'v1.2.4',
    releaseDate: '2026.11',
    image: '/images/game-capybara-drop.jpg',
    video: '/videos/capybara-drop.mp4',
    accentColor: '#E58E26',
    description:
      '귀여운 카피바라와 과일들을 떨어뜨려 합치는 힐링 물리 퍼즐. 콤보가 터질 때마다 온천과 유자 소품이 하나씩 채워집니다.',
    highlights: [
      '말랑하게 구르고 합쳐지는 부드러운 물리 손맛',
      '주간 챌린지 & 글로벌 하이스코어 보드',
      '모바일·웹 크로스 플레이 지원',
    ],
  },
  {
    id: 'capybara-snackbar',
    title: 'Capybara Snack Bar',
    subtitle: '동물 손님들로 북적이는 심야 스낵바',
    genre: 'Cozy Tycoon',
    platform: ['Web', 'Mobile'],
    status: 'released',
    version: 'v1.1.0',
    releaseDate: '2026.12',
    image: '/images/game-capybara.jpg',
    video: '/videos/capybara-snackbar.mp4',
    accentColor: '#3B7A57',
    description:
      '작은 나무 포장마차에서 시작해 마을 최고의 스낵바로 키워나가는 타이쿤. 레시피를 조합하고 카피바라 셰프들을 고용하세요.',
    highlights: [
      '30종 이상의 수제 간식 레시피 & 업그레이드',
      '시간대별 손님 AI와 단골 스토리 이벤트',
      '오프라인 수익 및 클라우드 세이브 지원',
    ],
  },
  {
    id: 'murim-manager',
    title: 'Murim Manager',
    subtitle: '문파를 경영하고 제자를 육성하는 무림 시뮬레이션',
    genre: 'Strategy / Sect Sim',
    platform: ['Web', 'PC'],
    status: 'in-dev',
    version: 'v0.8.5-beta',
    releaseDate: '2027 Q1',
    image: '/images/game-murim.jpg',
    accentColor: '#C0392B',
    description:
      '몰락한 소문파의 장문인이 되어 제자를 영입하고, 무공을 전수하며, 강호의 세력 다툼 속에서 살아남는 전략 경영 RPG입니다.',
    highlights: [
      '상성·내공·초식이 맞물리는 턴제 비무 시스템',
      '문파 건물 배치 및 자원 생산 파이프라인',
      '매 시즌 변화하는 강호 정세와 랜덤 기연',
    ],
  },
  {
    id: 'paris-hotel',
    title: 'Suspicious Paris Hotel',
    subtitle: '황혼녘 파리, 수상한 투숙객들의 비밀',
    genre: 'Cozy Mystery Sim',
    platform: ['Web', 'PC'],
    status: 'in-dev',
    version: 'v0.6.2',
    releaseDate: '2027 Q2',
    image: '/images/game-paris.jpg',
    video: '/videos/paris-hotel.mp4',
    accentColor: '#5B4B8A',
    description:
      '파리의 작은 부티크 호텔을 운영하며 매일 밤 벌어지는 기묘한 사건의 단서를 모으는 코지 미스터리 경영 게임입니다.',
    highlights: [
      '투숙객 대화 기록 및 단서 보드 추리 시스템',
      '객실 인테리어 커스터마이징',
      '멀티 엔딩 분기 스토리',
    ],
  },
  {
    id: 'capybara-town',
    title: 'Capybara Town',
    subtitle: '카피바라들과 함께 꾸미는 작은 마을',
    genre: 'Town Builder',
    platform: ['Web', 'Mobile'],
    status: 'in-dev',
    version: 'v0.5.0',
    releaseDate: '2027 Q2',
    image: '/images/game-capybara-town.jpg',
    video: '/videos/capybara-town.mp4',
    accentColor: '#D48C46',
    description:
      '나만의 타운을 자유롭게 배치하고, 카피바라 주민들의 하루를 관찰하는 샌드박스 타운 시뮬레이션입니다.',
    highlights: [
      'YSort 기반 2.5D 깊이감 있는 마을 배치',
      '날씨·계절 변화에 반응하는 주민 행동',
      '옷 갈아입히기 & 표정 커스터마이징',
    ],
  },
  {
    id: 'hedgehog-town',
    title: 'Hedgehog Town',
    subtitle: '고슴도치 우체부의 숲속 마을 이야기',
    genre: 'Cozy Exploration',
    platform: ['Web'],
    status: 'prototype',
    version: 'v0.3.1',
    releaseDate: '2027 TBA',
    image: '/images/game-hedgehog-town.jpg',
    accentColor: '#6E7F56',
    description:
      '숲속 고슴도치 마을에서 편지를 배달하고 이웃들의 작은 부탁을 해결하며 숨겨진 수집품을 모으는 어드벤처입니다.',
    highlights: [
      '손그림풍 숲속 타일맵과 아기자기한 인터랙션',
      '도감 수집 및 마을 축제 미니게임',
    ],
  },
  {
    id: 'jemmotta-tower',
    title: '잼못타 타워',
    subtitle: '끝없이 오르는 손맛 가득한 타워 액션',
    genre: 'Arcade / Tower',
    platform: ['Web'],
    status: 'prototype',
    version: 'v0.2.0',
    releaseDate: '2027 TBA',
    image: '/images/game-jemmotta.jpg',
    accentColor: '#D9534F',
    description:
      '짧은 시간 안에 집중해서 즐길 수 있는 아케이드 타워 등반 게임. 정밀한 점프와 기믹 돌파가 핵심입니다.',
    highlights: [
      '즉각적인 리트라이와 스피드런 타이머',
      '층별 고유 함정 및 보스 기믹',
    ],
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'notice-studio-open',
    category: 'notice',
    title: '루다랩스(RudaLabs) 공식 홈페이지 & 패치노트 허브 오픈',
    date: '2027.01.01',
    pinned: true,
    summary:
      '루다랩스의 모든 출시작과 개발 중인 프로젝트 소식을 한곳에서 확인할 수 있는 공식 스튜디오 허브가 문을 열었습니다.',
    details: [
      '출시 게임(Capybara Drop, Capybara Snack Bar) 및 개발 중인 타이틀의 최신 버전을 한눈에 확인할 수 있습니다.',
      '앞으로 모든 주요 공지사항, 정기 패치노트, 개발자 노트(Devlog)가 이 퀘스트 보드를 통해 발행됩니다.',
      '버그 제보 및 협업 문의는 하단 Contact 섹션의 이메일을 이용해 주세요.',
    ],
  },
  {
    id: 'patch-capybara-drop-124',
    category: 'patch',
    title: 'Capybara Drop v1.2.4 — 터치 판정 개선 및 파티클 최적화',
    gameTag: 'Capybara Drop',
    version: 'v1.2.4',
    date: '2026.12.28',
    summary:
      '모바일 터치 드롭 판정 개선, 콤보 이펙트 최적화 및 오프라인 폴백 화면 안정화 패치입니다.',
    details: [
      '[개선] 연속 머지(Merge) 시 프레임 드랍이 발생하던 파티클 풀링 구조를 최적화했습니다.',
      '[수정] 특정 해상도에서 다음 과일 미리보기 UI가 겹치던 현상을 수정했습니다.',
      '[안정화] 네트워크 오프라인 상태에서도 로컬 최고 점수가 안전하게 보존되도록 개선했습니다.',
    ],
  },
  {
    id: 'patch-murim-085',
    category: 'patch',
    title: 'Murim Manager v0.8.5-beta — 비무 상성 리밸런싱 및 연맹 의뢰 추가',
    gameTag: 'Murim Manager',
    version: 'v0.8.5-beta',
    date: '2026.12.22',
    summary:
      '무림 매니저 비무(전투) 상성 공식 리밸런싱 및 신규 문파 임무 12종이 추가되었습니다.',
    details: [
      '[밸런스] 외공·내공·경공 상성 계수를 1.25x에서 1.35x로 조정해 전략적 조합의 체감을 높였습니다.',
      '[신규] 장문인 레벨 5 이상에서 해금되는 정파/사파 연맹 의뢰 12종을 추가했습니다.',
      '[UI] 제자 상세 정보창에서 현재 장착 중인 심법 시너지를 바로 확인할 수 있습니다.',
    ],
  },
  {
    id: 'devlog-paris-hotel',
    category: 'devlog',
    title: 'Suspicious Paris Hotel 개발노트 #3 — 황혼빛과 추리 보드',
    gameTag: 'Suspicious Paris Hotel',
    date: '2026.12.15',
    summary:
      '파리의 황혼빛과 추리 보드: Suspicious Paris Hotel 아트 & 시스템 개발기',
    details: [
      '단순한 호텔 경영을 넘어, 투숙객의 작은 소지품과 대화의 모순을 찾아내는 추리 보드 프로토타입을 완성했습니다.',
      'Godot 4.4의 라이팅 셰이더를 활용해 시간대별로 변하는 파리 거리의 분위기를 구현했습니다.',
    ],
  },
  {
    id: 'patch-snackbar-110',
    category: 'patch',
    title: 'Capybara Snack Bar v1.1.0 — 겨울 시즌 유자차 & 군고구마 업데이트',
    gameTag: 'Capybara Snack Bar',
    version: 'v1.1.0',
    date: '2026.12.05',
    summary:
      '겨울 시즌 유자차 & 군고구마 레시피 업데이트 및 단골 손님 이벤트 추가',
    details: [
      '[신규] 겨울 한정 메뉴 5종(유자차, 군고구마, 붕어빵 등)이 추가되었습니다.',
      '[개선] 카피바라 셰프들의 이동 경로(Pathfinding)가 겹치지 않도록 개선했습니다.',
    ],
  },
];
