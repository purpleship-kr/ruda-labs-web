import type { GameStatus, NoticeCategory } from '@/data/studioData';
import type { Locale } from './config';

/* Every label, button and sentence of the homepage and the privacy page chrome
   that is not game or notice data. Korean is the source; `Messages` is its
   shape, so a key missing from another locale fails the type check. */
const ko = {
  nav: {
    label: '주요 메뉴',
    games: '게임',
    notices: '퀘스트 보드',
    about: '스튜디오',
    contact: '연락처',
  },
  languageSwitch: '언어 선택',
  close: '닫기',
  all: '전체',
  status: {
    prototype: '프로토타입',
    'in-dev': '개발 중',
    released: '출시됨',
  } as Record<GameStatus, string>,
  category: {
    notice: '공지사항',
    patch: '패치노트',
    devlog: '개발노트',
  } as Record<NoticeCategory, string>,
  hero: {
    imageAlt: '나무 책상 위 미니어처 마을, 헤드폰을 쓰고 누운 카피바라와 붓을 든 고슴도치',
    cheerButton: '유자 하나 놓기',
    cheerLabel: (count: number) => `유자로 응원하기, 현재 ${count}개`,
    cheerMessage: (count: number) => {
      if (count === 0) return '유자 버튼으로 개발진 응원하기';
      if (count < 5) return `유자 +${count}, 따끈한 온천 준비 중!`;
      if (count < 15) return `유자 +${count}, 카피바라가 기뻐합니다!`;
      return `유자 +${count}, 전설의 유자 마스터!`;
    },
  },
  games: {
    heading: '루다랩스 게임 라인업',
    filterLabel: '개발 단계로 거르기',
    openBox: '상자 열어보기',
    playOnWeb: '웹에서 플레이',
    artAlt: (title: string) => `${title} 일러스트`,
    videoLabel: (title: string) => `${title} 플레이 영상`,
    specs: {
      stage: '단계',
      version: '버전',
      genre: '장르',
      platform: '기종',
      release: '출시',
    },
  },
  notices: {
    heading: '퀘스트 보드',
    intro: '주요 공지와 업데이트 패치노트를 이곳에 붙입니다.',
    filterLabel: '소식 종류로 거르기',
    pinned: ' (고정)',
  },
  craft: {
    heading: '루다랩스가 게임을 만드는 방식',
    steps: [
      {
        imageAlt: '붓을 들고 웃는 고슴도치',
        title: '손끝에 남는 작은 반응',
        body: '과일이 톡 합쳐지는 순간, 카피바라가 슬쩍 고개를 돌리는 순간. 누를 때마다 기분 좋은 움직임과 소리가 돌아오도록 작은 반응부터 다듬습니다.',
      },
      {
        imageAlt: '절벽 위에 층층이 쌓인 문파 전각',
        title: '한 판 더 하고 싶은 고민',
        body: '어떤 제자를 키울지, 오늘 번 돈을 어디에 쓸지. 규칙은 금방 익히되 선택은 매번 달라지도록, 오래 즐겨도 질리지 않는 균형을 찾아갑니다.',
      },
      {
        imageAlt: '불 켜진 호텔 창가에 비친 투숙객의 그림자',
        title: '머물수록 궁금해지는 세계',
        body: '불 켜진 창문 하나, 단골손님의 한마디에도 이야기를 숨겨둡니다. 플레이어가 직접 발견하는 즐거움을 남기고, 들려주신 의견으로 세계를 함께 키워갑니다.',
      },
    ],
  },
  footer: {
    contact: '버그 제보와 협업 문의는 메일로 보내주세요.',
    privacy: '개인정보 처리방침',
  },
  privacy: {
    lead: '개인정보 처리방침 · Privacy Policy',
    footerContact: '개인정보에 관한 문의는 메일로 보내주세요.',
    home: '홈으로',
  },
};

export type Messages = typeof ko;

const en: Messages = {
  nav: {
    label: 'Main menu',
    games: 'Games',
    notices: 'Quest Board',
    about: 'Studio',
    contact: 'Contact',
  },
  languageSwitch: 'Language',
  close: 'Close',
  all: 'All',
  status: {
    prototype: 'Prototype',
    'in-dev': 'In development',
    released: 'Released',
  },
  category: {
    notice: 'Notice',
    patch: 'Patch notes',
    devlog: 'Devlog',
  },
  hero: {
    imageAlt:
      'A miniature town on a wooden desk, with a capybara lying down in headphones and a hedgehog holding a paintbrush',
    cheerButton: 'Drop a yuzu',
    cheerLabel: (count: number) => `Cheer with a yuzu, ${count} so far`,
    cheerMessage: (count: number) => {
      if (count === 0) return 'Tap the yuzu to cheer the team on';
      if (count < 5) return `Yuzu +${count}, the hot spring is warming up!`;
      if (count < 15) return `Yuzu +${count}, the capybara is delighted!`;
      return `Yuzu +${count}, legendary yuzu master!`;
    },
  },
  games: {
    heading: 'The RudaLabs game lineup',
    filterLabel: 'Filter by development stage',
    openBox: 'Open the box',
    playOnWeb: 'Play on the web',
    artAlt: (title: string) => `${title} artwork`,
    videoLabel: (title: string) => `${title} gameplay video`,
    specs: {
      stage: 'Stage',
      version: 'Version',
      genre: 'Genre',
      platform: 'Platform',
      release: 'Release',
    },
  },
  notices: {
    heading: 'Quest Board',
    intro: 'Announcements and patch notes get pinned up here.',
    filterLabel: 'Filter by type of news',
    pinned: ' (Pinned)',
  },
  craft: {
    heading: 'How RudaLabs makes games',
    steps: [
      {
        imageAlt: 'A smiling hedgehog holding a paintbrush',
        title: 'Small reactions you can feel',
        body: 'The pop when two fruits merge, the moment a capybara quietly turns its head. We start by polishing the smallest reactions, so every tap answers with motion and sound that feel good.',
      },
      {
        imageAlt: 'Sect pavilions stacked in tiers on a cliff',
        title: 'Choices worth one more round',
        body: 'Which disciple to train, where to spend what you earned today. Rules you pick up in minutes, choices that play out differently every time: we look for the balance that stays fresh for a long while.',
      },
      {
        imageAlt: 'The silhouette of a guest in a lit hotel window',
        title: 'Worlds that get more curious the longer you stay',
        body: 'We hide a story behind a single lit window or a passing remark from a regular. We leave the joy of discovery to the player, and grow each world together with the feedback you send us.',
      },
    ],
  },
  footer: {
    contact: 'Send bug reports and partnership inquiries by email.',
    privacy: 'Privacy Policy',
  },
  privacy: {
    lead: 'Privacy Policy',
    footerContact: 'Send questions about privacy by email.',
    home: 'Back to home',
  },
};

export const MESSAGES: Record<Locale, Messages> = { ko, en };
