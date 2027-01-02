# RudaLabs Web — TODO

> **폴더:** `ruda-labs-web` | **티어:** Infra | **역할:** 공식 홈페이지 · 패치노트 · `/dashboard` 단일 출처(Single Source of Truth)

## 현재 목표 (Top 3)
- [ ] 현재 수정 중인 `ReleaseBoard.tsx`, `releaseData.ts`, `studioData.ts` 확인 후 커밋/배포
- [ ] 게임 출시·버전 업 시 `releaseData.ts` + `studioData.ts` + 루트 `PROJECTS.md` 동시 갱신
  - 게임·공지를 추가하면 `studioData.en.ts`에 같은 id로 영어 문구도 추가 (없으면 빌드 실패)
- [ ] 루트 `node scripts/verify-registry.mjs` 통과 상태 유지

## 알려진 이슈 / 블로커
- 작업 트리에 미커밋 변경 3건(`ReleaseBoard.tsx`, `releaseData.ts`, `studioData.ts`) 존재

## 최근 변경 요약
- 2027-01-02: 잼못타 타워 3D(Skyward Tower v2.0.0) 및 2D 항목 대시보드/웹 반영
- 2027-01-02: 다국어 1단계(ko + en) — `/en`, `/en/privacy` 추가, 헤더 KR/EN 전환, 공지는 `gameId`로 게임 연결
