'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Gasoek_One } from 'next/font/google';
import { X } from 'lucide-react';
import { getStudioContent } from '@/data/studioContent';
import type { GameItem, GameStatus, NoticeItem } from '@/data/studioData';
import { ROUTES, type Locale } from '@/i18n/config';
import { MESSAGES, type Messages } from '@/i18n/messages';
import { LanguageSwitch } from './LanguageSwitch';

const gasoek = Gasoek_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gasoek',
});

/* How many of the three stage pips are lit. */
const STAGE: Record<GameStatus, number> = { prototype: 1, 'in-dev': 2, released: 3 };

const GAME_FILTERS = ['all', 'released', 'in-dev', 'prototype'] as const;
const NOTICE_FILTERS = ['all', 'notice', 'patch', 'devlog'] as const;

type GameFilter = (typeof GAME_FILTERS)[number];
type NoticeFilter = (typeof NOTICE_FILTERS)[number];

/* Several games share one illustration, so each box frames its own detail. */
const CROPS: Record<string, { position: string; zoom: number; origin: string }> = {
  'capybara-crush': { position: '65% 50%', zoom: 1, origin: '50% 50%' },
  'capybara-snackbar': { position: '57% 50%', zoom: 1.2, origin: '50% 50%' },
  'capybara-town': { position: '12% 50%', zoom: 1.1, origin: '40% 100%' },
  'murim-manager': { position: '14% 50%', zoom: 1, origin: '50% 50%' },
  'paris-hotel': { position: '50% 50%', zoom: 1, origin: '50% 50%' },
  'hedgehog-town': { position: '68% 50%', zoom: 1.4, origin: '45% 72%' },
  'jemmotta-tower': { position: '50% 50%', zoom: 1.35, origin: '50% 100%' },
};
const DEFAULT_CROP = { position: '50% 50%', zoom: 1, origin: '50% 50%' };

/* Pictures for the three "how we make games" steps, in the order of
   craft.steps in the messages. */
const CRAFT_ART: { src: string; sizes: string; crop: CSSProperties }[] = [
  {
    src: '/images/hero-studio.jpg',
    sizes: '(min-width: 900px) 80vw, 200vw',
    crop: { objectPosition: '64% 50%', transform: 'scale(1.9)', transformOrigin: '52% 64%' },
  },
  {
    src: '/images/game-murim.jpg',
    sizes: '(min-width: 900px) 60vw, 180vw',
    crop: { objectPosition: '82% 50%', transform: 'scale(1.3)', transformOrigin: '50% 40%' },
  },
  {
    src: '/images/game-paris.jpg',
    sizes: '(min-width: 900px) 90vw, 260vw',
    crop: { objectPosition: '50% 50%', transform: 'scale(2.6)', transformOrigin: '50% 51%' },
  },
];

/* Where each cheered yuzu lands in hero-studio.jpg, as % of the picture:
   three balanced on the capybara's head, the rest piled on the desk. */
const YUZU_SLOTS: [x: number, y: number][] = [
  [37.4, 40], [37.1, 33.9], [37.6, 27.8],
  [24.5, 75.4], [28.8, 77.2], [33.1, 78.9], [37.4, 80.4], [41.7, 81.7], [46, 82.8],
  [26.7, 70.2], [31, 71.9], [35.3, 73.5], [39.6, 74.9], [43.9, 76.1],
  [33.1, 66.8],
];

/* White or ink, whichever stays readable on a game's accent colour. */
function inkOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? '#14231c' : '#ffffff';
}

function accentVars(game: GameItem) {
  return {
    '--accent': game.accentColor,
    '--on-accent': inkOn(game.accentColor),
  } as CSSProperties;
}

/* "Game v1.0 — what changed" reads better as a small line over a headline. */
function splitTitle(title: string) {
  const [lead, ...rest] = title.split(' — ');
  return rest.length ? { lead, headline: rest.join(' — ') } : { lead: null, headline: title };
}

/* "[수정] ..." / "[Fixed] ..." lines carry their own label; pull it out into a column. */
function splitDetail(line: string) {
  const match = line.match(/^\[(.+?)\]\s*(.+)$/);
  return match ? { tag: match[1], text: match[2] } : { tag: null, text: line };
}

