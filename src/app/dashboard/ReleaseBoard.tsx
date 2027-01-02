'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  INFRA_PROJECTS,
  PATCH_NOTES,
  RELEASE_CHECKLIST,
  RELEASE_PROJECTS,
  WIP_TIERS,
  type ReleaseProject,
  type WipTier,
} from '@/data/releaseData';

/* ---------- Live status ---------- */

type Ping =
  | { state: 'checking' }
  /* `code` is null when the site answered but the browser hides the status
     from other origins (no CORS header): reachable, exact code unknown. */
  | { state: 'up' | 'down'; code: number | null; ms: number; at: string; note?: string };

const PING_TIMEOUT_MS = 8000;

async function ping(url: string): Promise<Ping> {
  const started = performance.now();
  const done = (state: 'up' | 'down', code: number | null, note?: string): Ping => ({
    state,
    code,
    ms: Math.round(performance.now() - started),
    at: new Date().toLocaleTimeString('ko-KR', { hour12: false }),
    note,
  });

  try {
    const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(PING_TIMEOUT_MS) });
    return done(res.ok ? 'up' : 'down', res.status);
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      return done('down', null, '응답 시간 초과');
    }
  }

  /* A CORS refusal and a dead server both throw the same TypeError. An opaque
     request tells them apart: it resolves only if the server answered. */
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(PING_TIMEOUT_MS) });
    return done('up', null, '응답 있음 · 상태 코드는 CORS로 가려짐');
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    return done('down', null, timedOut ? '응답 시간 초과' : '연결 실패');
  }
}

function pingText(p: Ping | undefined) {
  if (!p) return '확인 전';
  if (p.state === 'checking') return '확인 중…';
  const head = p.code !== null ? `HTTP ${p.code}` : p.note;
  return `${head} · ${p.ms}ms · ${p.at}`;
}

/* ---------- Checklist, kept in this browser ---------- */

const STORAGE_KEY = 'rudalabs-release-checklist';
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
}

function readStored() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function parseDone(raw: string): Set<string> {
  try {
    const parsed: unknown = JSON.parse(raw || '[]');
    return new Set(Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : []);
  } catch {
    return new Set();
  }
}

function toggleDone(key: string) {
  const next = parseDone(readStored());
  if (!next.delete(key)) next.add(key);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    /* Private mode or a full quota: the tick simply won't stick. */
  }
  listeners.forEach((notify) => notify());
}

/* ---------- Recent commits from GitHub ---------- */

interface Commit {
  sha: string;
  url: string;
  date: string;
  subject: string;
}

type CommitLoad = { state: 'loading' } | { state: 'ok'; commits: Commit[] } | { state: 'error'; message: string };

async function loadCommits(project: ReleaseProject): Promise<CommitLoad> {
  const repoPath = new URL(project.githubUrl).pathname;
  try {
    const res = await fetch(`https://api.github.com/repos${repoPath}/commits?per_page=3`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) {
      const message =
        res.status === 404
          ? '비공개 저장소라 로그인 없이 볼 수 없습니다'
          : res.status === 403 || res.status === 429
            ? 'GitHub API 요청 한도 초과'
            : `GitHub API 오류 (HTTP ${res.status})`;
      return { state: 'error', message };
    }
    const data = (await res.json()) as {
      sha: string;
      html_url: string;
      commit: { message: string; author: { date: string } | null };
    }[];
    return {
      state: 'ok',
      commits: data.map((c) => ({
        sha: c.sha.slice(0, 7),
        url: c.html_url,
        date: c.commit.author?.date.slice(0, 10) ?? '',
        subject: c.commit.message.split('\n')[0],
      })),
    };
  } catch {
    return { state: 'error', message: 'GitHub에 연결하지 못했습니다' };
  }
}

/* ---------- Board ---------- */

const STORE_PROJECTS = RELEASE_PROJECTS.filter((p) => p.platform === 'android');
const CHECK_TOTAL = STORE_PROJECTS.length * RELEASE_CHECKLIST.length;

