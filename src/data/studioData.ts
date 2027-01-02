export type GameStatus = 'released' | 'in-dev' | 'prototype';

export interface GameItem {
  id: string;
  title: string;
  /** Global store title: shown as the title on the English pages. */
  enTitle: string;
  subtitle: string;
  genre: string;
  platform: string[];
  status: GameStatus;
  version: string;
  releaseDate: string;
  image: string;
  /** Square app icon in /public/icons (1024×1024). */
  icon?: string;
  /** Where the web build is played. */
  url?: string;
  video?: string;
  /** Set when the clip is a portrait phone capture (886×1920). */
  portraitVideo?: boolean;
  accentColor: string;
  description: string;
  highlights: string[];
}

export type NoticeCategory = 'notice' | 'patch' | 'devlog';

export interface NoticeItem {
  id: string;
  category: NoticeCategory;
  title: string;
  /** `id` of the game this is about. Ids never change, titles get translated. */
  gameId?: string;
  date: string;
  version?: string;
  pinned?: boolean;
  summary: string;
  details: string[];
}

/* Korean is the default locale and lives in this file. The English copy is in
   studioData.en.ts, keyed by the same ids; pages read either one through
   getStudioContent() in studioContent.ts. */

/** The translatable part of a game; everything else is shared by all locales. */
export type GameCopy = Pick<GameItem, 'subtitle' | 'genre' | 'description' | 'highlights'>;

