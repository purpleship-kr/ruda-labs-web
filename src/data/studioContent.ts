import type { Locale } from '@/i18n/config';
import { GAMES, NOTICES, STUDIO_INFO, type GameItem, type NoticeItem } from './studioData';
import { GAME_COPY_EN, NOTICE_COPY_EN, STUDIO_COPY_EN } from './studioData.en';

export interface StudioInfo {
  name: string;
  /** The big English wordmark line, the same in every locale. */
  tagline: string;
  /** One-line introduction in the page's own language. */
  lead: string;
  description: string;
  email: string;
}

export interface StudioContent {
  studio: StudioInfo;
  games: GameItem[];
  notices: NoticeItem[];
}

/* A game or notice added to studioData.ts without English copy stops the build
   here, instead of shipping a half-Korean /en page. */
function copyFor<T>(copy: Record<string, T>, kind: string, id: string): T {
  const found = copy[id];
  if (!found) throw new Error(`studioData.en.ts: no English copy for ${kind} '${id}'`);
  return found;
}

const CONTENT: Record<Locale, StudioContent> = {
  ko: {
    studio: {
      name: STUDIO_INFO.name,
      tagline: STUDIO_INFO.tagline,
      lead: STUDIO_INFO.koreanTagline,
      description: STUDIO_INFO.description,
      email: STUDIO_INFO.email,
    },
    games: GAMES,
    notices: NOTICES,
  },
  en: {
    studio: {
      name: STUDIO_INFO.name,
      tagline: STUDIO_INFO.tagline,
      email: STUDIO_INFO.email,
      ...STUDIO_COPY_EN,
    },
    games: GAMES.map((game) => ({
      ...game,
      title: game.enTitle,
      ...copyFor(GAME_COPY_EN, 'game', game.id),
    })),
    notices: NOTICES.map((notice) => ({
      ...notice,
      ...copyFor(NOTICE_COPY_EN, 'notice', notice.id),
    })),
  },
};

export function getStudioContent(locale: Locale): StudioContent {
  return CONTENT[locale];
}