export function ReleaseBoard() {
  const [pings, setPings] = useState<Record<string, Ping>>({});
  const [commits, setCommits] = useState<Record<string, CommitLoad>>({});
  const [tierFilter, setTierFilter] = useState<WipTier | 'all'>('all');
  const done = parseDone(useSyncExternalStore(subscribe, readStored, () => ''));

  const tierCounts = {
    main: RELEASE_PROJECTS.filter((p) => p.tier === 'main').length,
    polish: RELEASE_PROJECTS.filter((p) => p.tier === 'polish').length,
    parking: RELEASE_PROJECTS.filter((p) => p.tier === 'parking').length,
  };
  const visibleProjects =
    tierFilter === 'all'
      ? RELEASE_PROJECTS
      : RELEASE_PROJECTS.filter((p) => p.tier === tierFilter);

  const check = async (project: ReleaseProject) => {
    setPings((prev) => ({ ...prev, [project.id]: { state: 'checking' } }));
    const result = await ping(project.liveUrl);
    setPings((prev) => ({ ...prev, [project.id]: result }));
  };

  const fetchCommits = () => {
    RELEASE_PROJECTS.forEach(async (project) => {
      setCommits((prev) => ({ ...prev, [project.id]: { state: 'loading' } }));
      const result = await loadCommits(project);
      setCommits((prev) => ({ ...prev, [project.id]: result }));
    });
  };

  const results = Object.values(pings);
  const checking = results.some((p) => p.state === 'checking');
  const upCount = results.filter((p) => p.state === 'up').length;
  const downCount = results.filter((p) => p.state === 'down').length;
  const doneCount = STORE_PROJECTS.reduce(
    (sum, p) => sum + RELEASE_CHECKLIST.filter((item) => done.has(`${p.id}:${item.id}`)).length,
    0,
  );
  const commitsLoading = Object.values(commits).some((c) => c.state === 'loading');

  return (
    <>
      <div className="policy-head dash-head">
        <p className="hero-lead">릴리스 · 패치 관리</p>
        <h1 lang="en">Release Board</h1>
        <div className="dash-summary">
          <dl>
            <div>
              <dt>프로젝트</dt>
              <dd>{RELEASE_PROJECTS.length}</dd>
            </div>
            <div>
              <dt>WIP 티어</dt>
              <dd>
                {tierCounts.main}
                <small> Main · </small>
                {tierCounts.polish}
                <small> Polish · </small>
                {tierCounts.parking}
                <small> Parking</small>
              </dd>
            </div>
            <div>
              <dt>체크리스트</dt>
              <dd>
                {doneCount}
                <small>/{CHECK_TOTAL}</small>
              </dd>
            </div>
            <div aria-live="polite">
              <dt>라이브 상태</dt>
              <dd>
                {results.length === 0 ? (
                  <small>확인 전</small>
                ) : (
                  <>
                    {upCount}
                    <small> 정상</small>
                    {downCount > 0 && (
                      <>
                        {' '}
                        · {downCount}
                        <small> 장애</small>
                      </>
                    )}
                  </>
                )}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            className="key"
            disabled={checking}
            onClick={() => RELEASE_PROJECTS.forEach(check)}
          >
            {checking ? '확인 중…' : '전체 상태 확인'}
          </button>
        </div>
      </div>

      <main>
        <section id="projects" className="dash-projects" aria-labelledby="projects-title">
          <div className="dash-projects-bar">
            <div>
              <h2 id="projects-title">프로젝트</h2>
              <p className="dash-tier-note">
                {tierFilter === 'all'
                  ? 'Main 1~2개 집중 · Polish 순차 출시 · Parking 대기'
                  : `${WIP_TIERS[tierFilter].label}: ${WIP_TIERS[tierFilter].rule}`}
              </p>
            </div>
            <div className="dash-filter" role="tablist" aria-label="WIP 티어 필터">
              <button
                type="button"
                role="tab"
                aria-selected={tierFilter === 'all'}
                onClick={() => setTierFilter('all')}
              >
                전체 ({RELEASE_PROJECTS.length})
              </button>
              {(['main', 'polish', 'parking'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === tier}
                  onClick={() => setTierFilter(tier)}
                >
                  {WIP_TIERS[tier].label} ({tierCounts[tier]})
                </button>
              ))}
            </div>
          </div>
          <ul>
            {visibleProjects.map((project) => {
              const p = pings[project.id];
              const state = p?.state ?? 'idle';
              const ticked = RELEASE_CHECKLIST.filter((item) => done.has(`${project.id}:${item.id}`)).length;
              return (
                <li key={project.id} className="proj">
                  <div className="proj-id">
                    <span className="tier-badge" data-tier={project.tier}>
                      {WIP_TIERS[project.tier].label}
                    </span>
                    <h3>{project.name}</h3>
                    <dl className="proj-specs">
                      <div>
                        <dt>Global</dt>
                        <dd lang="en">{project.enName}</dd>
                      </div>
                      <div>
                        <dt>Repo</dt>
                        <dd>{project.repo}</dd>
                      </div>
                      <div>
                        <dt>{project.bundleId ? 'Bundle ID' : 'Platform'}</dt>
                        <dd>{project.bundleId ?? 'Web'}</dd>
                      </div>
                      <div>
                        <dt>수익화</dt>
                        <dd>{project.monetization ?? '—'}</dd>
                      </div>
                      <div>
                        <dt>버전</dt>
                        <dd>{project.version ?? '—'}</dd>
                      </div>
                      {project.status && (
                        <div>
                          <dt>상태</dt>
                          <dd>{project.status}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="proj-live">
                    <div className="proj-status" data-state={state}>
                      <p aria-live="polite">
                        <i aria-hidden="true" />
                        <b>
                          {state === 'up' ? '정상' : state === 'down' ? '장애' : state === 'checking' ? '확인 중' : '미확인'}
                        </b>
                        <span>{pingText(p)}</span>
                      </p>
                      <button type="button" disabled={state === 'checking'} onClick={() => check(project)}>
                        상태 확인
                        <span className="sr-only"> — {project.name}</span>
                      </button>
                    </div>
                    <p className="proj-next">
                      <b>Next</b> {project.nextAction}
                    </p>
                    <p className="proj-url">{project.liveUrl.replace('https://', '')}</p>
                    <ul className="proj-links">
                      <li>
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live Web
                        </a>
                      </li>
                      <li>
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          GitHub
                        </a>
                      </li>
                      <li>
                        <Link href="/privacy">Privacy Policy</Link>
                      </li>
                      <li>
                        <a href="https://vercel.com/dashboard" target="_blank" rel="noreferrer">
                          Vercel
                        </a>
                      </li>
                    </ul>
                  </div>

                  {project.platform === 'android' ? (
                    <fieldset className="proj-checks">
                      <legend>
                        릴리스 체크리스트{' '}
                        <b>
                          {ticked}/{RELEASE_CHECKLIST.length}
                        </b>
                      </legend>
                      {RELEASE_CHECKLIST.map((item) => {
                        const key = `${project.id}:${item.id}`;
                        return (
                          <label key={item.id}>
                            <input type="checkbox" checked={done.has(key)} onChange={() => toggleDone(key)} />
                            <span>
                              {item.label}
                              <small>{item.hint}</small>
                            </span>
                          </label>
                        );
                      })}
                    </fieldset>
                  ) : (
                    <p className="proj-checks proj-checks-none">
                      웹 전용 프로젝트라 스토어 릴리스 체크리스트가 없습니다.
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="infra" className="dash-infra" aria-labelledby="infra-title">
          <div className="dash-infra-head">
            <h2 id="infra-title">인프라 · 공통 템플릿</h2>
            <p>
              공통 툴과 릴리스 메타데이터의 기준 저장소입니다. 새 게임 추가나 버전 배포 시{' '}
              <code>releaseData.ts</code>와 루트 <code>PROJECTS.md</code>를 함께 동기화합니다.
            </p>
          </div>
          <ul className="infra-list">
            {INFRA_PROJECTS.map((infra) => (
              <li key={infra.id} className="infra-card">
                <span className="tier-badge" data-tier="infra">
                  {infra.category}
                </span>
                <h3 lang="en">{infra.name}</h3>
                <p className="infra-repo">{infra.repo}</p>
                <p className="infra-role">{infra.role}</p>
                <p className="proj-next">
                  <b>Next</b> {infra.nextAction}
                </p>
                <a href={infra.githubUrl} target="_blank" rel="noreferrer">
                  GitHub 열기
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="patches" className="dash-patches" aria-labelledby="patches-title">
          <div className="dash-patches-side">
            <h2 id="patches-title">최근 패치노트</h2>
            <p>프로젝트별 최신 릴리스 요약입니다. GitHub에서 최근 커밋을 불러와 함께 볼 수 있습니다.</p>
            <button type="button" className="key" disabled={commitsLoading} onClick={fetchCommits}>
              {commitsLoading ? '불러오는 중…' : '최근 커밋 불러오기'}
            </button>
          </div>
          <ul className="patch-list">
            {RELEASE_PROJECTS.map((project) => {
              const note = PATCH_NOTES.find((n) => n.projectId === project.id);
              const load = commits[project.id];
              return (
                <li key={project.id}>
                  <p className="patch-meta">
                    <span>{project.name}</span>
                    {note && <span>{note.version}</span>}
                  </p>
                  <div>
                    {note ? (
                      <>
                        <strong>{note.title}</strong>
                        <ul className="patch-changes">
                          {note.changes.map((change) => (
                            <li key={change}>{change}</li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="patch-empty">등록된 패치노트가 없습니다.</p>
                    )}
                    {load?.state === 'loading' && <p className="patch-empty">커밋 불러오는 중…</p>}
                    {load?.state === 'error' && <p className="patch-empty">{load.message}</p>}
                    {load?.state === 'ok' && (
                      <ul className="patch-commits">
                        {load.commits.map((c) => (
                          <li key={c.sha}>
                            <a href={c.url} target="_blank" rel="noreferrer">
                              <time>{c.date}</time>
                              <span>{c.subject}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </>
  );
}
