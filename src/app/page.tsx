'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Gasoek_One } from 'next/font/google';
import { X } from 'lucide-react';
import {
  GAMES,
  NOTICES,
  STUDIO_INFO,
  type GameItem,
  type GameStatus,
  type NoticeCategory,
  type NoticeItem,
} from '@/data/studioData';

const gasoek = Gasoek_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gasoek',
});

const STATUS: Record<GameStatus, { label: string; stage: number }> = {
  prototype: { label: '프로토타입', stage: 1 },
  'in-dev': { label: '개발 중', stage: 2 },
  released: { label: '출시됨', stage: 3 },
};

const CATEGORY: Record<NoticeCategory, string> = {
  notice: '공지사항',
  patch: '패치노트',
  devlog: '개발노트',
};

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

/* Where each cheered yuzu lands in hero-studio.jpg, as % of the picture:
   three balanced on the capybara's head, the rest piled on the desk. */
const YUZU_SLOTS: [x: number, y: number][] = [
  [37.4, 40], [37.1, 33.9], [37.6, 27.8],
  [24.5, 75.4], [28.8, 77.2], [33.1, 78.9], [37.4, 80.4], [41.7, 81.7], [46, 82.8],
  [26.7, 70.2], [31, 71.9], [35.3, 73.5], [39.6, 74.9], [43.9, 76.1],
  [33.1, 66.8],
];

function yuzuMessage(count: number) {
  if (count === 0) return '유자 버튼으로 개발진 응원하기';
  if (count < 5) return `유자 +${count}, 따끈한 온천 준비 중!`;
  if (count < 15) return `유자 +${count}, 카피바라가 기뻐합니다!`;
  return `유자 +${count}, 전설의 유자 마스터!`;
}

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

/* "[수정] ..." lines carry their own label; pull it out into a column. */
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

function Art({ game, sizes }: { game: GameItem; sizes: string }) {
  const crop = CROPS[game.id] ?? DEFAULT_CROP;
  return (
    <Image
      src={game.image}
      alt={`${game.title} 일러스트`}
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
        <i key={n} data-on={n <= STATUS[status].stage} />
      ))}
    </span>
  );
}

function GameSpecs({ game }: { game: GameItem }) {
  return (
    <dl className="specs">
      <div>
        <dt>단계</dt>
        <dd>
          <Stage status={game.status} /> {STATUS[game.status].label}
        </dd>
      </div>
      <div>
        <dt>버전</dt>
        <dd>{game.version}</dd>
      </div>
      <div>
        <dt>장르</dt>
        <dd>{game.genre}</dd>
      </div>
      <div>
        <dt>기종</dt>
        <dd>{game.platform.join(', ')}</dd>
      </div>
      <div>
        <dt>출시</dt>
        <dd>{game.releaseDate}</dd>
      </div>
    </dl>
  );
}

