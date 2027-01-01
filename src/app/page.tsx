'use client';

import React, { useMemo, useState } from 'react';
import {
  Bell,
  ChevronRight,
  Code2,
  ExternalLink,
  Gamepad2,
  GitBranch,
  Mail,
  Pin,
  ScrollText,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import {
  GAMES,
  GameItem,
  GameStatus,
  NOTICES,
  NoticeCategory,
  NoticeItem,
  STUDIO_INFO,
} from '@/data/studioData';

const STATUS_META: Record<
  GameStatus,
  { label: string; bg: string; text: string }
> = {
  released: {
    label: 'LIVE',
    bg: 'bg-[#3B7A57]',
    text: 'text-white',
  },
  'in-dev': {
    label: 'IN DEV',
    bg: 'bg-[#E58E26]',
    text: 'text-[#1E1B18]',
  },
  prototype: {
    label: 'PROTOTYPE',
    bg: 'bg-[#E8E0D2]',
    text: 'text-[#4A4138]',
  },
};

const NOTICE_META: Record<
  NoticeCategory,
  { label: string; badge: string }
> = {
  notice: {
    label: '공지사항',
    badge: 'bg-[#1E1B18] text-[#FAF6EE]',
  },
  patch: {
    label: '패치노트',
    badge: 'bg-[#3B7A57] text-white',
  },
  devlog: {
    label: '개발노트',
    badge: 'bg-[#E58E26] text-[#1E1B18]',
  },
};

export default function HomePage() {
  const [gameFilter, setGameFilter] = useState<'all' | GameStatus>('all');
  const [noticeFilter, setNoticeFilter] = useState<'all' | NoticeCategory>('all');
  const [selectedGame, setSelectedGame] = useState<GameItem | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [yuzuCount, setYuzuCount] = useState<number>(0);

  const filteredGames = useMemo(() => {
    if (gameFilter === 'all') return GAMES;
    return GAMES.filter((g) => g.status === gameFilter);
  }, [gameFilter]);

  const filteredNotices = useMemo(() => {
    if (noticeFilter === 'all') return NOTICES;
    return NOTICES.filter((n) => n.category === noticeFilter);
  }, [noticeFilter]);

  const yuzuMessage = useMemo(() => {
    if (yuzuCount === 0) return '유자 버튼으로 개발진 응원하기';
    if (yuzuCount < 5) return `유자 +${yuzuCount} · 따끈한 온천 준비 중!`;
    if (yuzuCount < 15) return `유자 +${yuzuCount} · 카피바라가 기뻐합니다!`;
    return `유자 +${yuzuCount} · 전설의 유자 마스터!`;
  }, [yuzuCount]);

  return (
    <div className="min-h-screen studio-grid">
      {/* Top Studio HUD */}
      <header className="sticky top-0 z-40 border-b-2 border-[#2A241E] bg-[#FAF6EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#2A241E] bg-[#E58E26] text-[#1E1B18] shadow-[0_2px_0_#2A241E]">
              <Gamepad2 className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-lg font-bold tracking-tight">
                {STUDIO_INFO.name}
              </span>
              <span className="ml-2 hidden rounded-full border border-[#2A241E]/30 bg-[#EFE7D8] px-2 py-0.5 text-[11px] font-semibold text-[#5A5046] sm:inline-block">
                INDIE STUDIO
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#games" className="hover:text-[#E58E26] transition-colors">
              Games
            </a>
            <a href="#notices" className="hover:text-[#E58E26] transition-colors">
              Quest Board
            </a>
            <a href="#about" className="hover:text-[#E58E26] transition-colors">
              Studio
            </a>
            <a href="#contact" className="hover:text-[#E58E26] transition-colors">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setYuzuCount((c) => c + 1)}
            className="game-btn flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-3 py-1.5 text-xs font-bold"
            aria-label="Cheer RudaLabs with Yuzu"
          >
            <span className="text-base leading-none">🍊</span>
            <span>{yuzuCount}</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#2A241E] bg-[#FFFDF9] px-3 py-1 text-xs font-bold shadow-[0_2px_0_#2A241E]">
                <span className="h-2 w-2 rounded-full bg-[#3B7A57]" />
                <span>SEASON 2027 · 7 PROJECTS IN MOTION</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
                {STUDIO_INFO.tagline}
              </h1>

              <p className="mt-3 text-lg font-bold text-[#B86B11]">
                {STUDIO_INFO.koreanTagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4138]">
                {STUDIO_INFO.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#games"
                  className="game-btn inline-flex items-center gap-2 rounded-xl bg-[#E58E26] px-5 py-3 text-sm font-bold text-[#1E1B18]"
                >
                  <Gamepad2 className="h-4 w-4" />
                  <span>출시 & 개발 게임 보기</span>
                </a>
                <a
                  href="#notices"
                  className="game-btn inline-flex items-center gap-2 rounded-xl bg-[#FFFDF9] px-5 py-3 text-sm font-bold text-[#1E1B18]"
                >
                  <ScrollText className="h-4 w-4" />
                  <span>패치노트 & 공지사항</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="game-card overflow-hidden rounded-2xl p-2">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#2A241E]/20 bg-[#EFE7D8]">
                  <img
                    src="/images/hero-studio.jpg"
                    alt="RudaLabs Indie Game Studio Diorama"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border-2 border-[#2A241E] bg-[#FAF6EE]/95 px-3 py-2 text-xs font-bold backdrop-blur-sm">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#E58E26]" />
                      <span>{yuzuMessage}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setYuzuCount((c) => c + 1)}
                      className="rounded-md border border-[#2A241E] bg-[#E58E26] px-2 py-0.5 text-[11px] font-bold hover:brightness-105"
                    >
                      +1 🍊
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Games Catalog Section */}
        <section id="games" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B86B11]">
                Game Archive
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold tracking-tight">
                루다랩스 게임 라인업
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: `전체 (${GAMES.length})` },
                  {
                    id: 'released',
                    label: `출시됨 (${GAMES.filter((g) => g.status === 'released').length})`,
                  },
                  {
                    id: 'in-dev',
                    label: `개발 중 (${GAMES.filter((g) => g.status === 'in-dev').length})`,
                  },
                  {
                    id: 'prototype',
                    label: `프로토타입 (${GAMES.filter((g) => g.status === 'prototype').length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGameFilter(tab.id)}
                  className={`game-btn rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                    gameFilter === tab.id
                      ? 'bg-[#1E1B18] text-[#FAF6EE]'
                      : 'bg-[#FFFDF9] text-[#1E1B18]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGames.map((game) => {
              const status = STATUS_META[game.status];
              return (
                <article
                  key={game.id}
                  className="game-card flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-video w-full overflow-hidden border-b-2 border-[#2A241E] bg-[#EFE7D8]">
                    <img
                      src={game.image}
                      alt={game.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-md border-2 border-[#2A241E] px-2.5 py-0.5 text-[11px] font-bold shadow-[0_2px_0_#2A241E] ${status.bg} ${status.text}`}
                    >
                      {status.label}
                    </span>
                    <span className="absolute right-3 top-3 rounded-md border border-[#2A241E] bg-[#FAF6EE]/95 px-2 py-0.5 text-[11px] font-bold text-[#1E1B18]">
                      {game.version}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#6B5E52]">
                      <span>{game.genre}</span>
                      <span>{game.releaseDate}</span>
                    </div>

                    <h3 className="font-display mt-1.5 text-xl font-bold">
                      {game.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#4A4138]">
                      {game.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {game.platform.map((p) => (
                        <span
                          key={p}
                          className="rounded-md border border-[#2A241E]/25 bg-[#F5EFE4] px-2 py-0.5 text-[11px] font-bold text-[#4A4138]"
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#E6DEC8]">
                      <button
                        type="button"
                        onClick={() => setSelectedGame(game)}
                        className="flex w-full items-center justify-between text-xs font-bold text-[#1E1B18] hover:text-[#B86B11]"
                      >
                        <span>게임 상세 & 특징 보기</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quest Board: Notices & Patch Notes */}
        <section id="notices" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B86B11]">
                Quest Board
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold tracking-tight">
                주요 공지 & 업데이트 패치노트
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: '전체' },
                  { id: 'notice', label: '공지사항' },
                  { id: 'patch', label: '패치노트' },
                  { id: 'devlog', label: '개발노트' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setNoticeFilter(tab.id)}
                  className={`game-btn rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                    noticeFilter === tab.id
                      ? 'bg-[#1E1B18] text-[#FAF6EE]'
                      : 'bg-[#FFFDF9] text-[#1E1B18]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredNotices.map((notice) => {
              const meta = NOTICE_META[notice.category];
              return (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => setSelectedNotice(notice)}
                  className="game-card flex w-full flex-col items-start justify-between gap-3 rounded-xl p-4 text-left sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {notice.pinned && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#FCE8C8] px-2 py-0.5 text-[11px] font-bold text-[#9A5508]">
                          <Pin className="h-3 w-3" />
                          고정
                        </span>
                      )}
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${meta.badge}`}
                      >
                        {meta.label}
                      </span>
                      {notice.gameTag && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#2A241E]/25 bg-[#F5EFE4] px-2 py-0.5 text-[11px] font-bold text-[#4A4138]">
                          <Tag className="h-3 w-3" />
                          {notice.gameTag}
                          {notice.version ? ` ${notice.version}` : ''}
                        </span>
                      )}
                      <span className="text-xs font-medium text-[#7A6E62]">
                        {notice.date}
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-[#1E1B18]">
                      {notice.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5A5046]">
                      {notice.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#B86B11]">
                    <span>자세히</span>
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Studio Philosophy */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="game-card rounded-2xl bg-[#FFFDF9] p-6 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B86B11]">
              Studio Craft
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
              루다랩스가 게임을 만드는 방식
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border-2 border-[#2A241E]/15 bg-[#FAF6EE] p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#2A241E] bg-[#E58E26]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="font-bold">손에 감기는 코지 감성</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5046]">
                  따뜻한 색감, 아기자기한 캐릭터 애니메이션, 그리고 기분 좋은
                  피드백으로 플레이하는 순간이 편안한 게임을 만듭니다.
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#2A241E]/15 bg-[#FAF6EE] p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#2A241E] bg-[#3B7A57] text-white">
                  <Code2 className="h-5 w-5" />
                </div>
                <h3 className="font-bold">단단한 시스템 설계</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5046]">
                  Godot 4.4와 TypeScript 기반의 깔끔한 아키텍처 위에서, 오래
                  즐겨도 질리지 않는 경제·전투·물리 밸런스를 설계합니다.
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#2A241E]/15 bg-[#FAF6EE] p-5">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#2A241E] bg-[#1E1B18] text-white">
                  <Bell className="h-5 w-5" />
                </div>
                <h3 className="font-bold">투명한 라이브 업데이트</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A5046]">
                  모든 패치노트와 개발자 노트를 퀘스트 보드에 투명하게 공유하며
                  플레이어와 함께 세계를 키워갑니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="mt-10 border-t-2 border-[#2A241E] bg-[#EFE7D8]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-[#B86B11]" />
              <span className="font-display text-lg font-bold">
                {STUDIO_INFO.name}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5A5046]">
              © 2027 RudaLabs. Crafted with care for indie game players.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="game-btn inline-flex items-center gap-2 rounded-lg bg-[#FFFDF9] px-4 py-2 text-xs font-bold"
            >
              <Mail className="h-4 w-4" />
              <span>{STUDIO_INFO.email}</span>
            </a>
            <a
              href={STUDIO_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="game-btn inline-flex items-center gap-2 rounded-lg bg-[#1E1B18] px-4 py-2 text-xs font-bold text-[#FAF6EE]"
            >
              <GitBranch className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Game Detail Modal */}
      {selectedGame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedGame(null)}
        >
          <div
            className="game-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedGame(null)}
              className="absolute right-4 top-4 rounded-lg border-2 border-[#2A241E] bg-[#FAF6EE] p-1.5 hover:bg-[#EFE7D8]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-video w-full overflow-hidden rounded-xl border-2 border-[#2A241E] bg-[#EFE7D8]">
              <img
                src={selectedGame.image}
                alt={selectedGame.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md border border-[#2A241E] px-2.5 py-0.5 text-xs font-bold ${STATUS_META[selectedGame.status].bg} ${STATUS_META[selectedGame.status].text}`}
              >
                {STATUS_META[selectedGame.status].label}
              </span>
              <span className="rounded-md border border-[#2A241E]/30 bg-[#F5EFE4] px-2.5 py-0.5 text-xs font-bold">
                {selectedGame.version}
              </span>
              <span className="text-xs font-semibold text-[#6B5E52]">
                {selectedGame.genre} · {selectedGame.releaseDate}
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-bold">
              {selectedGame.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4138]">
              {selectedGame.description}
            </p>

            <div className="mt-5 rounded-xl border-2 border-[#2A241E]/15 bg-[#FAF6EE] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B86B11]">
                Key Highlights
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-[#3A322B]">
                {selectedGame.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E58E26]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Notice / Patch Note Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="game-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedNotice(null)}
              className="absolute right-4 top-4 rounded-lg border-2 border-[#2A241E] bg-[#FAF6EE] p-1.5 hover:bg-[#EFE7D8]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-8">
              <span
                className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${NOTICE_META[selectedNotice.category].badge}`}
              >
                {NOTICE_META[selectedNotice.category].label}
              </span>
              {selectedNotice.gameTag && (
                <span className="rounded-md border border-[#2A241E]/25 bg-[#F5EFE4] px-2.5 py-0.5 text-xs font-bold">
                  {selectedNotice.gameTag}{' '}
                  {selectedNotice.version ? selectedNotice.version : ''}
                </span>
              )}
              <span className="text-xs font-medium text-[#7A6E62]">
                {selectedNotice.date}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-bold leading-snug">
              {selectedNotice.title}
            </h3>
            <p className="mt-2 text-sm text-[#5A5046]">
              {selectedNotice.summary}
            </p>

            <div className="mt-5 rounded-xl border-2 border-[#2A241E]/15 bg-[#FAF6EE] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#B86B11]">
                상세 내용
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#3A322B]">
                {selectedNotice.details.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B7A57]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
