/* Source of truth for /dashboard. Edit here when a version ships or a project
   is added; the page itself holds no project data. */

export type WipTier = 'main' | 'polish' | 'parking';

export interface ReleaseProject {
  id: string;
  name: string;
  repo: string;
  tier: WipTier;
  platform: 'android' | 'web';
  /** Android application ID; absent for web-only projects. */
  bundleId?: string;
  liveUrl: string;
  githubUrl: string;
  monetization?: string;
  version?: string;
  /** Development status worth flagging on the board, e.g. a paused project. */
  status?: string;
  /** Single-line next concrete action synced with root PROJECTS.md. */
  nextAction: string;
}

export interface InfraProject {
  id: string;
  name: string;
  repo: string;
  category: string;
  role: string;
  nextAction: string;
  githubUrl: string;
}

export const WIP_TIERS: Record<WipTier, { label: string; rule: string }> = {
  main: { label: 'Main', rule: '이번 주 핵심 개발 집중 (1~2개)' },
  polish: { label: 'Polish', rule: '스토어 메타데이터·AdMob/IAP·배포 마무리 (순차)' },
  parking: { label: 'Parking', rule: '유지보수 또는 잠시 동결' },
};

export interface PatchNote {
  projectId: string;
  version: string;
  title: string;
  changes: string[];
}

const GITHUB_OWNER = 'purpleship-kr';

function project(
  p: Omit<ReleaseProject, 'githubUrl'>,
): ReleaseProject {
  return { ...p, githubUrl: `https://github.com/${GITHUB_OWNER}/${p.repo}` };
}

export const RELEASE_PROJECTS: ReleaseProject[] = [
  project({
    id: 'sky-tower',
    name: 'Skyward Tower (잼못타 3D)',
    repo: 'sky-tower-godot',
    tier: 'main',
    platform: 'android',
    bundleId: 'co.leolee.skytower',
    liveUrl: 'https://sky-tower-two.vercel.app',
    monetization: '하이브리드 (AdMob + H5 + Play Billing IAP)',
    version: 'v2.0.0',
    status: '상용화 빌드 완료 · check.sh 13단계 통과',
    nextAction: 'Play Console 등록 및 AAB 업로드 (GitHub Private 푸시 완료)',
  }),
  project({
    id: 'capybara-crush',
    name: 'Capybara Crush',
    repo: 'capybara-drop-godot',
    tier: 'polish',
    platform: 'android',
    bundleId: 'com.rudalabs.capybaradrop',
    liveUrl: 'https://capybara-drop.vercel.app',
    monetization: 'AdMob (실 ID) + IAP 5종',
    version: 'v1.0.0',
    status: '웹 배포 완료 · Play Console 등록 대기',
    nextAction: 'Play Console 앱 등록 및 AAB 업로드',
  }),
  project({
    id: 'capybara-snackbar',
    name: 'Capybara Snack Bar',
    repo: 'capybara-snackbar-godot',
    tier: 'polish',
    platform: 'android',
    bundleId: 'com.rudalabs.capybarasnackbar',
    liveUrl: 'https://capybara-snackbar.vercel.app',
    monetization: '하이브리드 (AdMob + IAP)',
    version: 'v1.0.0',
    status: '웹 배포 완료 · Android 프리셋 준비',
    nextAction: 'Play Console 스토어 메타데이터 등록 및 AAB 업로드',
  }),
  project({
    id: 'paris-hotel',
    name: 'Suspicious Paris Hotel',
    repo: 'paris-hotel-godot',
    tier: 'polish',
    platform: 'android',
    bundleId: 'com.rudalabs.parishotel',
    liveUrl: 'https://paris-hotel-pi.vercel.app',
    monetization: '하이브리드 (AdMob + IAP)',
    version: 'v1.0.0',
    status: '웹 배포 완료 · Android 프리셋 준비',
    nextAction: 'Play Console 스토어 메타데이터 등록 및 AAB 업로드',
  }),
  project({
    id: 'capybara-town',
    name: 'Capybara Town',
    repo: 'capybara-town-godot',
    tier: 'polish',
    platform: 'android',
    bundleId: 'com.rudalabs.capybaratown',
    liveUrl: 'https://capybara-town.vercel.app',
    monetization: 'Kids IAP unlock_all + Parental Gate',
    version: 'v1.0.0',
    status: '웹 배포 완료 · Android 프리셋 준비',
    nextAction: 'Play Console 키즈(가족 정책) 등록 및 AAB 업로드',
  }),
  project({
    id: 'hedgehog-town',
    name: 'Hedgehog Town',
    repo: 'hedgehog-town-godot',
    tier: 'polish',
    platform: 'android',
    bundleId: 'com.rudalabs.hedgehogtown',
    liveUrl: 'https://hedgehog-town.vercel.app',
    monetization: 'Kids IAP unlock_all + Parental Gate',
    version: 'v1.0.0',
    status: '웹 배포 완료 · Android 프리셋 준비',
    nextAction: 'Play Console 키즈(가족 정책) 등록 및 AAB 업로드',
  }),
  project({
    id: 'jemmotta-2d',
    name: '잼못타 2D (잼못타 타워)',
    repo: 'jemmotta-godot',
    tier: 'parking',
    platform: 'web',
    liveUrl: 'https://jemmotta-godot.vercel.app',
    version: 'v1.0.0',
    status: '웹 출시 완료',
    nextAction: '미커밋 변경 확인 후 유지보수 모드 유지',
  }),
  project({
    id: 'murim-manager',
    name: 'Murim Manager',
    repo: 'murim-manager',
    tier: 'parking',
    platform: 'web',
    liveUrl: 'https://murim.leolee.co',
    version: 'v0.8.5-beta',
    status: '개발 일시정지 (Paused)',
    nextAction: '재개 시 murim-manager/TODO.md Phase 2~3 이어서 진행',
  }),
];

