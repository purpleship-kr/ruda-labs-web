/* Source of truth for /dashboard. Edit here when a version ships or a project
   is added; the page itself holds no project data. */

export interface ReleaseProject {
  id: string;
  name: string;
  repo: string;
  platform: 'android' | 'web';
  /** Android application ID; absent for web-only projects. */
  bundleId?: string;
  liveUrl: string;
  githubUrl: string;
  monetization?: string;
  version?: string;
}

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
    id: 'capybara-crush',
    name: 'Capybara Crush',
    repo: 'capybara-drop-godot',
    platform: 'android',
    bundleId: 'com.rudalabs.capybaradrop',
    liveUrl: 'https://capybara-drop.vercel.app',
    monetization: 'AdMob + IAP',
    version: 'v1.0.0',
  }),
  project({
    id: 'capybara-snackbar',
    name: 'Capybara Snackbar',
    repo: 'capybara-snackbar-godot',
    platform: 'android',
    bundleId: 'com.rudalabs.capybarasnackbar',
    liveUrl: 'https://capybara-snackbar.vercel.app',
    monetization: 'AdMob + IAP',
    version: 'v1.0.0',
  }),
  project({
    id: 'paris-hotel',
    name: 'Paris Hotel',
    repo: 'paris-hotel-godot',
    platform: 'android',
    bundleId: 'com.rudalabs.parishotel',
    liveUrl: 'https://paris-hotel-pi.vercel.app',
    monetization: 'AdMob + IAP',
    version: 'v1.0.0',
  }),
  project({
    id: 'capybara-town',
    name: 'Capybara Town',
    repo: 'capybara-town-godot',
    platform: 'android',
    bundleId: 'com.rudalabs.capybaratown',
    liveUrl: 'https://capybara-town.vercel.app',
    monetization: 'Kids IAP unlock_all',
    version: 'v1.0.0',
  }),
  project({
    id: 'hedgehog-town',
    name: 'Hedgehog Town',
    repo: 'hedgehog-town-godot',
    platform: 'android',
    bundleId: 'com.rudalabs.hedgehogtown',
    liveUrl: 'https://hedgehog-town.vercel.app',
    monetization: 'Kids IAP unlock_all',
    version: 'v1.0.0',
  }),
  project({
    id: 'sky-tower',
    name: 'Skyward Tower (잼못타 타워)',
    repo: 'sky-tower-godot',
    platform: 'android',
    bundleId: 'co.leolee.skytower',
    liveUrl: 'https://sky-tower-two.vercel.app',
    monetization: 'AdMob + H5 + IAP',
    version: 'v2.0.0',
  }),
  project({
    id: 'murim-manager',
    name: 'Murim Manager',
    repo: 'murim-manager',
    platform: 'web',
    liveUrl: 'https://murim.leolee.co',
  }),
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
    ],
  },
  {
    projectId: 'capybara-crush',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: ['AdMob 광고와 인앱결제(IAP) 구성', '웹 빌드 Vercel 배포'],
  },
  {
    projectId: 'capybara-snackbar',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: ['AdMob 광고와 인앱결제(IAP) 구성', '웹 빌드 Vercel 배포'],
  },
  {
    projectId: 'paris-hotel',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: ['AdMob 광고와 인앱결제(IAP) 구성', '웹 빌드 Vercel 배포'],
  },
  {
    projectId: 'capybara-town',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: ['키즈 앱: 광고 없이 unlock_all 인앱결제 하나만 제공', '웹 빌드 Vercel 배포'],
  },
  {
    projectId: 'hedgehog-town',
    version: 'v1.0.0',
    title: '첫 릴리스 빌드',
    changes: ['키즈 앱: 광고 없이 unlock_all 인앱결제 하나만 제공', '웹 빌드 Vercel 배포'],
  },
];