/** The translatable part of a notice. */
export type NoticeCopy = Pick<NoticeItem, 'title' | 'summary' | 'details'>;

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
    id: 'capybara-crush',
    title: '카피바라 크러시',
    enTitle: 'Capybara Crush',
    subtitle: '유자향 가득한 물리 퍼즐 드롭',
    genre: 'Cozy Physics Puzzle',
    platform: ['Mobile'],
    status: 'released',
    version: 'v1.2.4',
    releaseDate: '2026.11',
    image: '/images/game-capybara-drop.jpg',
    icon: '/icons/capybara-crush.png',
    url: 'https://capybara-crush.leolee.co',
    video: '/videos/capybara-drop.mp4',
    portraitVideo: true,
    accentColor: '#E58E26',
    description:
      '톡 떨어뜨리면 통통 튀고, 데굴데굴 굴러가 같은 친구를 만나면 퐁! 카피바라와 과일을 합치는 힐링 퍼즐입니다. 빗나간 줄 알았던 과일이 슬쩍 굴러가 연쇄 콤보를 터뜨리는 순간, 온천에는 유자와 소품이 하나씩 늘어납니다.',
    highlights: [
      '통통 튀고 말랑하게 눌리다 퐁 합쳐지는 손맛',
      '계산한 한 수와 뜻밖의 행운이 함께 만드는 연쇄 콤보',
      '“딱 한 판만 더”를 부르는 주간 챌린지와 글로벌 순위표',
      '모바일로 언제든 가볍게 즐기는 말랑한 한 판',
    ],
  },
  {
    id: 'capybara-snackbar',
    title: '카피바라 스낵바',
    enTitle: 'Capybara Snack Bar',
    subtitle: '동물 손님들로 북적이는 심야 스낵바',
    genre: 'Cozy Tycoon',
    platform: ['Mobile'],
    status: 'released',
    version: 'v1.1.0',
    releaseDate: '2026.12',
    image: '/images/game-capybara.jpg',
    icon: '/icons/capybara-snackbar.png',
    url: 'https://capybara-snackbar.leolee.co',
    video: '/videos/capybara-snackbar.mp4',
    portraitVideo: true,
    accentColor: '#3B7A57',
    description:
      '작은 나무 포장마차에 불이 켜지면 배고픈 동물 손님들이 하나둘 모여듭니다. 한 입 먹고 눈이 동그래지는 손님, 접시가 비어도 자리를 뜨지 않는 단골까지. 레시피를 조합하고 느긋한 카피바라 셰프들과 손발을 맞춰 마을 최고의 스낵바로 키워보세요.',
    highlights: [
      '30종이 넘는 수제 간식, 손님 입맛을 맞히는 레시피 조합',
      '시간대마다 바뀌는 손님들의 엉뚱한 반응과 단골 이야기',
      '자리를 비운 사이에도 셰프들이 차곡차곡 모아두는 수익',
      '어디서든 이어서 장사하는 클라우드 세이브',
    ],
  },
  {
    id: 'murim-manager',
    title: '무림 매니저',
    enTitle: 'Murim Manager',
    subtitle: '문파를 경영하고 제자를 육성하는 무림 시뮬레이션',
    genre: 'Strategy / Sect Sim',
    platform: ['Mobile'],
    status: 'in-dev',
    version: 'v0.8.5-beta',
    releaseDate: '2027 Q1',
    image: '/images/game-murim.jpg',
    url: 'https://murim.leolee.co',
    accentColor: '#C0392B',
    description:
      '남은 것은 낡은 현판과 제자 몇 명뿐. 몰락한 소문파의 장문인이 되어 인재를 찾고 무공을 전수하며 강호에 다시 이름을 알리세요. 비무장에서는 상대의 다음 초식을 읽는 쪽이 이깁니다. 지금 몰아칠지, 내공을 아끼며 한 수 기다릴지 결정은 당신의 몫입니다.',
    highlights: [
      '상성·내공·초식을 읽고 허를 찌르는 턴제 비무 심리전',
      '부족한 살림으로 수련과 건물 중 무엇을 먼저 챙길지 고민하는 문파 경영',
      '서툰 제자가 문파의 기둥으로 자라는 육성의 보람',
      '시즌마다 뒤바뀌는 강호 정세와 예고 없이 찾아오는 기연',
    ],
  },
  {
    id: 'paris-hotel',
    title: '수상한 파리 호텔',
    enTitle: 'Paris Hotel',
    subtitle: '황혼녘 파리, 수상한 투숙객들의 비밀',
    genre: 'Cozy Mystery Sim',
    platform: ['Mobile'],
    status: 'in-dev',
    version: 'v0.6.2',
    releaseDate: '2027 Q2',
    image: '/images/game-paris.jpg',
    icon: '/icons/paris-hotel.png',
    url: 'https://paris-hotel.leolee.co',
    video: '/videos/paris-hotel.mp4',
    accentColor: '#5B4B8A',
    description:
      '황혼이 내리면 파리의 작은 호텔에 수상한 손님들이 체크인합니다. 낮에는 다정한 지배인, 밤에는 호기심 많은 탐정이 되어 보세요. 어제와 달라진 말 한마디, 가방과 어울리지 않는 소지품 하나가 간밤의 기묘한 사건을 푸는 열쇠가 됩니다.',
    highlights: [
      '대화 속 모순과 단서를 이어 “아하!”에 닿는 추리 보드',
      '친절한 미소 뒤에 비밀 하나씩을 숨긴 투숙객들',
      '사건 사이에 숨을 고르며 취향대로 꾸미는 객실',
      '누구를 믿었는지에 따라 달라지는 여러 갈래의 결말',
    ],
  },
  {
    id: 'capybara-town',
    title: '카피바라 타운',
    enTitle: 'Capybara Town',
    subtitle: '카피바라들과 함께 꾸미는 작은 마을',
    genre: 'Town Builder',
    platform: ['Mobile'],
    status: 'in-dev',
    version: 'v0.5.0',
    releaseDate: '2027 Q2',
    image: '/images/game-capybara-town.jpg',
    icon: '/icons/capybara-town.png',
    url: 'https://capybara-town.leolee.co',
    video: '/videos/capybara-town.mp4',
    accentColor: '#D48C46',
    description:
      '집 한 채를 놓고, 나무 한 그루를 심고, 잠시 지켜보세요. 카피바라 주민들이 내가 꾸민 길을 따라 느릿느릿 하루를 시작합니다. 정답도 재촉도 없이, 마음 가는 대로 꾸미고 주민들의 엉뚱한 일상을 구경하는 마을 만들기 게임입니다.',
    highlights: [
      '집 뒤 골목까지 아기자기하게 채우는 자유로운 마을 꾸미기',
      '날씨와 계절이 바뀔 때마다 달라지는 주민들의 하루',
      '옷과 표정을 골라 만드는 세상에 하나뿐인 카피바라',
    ],
  },
  {
    id: 'hedgehog-town',
    title: '고슴도치 타운',
    enTitle: 'Hedgehog Town',
    subtitle: '고슴도치 우체부의 숲속 마을 이야기',
    genre: 'Cozy Exploration',
    platform: ['Mobile'],
    status: 'prototype',
    version: 'v0.3.1',
    releaseDate: '2027 TBA',
    image: '/images/game-hedgehog-town.jpg',
    icon: '/icons/hedgehog-town.png',
    url: 'https://hedgehog-town.leolee.co',
    accentColor: '#65754E',
    description:
      '가방에 편지를 가득 담은 고슴도치 우체부가 숲길을 나섭니다. 문을 두드리면 반가운 인사와 함께 작은 부탁이 따라오고, 지름길인 줄 알았던 샛길에는 숨겨진 수집품이 기다립니다. 배달보다 딴짓이 더 즐거워지는 숲속 탐험입니다.',
    highlights: [
      '건드려보고 싶은 것으로 가득한 손그림풍 숲속 마을',
      '편지 한 통에서 시작되는 이웃들의 작은 부탁과 사연',
      '샛길을 기웃거릴수록 채워지는 수집 도감',
      '마을이 들썩이는 축제 미니게임',
    ],
  },
  {
    id: 'jemmotta-tower',
    title: '잼못타 타워',
    enTitle: 'Skyward Tower',
    subtitle: '노을 구름 위 이끼 낀 돌탑을 오르는 3D 타워 점프 액션',
    genre: '3D Tower Platformer',
    platform: ['Mobile', 'Web'],
    status: 'released',
    version: 'v2.0.0',
    releaseDate: '2027.01',
    image: '/images/game-jemmotta.jpg',
    icon: '/icons/sky-tower.png',
    url: 'https://sky-tower.leolee.co',
    video: '/videos/jemmotta-tower.mp4',
    accentColor: '#C94440',
    description:
      '붉은 망토를 두른 모험가가 노을 구름 위로 솟은 고대 돌탑을 오릅니다. 회전 스위퍼, 무너지는 다리, 상승 기류를 넘어 정상을 향해 뛰어오르세요. 내 최고 기록 고스트와 나란히 달리며 한 번의 실수도 없이 콤보를 이어가는 3D 타워 등반 액션입니다.',
    highlights: [
      '노을 돌탑 · 별빛 오로라 첨탑 · 황금 폭풍 유적 3종 테마 & 무한 하늘 탑',
      '내 최고 기록 고스트 레이서, 노폴 플로우 콤보 & 고수용 지름길',
      '나선형 타워에 맞춘 스마트 3/4 자동 카메라와 공중 착지 가이드 링',
      '망토·모자·점프 트레일 커스터마이징과 데일리 챌린지 미션',
    ],
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'release-jemmotta-200',
    category: 'patch',
    title: '잼못타 타워 v2.0.0 — 3D 노을 타워 풀 리뉴얼!',
    gameId: 'jemmotta-tower',
    version: 'v2.0.0',
    date: '2027.01.02',
    pinned: true,
    summary:
      '2D 프로토타입에서 풀 3D 노을 하늘 타워로 완전히 새롭게 태어났습니다. 테마 타워 3종, 무한 하늘 탑, 고스트 레이서와 스마트 3/4 카메라를 지금 바로 만나보세요.',
    details: [
      '[신규] 노을 돌탑 · 별빛 오로라 첨탑 · 황금 폭풍 유적 3종 테마 타워와 무한 하늘 탑(Endless)을 추가했습니다.',
      '[신규] 내 최고 기록 고스트 레이서, 노폴 플로우 콤보, 고수용 지름길 및 망토·점프 트레일 상점을 구현했습니다.',
      '[개선] 나선형 타워에 최적화된 3/4 자동 추적 카메라, 공중 착지 가이드 링, 6단계 바람 물리 밸런싱을 적용했습니다.',
      '[최적화] WebGL 0-히치 배칭 렌더링과 Godot 4.8 업그레이드로 웹·모바일 모두 매끄러운 60fps 플레이를 지원합니다.',
    ],
  },
  {
    id: 'notice-studio-open',
    category: 'notice',
    title: '루다랩스(RudaLabs) 공식 홈페이지 & 패치노트 허브 오픈',
    date: '2027.01.01',
    pinned: true,
    summary:
      '루다랩스의 모든 출시작과 개발 중인 프로젝트 소식을 한곳에서 확인할 수 있는 공식 스튜디오 허브가 문을 열었습니다.',
    details: [
      '출시 게임(Capybara Crush, Capybara Snack Bar) 및 개발 중인 타이틀의 최신 버전을 한눈에 확인할 수 있습니다.',
      '앞으로 모든 주요 공지사항, 정기 패치노트, 개발자 노트(Devlog)가 이 퀘스트 보드를 통해 발행됩니다.',
      '버그 제보 및 협업 문의는 하단 연락처 섹션의 이메일을 이용해 주세요.',
    ],
  },
  {
    id: 'patch-capybara-crush-124',
    category: 'patch',
    title: '카피바라 크러시 v1.2.4 — 더 정확하게 톡, 더 시원하게 퐁!',
    gameId: 'capybara-crush',
    version: 'v1.2.4',
    date: '2026.12.28',
    summary:
      '“분명 거기에 놓았는데!” 하는 아쉬움을 덜도록 모바일 터치 드롭을 다듬고, 콤보가 이어지는 순간을 더 매끄럽게 만들었습니다.',
    details: [
      '[개선] 손끝으로 겨눈 자리에 과일이 톡 떨어지도록 모바일 터치 판정을 다듬었습니다. 좁은 틈을 노리는 한 수도 더 믿고 던져보세요.',
      '[개선] 과일이 줄줄이 합쳐질 때 화면이 버벅이던 문제를 줄였습니다. 퐁, 퐁, 퐁 이어지는 연쇄 콤보의 리듬을 끊김 없이 즐길 수 있습니다.',
      '[수정] 일부 화면 크기에서 다음 과일 미리보기가 겹치던 문제를 고쳤습니다. 이제 다음 한 수까지 느긋하게 계획해 보세요.',
      '[안정화] 인터넷이 끊겨도 최고 점수가 기기에 안전하게 남습니다. 지하철에서 세운 인생 기록도 걱정 없습니다.',
    ],
  },
  {
    id: 'patch-murim-085',
    category: 'patch',
    title: '무림 매니저 v0.8.5-beta — 한 수 앞을 읽는 비무, 연맹의 은밀한 의뢰',
    gameId: 'murim-manager',
    version: 'v0.8.5-beta',
    date: '2026.12.22',
    summary:
      '힘이 센 제자만 내보내면 이기던 비무는 이제 그만! 상대를 읽는 재미를 키우고, 정파와 사파가 보내온 의뢰 12종을 더했습니다.',
    details: [
      '[밸런스] 외공·내공·경공의 상성 배율을 1.25배에서 1.35배로 높였습니다. 열세인 제자도 상대의 수를 제대로 읽으면 판을 뒤집을 수 있습니다.',
      '[신규] 장문인 레벨 5가 되면 정파와 사파 연맹의 의뢰 12종이 열립니다. 명분을 따를지 실리를 챙길지, 장문인의 고민이 깊어집니다.',
      '[UI] 제자 정보창에서 장착한 심법의 시너지를 바로 볼 수 있습니다. 비무 직전, 비장의 조합을 마지막으로 점검해 보세요.',
    ],
  },
  {
    id: 'devlog-paris-hotel',
    category: 'devlog',
    title: '수상한 파리 호텔 개발노트 #3 — 수상한 손님은 황혼에 체크인한다',
    gameId: 'paris-hotel',
    date: '2026.12.15',
    summary:
      '모두가 조금씩 수상한 호텔에서 진짜 단서를 알아보는 재미는 어디에서 올까요? 추리 보드와 파리의 황혼에 담은 고민을 들려드립니다.',
    details: [
      '“파리는 처음이에요.” 그렇게 말한 손님의 가방에서 낡은 파리 지하철표가 나온다면? 저희가 만들고 싶은 순간은 바로 이런 작은 어긋남입니다.',
      '이번에 완성한 추리 보드 프로토타입에서는 투숙객의 소지품과 대화를 나란히 놓고 모순을 찾아냅니다. 정답을 알려주기보다, 흩어진 단서가 이어지며 스스로 “아하!” 하고 무릎을 치는 재미를 먼저 생각했습니다.',
      '창밖의 파리도 시간에 따라 표정을 바꿉니다. 포근한 노을이 내려앉고 창문에 불이 하나둘 켜지면, 낮에는 평범했던 손님도 어쩐지 수상해 보입니다.',
      '무섭기보다는 궁금해서 잠 못 드는 밤. 따뜻한 차 한 잔을 곁에 두고 풀고 싶은 미스터리를 목표로 다듬고 있습니다.',
    ],
  },
  {
    id: 'patch-snackbar-110',
    category: 'patch',
    title: '카피바라 스낵바 v1.1.0 — 호호 불어 먹는 겨울 간식 개시!',
    gameId: 'capybara-snackbar',
    version: 'v1.1.0',
    date: '2026.12.05',
    summary:
      '찬바람이 불면 스낵바가 더 북적입니다. 유자차와 군고구마를 비롯한 겨울 메뉴, 그리고 단골손님들의 새로운 이야기를 준비했습니다.',
    details: [
      '[신규] 유자차, 군고구마, 붕어빵 등 겨울 한정 메뉴 5종을 시작합니다. 꽁꽁 언 손님들의 마음까지 사르르 녹여보세요.',
      '[신규] 단골손님 이벤트를 추가했습니다. 늘 먹던 간식을 내어주다 보면 그동안 몰랐던 속사정을 듣게 될지도 모릅니다.',
      '[개선] 좁은 주방에서 길이 겹치던 카피바라 셰프들이 이제 서로 비켜 다닙니다. 느긋한 표정은 그대로, 서빙은 한결 매끄러워졌습니다.',
    ],
  },
];