function Yuzu({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 8c4-1 8 .4 11 3.400 3.400 3.200 5 7.600 4.300 12.300C34.300 31.500 28 37 20 37S5.700 31.500 4.700 23.700C4 19 5.600 14.600 9 11.400 12 8.400 16 7 20 8Z"
        fill="#f6a623"
      />
      <path
        d="M31 11.400c3.400 3.200 5 7.600 4.300 12.300C34.300 31.500 28 37 20 37c-5.500 0-10.200-2.600-12.900-6.800C19 33.500 30.500 27 31 11.400Z"
        fill="#dd7f12"
      />
      <path d="M20 10c-.6-3 .2-5.400 2-7" fill="none" stroke="#14231c" strokeWidth="2" strokeLinecap="round" />
      <path d="M21.500 6.500C25 2 30 2 33.500 4.500 30.500 8.800 25.500 9.500 21.500 6.500Z" fill="#2f6a4c" />
      <g fill="#dd7f12">
        <circle cx="13" cy="18" r="1" />
        <circle cx="18" cy="23" r="1" />
        <circle cx="11.500" cy="25" r="1" />
        <circle cx="20" cy="15.500" r="1" />
      </g>
    </svg>
  );
}

function Art({ game, sizes, t }: { game: GameItem; sizes: string; t: Messages }) {
  const crop = CROPS[game.id] ?? DEFAULT_CROP;
  return (
    <Image
      src={game.image}
      alt={t.games.artAlt(game.title)}
      fill
      sizes={sizes}
      style={{
        objectFit: 'cover',
        objectPosition: crop.position,
        transform: `scale(${crop.zoom})`,
        transformOrigin: crop.origin,
      }}
    />
  );
}

function AppIcon({ game, size }: { game: GameItem; size: number }) {
  if (!game.icon) return null;
  // Decorative: the title always sits right next to it.
  return <Image className="app-icon" src={game.icon} alt="" width={size} height={size} />;
}

function Stage({ status }: { status: GameStatus }) {
  return (
    <span className="stage" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <i key={n} data-on={n <= STAGE[status]} />
      ))}
    </span>
  );
}

function GameSpecs({ game, t }: { game: GameItem; t: Messages }) {
  const label = t.games.specs;
  return (
    <dl className="specs">
      <div>
        <dt>{label.stage}</dt>
        <dd>
          <Stage status={game.status} /> {t.status[game.status]}
        </dd>
      </div>
      <div>
        <dt>{label.version}</dt>
        <dd>{game.version}</dd>
      </div>
      <div>
        <dt>{label.genre}</dt>
        <dd>{game.genre}</dd>
      </div>
      <div>
        <dt>{label.platform}</dt>
        <dd>{game.platform.join(', ')}</dd>
      </div>
      <div>
        <dt>{label.release}</dt>
        <dd>{game.releaseDate}</dd>
      </div>
    </dl>
  );
}