function Modal({
  labelledBy,
  className,
  style,
  onClose,
  children,
}: {
  labelledBy: string;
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
        <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">
          <X size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export default function HomePage() {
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
    <div className={`site ${gasoek.variable}`} id="top">
      <header className="bar">
        <a href="#top" className="wordmark">
          {STUDIO_INFO.name}
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#games">게임</a>
          <a href="#notices">퀘스트 보드</a>
          <a href="#about">스튜디오</a>
          <a href="#contact">연락처</a>
        </nav>
        <button
          type="button"
          className="counter"
          onClick={cheer}
          aria-label={`유자로 응원하기, 현재 ${yuzuCount}개`}
        >
          <Yuzu />
          <span>{yuzuCount}</span>
        </button>
      </header>

      <main>
        <section className="hero">
          <h1 lang="en">
            {STUDIO_INFO.tagline.split(', ').map((part, i, all) => (
              <span key={part}>
                {part}
                {i < all.length - 1 ? ', ' : ''}
              </span>
            ))}
          </h1>

          <div className="hero-text">
            <p className="hero-lead">{STUDIO_INFO.koreanTagline}</p>
            <p>{STUDIO_INFO.description}</p>
            <div className="cheer">
              <p aria-live="polite">{yuzuMessage(yuzuCount)}</p>
              <button type="button" className="key" onClick={cheer}>
                <Yuzu />
                유자 하나 놓기
              </button>
            </div>
          </div>

          <div className="diorama">
            <Image
              src="/images/hero-studio.jpg"
              alt="나무 책상 위 미니어처 마을, 헤드폰을 쓰고 누운 카피바라와 붓을 든 고슴도치"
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
            <h2>루다랩스 게임 라인업</h2>
            <div className="tabs" role="group" aria-label="개발 단계로 거르기">
              {GAME_FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={gameFilter === id}
                  onClick={() => setGameFilter(id)}
                >
                  {id === 'all' ? '전체' : STATUS[id].label}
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
                        <Art game={game} sizes="(min-width: 900px) 70vw, 130vw" />
                      </div>
                      <div className="cover-info">
                        <AppIcon game={game} size={72} />
                        <h3>{game.title}</h3>
                        <p>{game.subtitle}</p>
                        <GameSpecs game={game} />
                        <button type="button" className="key" onClick={() => setSelectedGame(game)}>
                          상자 열어보기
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
            <h2>퀘스트 보드</h2>
            <p>주요 공지와 업데이트 패치노트를 이곳에 붙입니다.</p>
            <div className="menu" role="group" aria-label="소식 종류로 거르기">
              {NOTICE_FILTERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={noticeFilter === id}
                  onClick={() => setNoticeFilter(id)}
                >
                  <Yuzu className="cursor" />
                  {id === 'all' ? '전체' : CATEGORY[id]}
                </button>
              ))}
            </div>
          </div>

          <ul className="log">
            {notices.map((notice) => {
              const { lead, headline } = splitTitle(notice.title);
              const game = GAMES.find((g) => g.title === notice.gameTag);
              return (
                <li key={notice.id} data-pinned={notice.pinned}>
                  <button type="button" onClick={() => setSelectedNotice(notice)}>
                    <span className="log-meta">
                      <time dateTime={notice.date.replaceAll('.', '-')}>{notice.date}</time>
                      <span>
                        {CATEGORY[notice.category]}
                        {notice.pinned && ' (고정)'}
                      </span>
                    </span>
                    <span className="log-text">
                      {lead && <span className="log-lead">{lead}</span>}
                      <strong>{headline}</strong>
                      <span>{notice.summary}</span>
                    </span>
                    {game && (
                      <span className="log-art" aria-hidden="true">
                        <Art game={game} sizes="260px" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="about" className="craft">
          <h2>루다랩스가 게임을 만드는 방식</h2>
          <div className="craft-steps">
            <article>
              <div className="craft-art">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="붓을 들고 웃는 고슴도치"
                  fill
                  sizes="(min-width: 900px) 80vw, 200vw"
                  style={{ objectFit: 'cover', objectPosition: '64% 50%', transform: 'scale(1.9)', transformOrigin: '52% 64%' }}
                />
              </div>
              <h3>손끝에 남는 작은 반응</h3>
              <p>
                과일이 톡 합쳐지는 순간, 카피바라가 슬쩍 고개를 돌리는 순간. 누를 때마다 기분 좋은
                움직임과 소리가 돌아오도록 작은 반응부터 다듬습니다.
              </p>
            </article>
            <article>
              <div className="craft-art">
                <Image
                  src="/images/game-murim.jpg"
                  alt="절벽 위에 층층이 쌓인 문파 전각"
                  fill
                  sizes="(min-width: 900px) 60vw, 180vw"
                  style={{ objectFit: 'cover', objectPosition: '82% 50%', transform: 'scale(1.3)', transformOrigin: '50% 40%' }}
                />
              </div>
              <h3>한 판 더 하고 싶은 고민</h3>
              <p>
                어떤 제자를 키울지, 오늘 번 돈을 어디에 쓸지. 규칙은 금방 익히되 선택은 매번
                달라지도록, 오래 즐겨도 질리지 않는 균형을 찾아갑니다.
              </p>
            </article>
            <article>
              <div className="craft-art">
                <Image
                  src="/images/game-paris.jpg"
                  alt="불 켜진 호텔 창가에 비친 투숙객의 그림자"
                  fill
                  sizes="(min-width: 900px) 90vw, 260vw"
                  style={{ objectFit: 'cover', objectPosition: '50% 50%', transform: 'scale(2.6)', transformOrigin: '50% 51%' }}
                />
              </div>
              <h3>머물수록 궁금해지는 세계</h3>
              <p>
                불 켜진 창문 하나, 단골손님의 한마디에도 이야기를 숨겨둡니다. 플레이어가 직접
                발견하는 즐거움을 남기고, 들려주신 의견으로 세계를 함께 키워갑니다.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="foot">
        <p>버그 제보와 협업 문의는 메일로 보내주세요.</p>
        <a className="foot-mail" href={`mailto:${STUDIO_INFO.email}`}>
          {STUDIO_INFO.email}
        </a>
        <div className="foot-end">
          <span>© 2027 {STUDIO_INFO.name}</span>
          <Link href="/privacy">개인정보 처리방침</Link>
        </div>
      </footer>

      {selectedGame && (
        <Modal
          className="modal-game"
          labelledBy="game-title"
          style={accentVars(selectedGame)}
          onClose={() => setSelectedGame(null)}
        >
          <div className="modal-art" data-portrait={selectedGame.portraitVideo}>
            {selectedGame.video ? (
              // Some clips are portrait phone captures, so fit them whole instead of cropping.
              <video
                src={selectedGame.video}
                poster={selectedGame.image}
                aria-label={`${selectedGame.title} 플레이 영상`}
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
                alt={`${selectedGame.title} 일러스트`}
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
              <GameSpecs game={selectedGame} />
              {selectedGame.url && (
                <a className="key play" href={selectedGame.url} target="_blank" rel="noreferrer">
                  웹에서 플레이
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
          onClose={() => setSelectedNotice(null)}
        >
          <p className="sheet-meta">
            <span>{CATEGORY[selectedNotice.category]}</span>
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