export const INFRA_PROJECTS: InfraProject[] = [
  {
    id: 'ruda-labs-web',
    name: 'RudaLabs Web',
    repo: 'ruda-labs-web',
    category: '웹 포털 / 대시보드',
    role: '공식 홈페이지, 패치노트, /dashboard 릴리스 보드 (Single Source of Truth)',
    nextAction: '게임 출시·버전 업 시 releaseData.ts·studioData.ts·루트 PROJECTS.md 동시 갱신',
    githubUrl: `https://github.com/${GITHUB_OWNER}/ruda-labs-web`,
  },
  {
    id: 'town-template-godot',
    name: 'Town Template',
    repo: 'town-template-godot',
    category: '공통 게임 템플릿',
    role: '타운 계열 공통 베이스 (check.sh, build_web.sh, i18n, vertex_image.mjs, new_town.sh)',
    nextAction: 'Godot 4.8 Web CJK 폴백 폰트 패치를 템플릿에 역반영',
    githubUrl: `https://github.com/${GITHUB_OWNER}/town-template-godot`,
  },
];

/* Ticked by hand on the dashboard and kept in the browser (localStorage).
   Web-only projects have no store release, so they skip it. */
export const RELEASE_CHECKLIST = [
  { id: 'admob', label: 'AdMob IDs', hint: '테스트 ID 대신 실제 앱·광고 단위 ID' },
  { id: 'store-metadata', label: 'Store Metadata', hint: '제목, 설명, 스크린샷, 등급' },
  { id: 'android-preset', label: 'Android Preset', hint: 'export preset, 키스토어, 버전 코드' },
  { id: 'play-console', label: 'Play Console', hint: 'AAB 업로드, 데이터 보안, 심사 제출' },
] as const;

/* Newest first per project. Add an entry whenever a build ships. */
export const PATCH_NOTES: PatchNote[] = [
  {
    projectId: 'sky-tower',
    version: 'v2.0.0',
    title: '3D 노을 타워 풀 리뉴얼 & 상용화 빌드',
    changes: [
      '3D 테마 타워 3종(노을·오로라·폭풍) + 무한 하늘 탑 + 데일리 미션 구현',
      '고스트 레이서, 플로우 콤보, 점프 트레일 상점 및 스마트 3/4 카메라 적용',
      'Godot 4.8 업그레이드, 6단계 바람 밸런스 완화, 스토어 에셋 60장+트레일러 완성',
      '하이브리드 유료화(광고 + Play Billing IAP), Vertex AI 아이콘, Android 프리셋 구성',
      'check.sh 13단계 통과, GitHub Private 저장소 푸시 완료',
    ],
  },
  {
    projectId: 'capybara-crush',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: [
      'AdMob 실 ID 적용 및 인앱결제(IAP) 5종 구성',
      '쫀득한 손맛(Squash & Stretch) 연출, 도전과제 24종 추가',
      'Vertex AI 로고·아이콘 적용',
      'check.sh 통과, 웹 빌드 Vercel 배포 완료 (Play Console 등록 대기)',
    ],
  },
  {
    projectId: 'capybara-snackbar',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: [
      '하이브리드 유료화(광고 + 인앱결제) 구성',
      '도전과제 54종, Lv.150 및 후반 업그레이드 추가',
      'Vertex AI 아이콘 적용, Android 프리셋 구성',
      'check.sh 통과, 웹 빌드 Vercel 배포 완료',
    ],
  },
  {
    projectId: 'paris-hotel',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: [
      '하이브리드 유료화(광고 + 인앱결제) 구성',
      '도전과제 45종, 마스터 나이트 8~10 추가',
      'Vertex AI 아이콘 적용, Android 프리셋 구성',
      'check.sh 통과, 웹 빌드 Vercel 배포 완료',
    ],
  },
  {
    projectId: 'capybara-town',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: [
      '키즈 앱: 광고 없이 unlock_all 인앱결제 하나만 제공, Parental Gate 적용',
      '트로피 30종, 스티커 60종 추가',
      'Vertex AI 아이콘 적용, Android 프리셋 구성',
      'check.sh 통과, 웹 빌드 Vercel 배포 완료',
    ],
  },
  {
    projectId: 'hedgehog-town',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: [
      '키즈 앱: 광고 없이 unlock_all 인앱결제 하나만 제공, Parental Gate 적용',
      '트로피 30종, 스티커 60종 추가',
      'Vertex AI 아이콘 적용, Android 프리셋 구성',
      'check.sh 통과, 웹 빌드 Vercel 배포 완료',
    ],
  },
];