function Modal({
  labelledBy,
  closeLabel,
  className,
  style,
  onClose,
  children,
}: {
  labelledBy: string;
  closeLabel: string;
  className: string;
  style?: CSSProperties;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // Closing before removal hands focus back to the control that opened it.
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      style={style}
      aria-labelledby={labelledBy}
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="modal-body">
        <button type="button" className="modal-close" onClick={onClose} aria-label={closeLabel}>
          <X size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = MESSAGES[locale];
  const { studio, games: GAMES, notices: NOTICES } = getStudioContent(locale);

  const [gameFilter, setGameFilter] = useState<GameFilter>('all');
  const [noticeFilter, setNoticeFilter] = useState<NoticeFilter>('all');
  const [openBoxId, setOpenBoxId] = useState(GAMES[0].id);
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [yuzuCount, setYuzuCount] = useState(0);

  const games = GAMES.filter((g) => gameFilter === 'all' || g.status === gameFilter);
  const notices = NOTICES.filter((n) => noticeFilter === 'all' || n.category === noticeFilter);
  const openBox = games.find((g) => g.id === openBoxId) ?? games[0];
  const cheer = () => setYuzuCount((c) => c + 1);

  const noticeTitle = selectedNotice && splitTitle(selectedNotice.title);

  return (
    <div className={`site ${gasoek.variable}`} id="top" lang={locale}>
      <header className="bar">
        <a href="#top" className="wordmark">
          {studio.name}
        </a>
        <nav aria-label={t.nav.label}>
          <a href="#games">{t.nav.games}</a>
          <a href="#notices">{t.nav.notices}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <LanguageSwitch page="home" locale={locale} />
        <button
          type="button"
          className="counter"
          onClick={cheer}
          aria-label={t.hero.cheerLabel(yuzuCount)}
        >
          <Yuzu />
          <span>{yuzuCount}</span>
        </button>
      </header>

      <main>
        <section className="hero">
          <h1 lang="en">
            {studio.tagline.split(', ').map((part, i, all) => (
              <span key={part}>
                {part}
                {i < all.length - 1 ? ', ' : ''}
              </span>
            ))}
          </h1>

          <div className="hero-text">
            <p className="hero-lead">{studio.lead}</p>
            <p>{studio.description}</p>
            <div className="cheer">
              <p aria-live="polite">{t.hero.cheerMessage(yuzuCount)}</p>
              <button type="button" className="key" onClick={cheer}>
                <Yuzu />
                {t.hero.cheerButton}
              </button>
            </div>
          </div>

          <div className="diorama">
            <Image
              src="/images/hero-studio.jpg"
              alt={t.hero.imageAlt}
              fill
              preload
              sizes="(min-width: 900px) 78vw, 100vw"
            />
            {YUZU_SLOTS.slice(0, yuzuCount).map(([x, y], i) => {
              const last = i === YUZU_SLOTS.length - 1;
              return (
                <span
                  // Once the pile is full, the top yuzu drops again on each cheer.
                  key={last ? `top-${yuzuCount}` : i}
                  className="dropped"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <Yuzu />
                </span>
              );
            })}
          </div>
        </section>

        <section id="games" className="archive">
          <div className="archive-head">
            <h2>{t.games.heading}</h2>
            <div className="tabs" role="group" aria-label={t.games.filterLabel}>
              {GAME_FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={gameFilter === id}
                  onClick={() => setGameFilter(id)}
                >
                  {id === 'all' ? t.all : t.status[id]}
                  <b>{id === 'all' ? GAMES.length : GAMES.filter((g) => g.status === id).length}</b>
                </button>
              ))}
            </div>
          </div>

          <ul className="shelf">
            {games.map((game) => {
              const open = game.id === openBox.id;
              return (
                <li
                  key={game.id}
                  className="box"
                  data-open={open}
                  data-status={game.status}
                  style={accentVars(game)}
                >
                  <button
                    type="button"
                    className="spine"
                    aria-expanded={open}
                    onClick={() => setOpenBoxId(game.id)}
                  >
                    <span className="spine-title">{game.title}</span>
                    <Stage status={game.status} />
                  </button>
                  {open && (
                    <div className="cover">
                      <div className="cover-art">
                        <Art game={game} sizes="(min-width: 900px) 70vw, 130vw" t={t} />
                      </div>
                      <div className="cover-info">
                        <AppIcon game={game} size={72} />
                        <h3>{game.title}</h3>
                        <p>{game.subtitle}</p>
                        <GameSpecs game={game} t={t} />
                        <button type="button" className="key" onClick={() => setSelectedGame(game)}>
                          {t.games.openBox}
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="notices" className="quests">
          <div className="quests-side">
            <h2>{t.notices.heading}</h2>
            <p>{t.notices.intro}</p>
            <div className="menu" role="group" aria-label={t.notices.filterLabel}>
              {NOTICE_FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={noticeFilter === id}
                  onClick={() => setNoticeFilter(id)}
                >
                  <Yuzu className="cursor" />
                  {id === 'all' ? t.all : t.category[id]}
                </button>
              ))}
            </div>
          </div>

          <ul className="log">
            {notices.map((notice) => {
              const { lead, headline } = splitTitle(notice.title);
              const game = GAMES.find((g) => g.id === notice.gameId);
              return (
                <li key={notice.id} data-pinned={notice.pinned}>
                  <button type="button" onClick={() => setSelectedNotice(notice)}>
                    <span className="log-meta">
                      <time dateTime={notice.date.replaceAll('.', '-')}>{notice.date}</time>
                      <span>
                        {t.category[notice.category]}
                        {notice.pinned && t.notices.pinned}
                      </span>
                    </span>
                    <span className="log-text">
                      {lead && <span className="log-lead">{lead}</span>}
                      <strong>{headline}</strong>
                      <span>{notice.summary}</span>
                    </span>
                    {game && (
                      <span className="log-art" aria-hidden="true">
                        <Art game={game} sizes="260px" t={t} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="about" className="craft">
          <h2>{t.craft.heading}</h2>
          <div className="craft-steps">
            {t.craft.steps.map((step, i) => (
              <article key={step.title}>
                <div className="craft-art">
                  <Image
                    src={CRAFT_ART[i].src}
                    alt={step.imageAlt}
                    fill
                    sizes={CRAFT_ART[i].sizes}
                    style={{ objectFit: 'cover', ...CRAFT_ART[i].crop }}
                  />
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="foot">
        <p>{t.footer.contact}</p>
        <a className="foot-mail" href={`mailto:${studio.email}`}>
          {studio.email}
        </a>
        <div className="foot-end">
          <span>© 2027 {studio.name}</span>
          <Link href={ROUTES.privacy[locale]}>{t.footer.privacy}</Link>
        </div>
      </footer>

      {selectedGame && (
        <Modal
          className="modal-game"
          labelledBy="game-title"
          closeLabel={t.close}
          style={accentVars(selectedGame)}
          onClose={() => setSelectedGame(null)}
        >
          <div className="modal-art" data-portrait={selectedGame.portraitVideo}>
            {selectedGame.video ? (
              // Some clips are portrait phone captures, so fit them whole instead of cropping.
              <video
                src={selectedGame.video}
                poster={selectedGame.image}
                aria-label={t.games.videoLabel(selectedGame.title)}
                controls
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#14231c' }}
              />
            ) : (
              <Image
                src={selectedGame.image}
                alt={t.games.artAlt(selectedGame.title)}
                fill
                sizes="(min-width: 900px) 960px, 100vw"
                style={{ objectFit: 'cover' }}
              />
            )}
          </div>
          <div className="modal-title">
            <AppIcon game={selectedGame} size={88} />
            <div>
              <h2 id="game-title">{selectedGame.title}</h2>
              <p>{selectedGame.subtitle}</p>
            </div>
          </div>
          <div className="modal-columns">
            <div>
              <p className="modal-desc">{selectedGame.description}</p>
              <ul className="highlights">
                {selectedGame.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <GameSpecs game={selectedGame} t={t} />
              {selectedGame.url && (
                <a className="key play" href={selectedGame.url} target="_blank" rel="noreferrer">
                  {t.games.playOnWeb}
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}

      {selectedNotice && noticeTitle && (
        <Modal
          className="modal-notice"
          labelledBy="notice-title"
          closeLabel={t.close}
          onClose={() => setSelectedNotice(null)}
        >
          <p className="sheet-meta">
            <span>{t.category[selectedNotice.category]}</span>
            <time dateTime={selectedNotice.date.replaceAll('.', '-')}>{selectedNotice.date}</time>
          </p>
          <h2 id="notice-title">
            {noticeTitle.lead && <span>{noticeTitle.lead}</span>}
            {noticeTitle.headline}
          </h2>
          <p className="modal-desc">{selectedNotice.summary}</p>
          <ul className="changes">
            {selectedNotice.details.map((line) => {
              const { tag, text } = splitDetail(line);
              return (
                <li key={line}>
                  {tag && <b>{tag}</b>}
                  <span>{text}</span>
                </li>
              );
            })}
          </ul>
        </Modal>
      )}
    </div>
  );
}
