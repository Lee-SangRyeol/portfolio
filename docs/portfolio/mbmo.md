# 엠비모 (MBMO) — 개인 프로젝트

- **한 줄**: MBTI로 보는 밸런스게임 모음. 매일 상황형 질문에 투표하고 MBTI별 선택 비율·댓글로 의견을 나눔.
- **유형**: Personal / Side
- **역할**: 기획·앱·웹·백엔드·어드민·배포 단독 운영 (레포 `AGENTS.md`·`WORKLOG` 기준 개인 레포)
- **링크**: https://github.com/Lee-SangRyeol/mbmo · https://mbmo.kr · API https://backend.mbmo.kr · Admin https://admin.mbmo.kr
- **스토어 표시명**: 엠비모 - MBTI로 보는 밸런스게임 모음
- **상태** (WORKLOG 2026-12-14): MVP 앱 + 자체 백엔드 배포. 출시(스토어) 전 단계.

## Problem → Solution → Result (근거만)

| | 내용 | 근거 |
|---|---|---|
| Problem | 단순 취향 대결이 아닌, 관계·기회 충돌형 데일리 콘텐츠 + MBTI 관점 토론 | `docs/PLANNING.md` |
| Solution | Expo 앱 + Express API + Postgres + 웹 SPA + 어드민. 투표→결과→댓글·스트릭 루프, AdMob(출시용) | README, PLANNING, WORKLOG |
| Result | `mbmo.kr` / `backend.mbmo.kr` / `admin.mbmo.kr` 운영. Actions→Vultr 배포. 수치형 성과는 미공개 → **포폴에 숫자 넣지 않음** | WORKLOG |

## Tech stack (실제 사용)

- Mobile: React Native, Expo (Router), TypeScript
- Backend: Node, Express, TypeScript, PostgreSQL, PM2
- Web: React (Vite SPA)
- Infra: Vultr, nginx, GitHub Actions, 도메인 `mbmo.kr`
- 예정/부분: Kakao OAuth, Expo Push / FCM·APNs, AdMob

## 핵심 기능 (구현·문서 근거)

- 오늘의 밸런스게임 투표, A/B 비율, MBTI별 선택 필터
- 댓글(진영 표시)·신고·차단, 스트릭·배지(7/30/100)
- 결과 카드 공유(웹 Canvas / 앱 view-shot)
- 어드민: 질문 일정·가져오기·댓글 검토
- 기기 세션 인증, 카카오 연동 API(키 없으면 503)

## 포폴 카드 초안 (과장 없이)

> 매일 MBTI 밸런스게임에 투표하고 유형별 결과·댓글을 나누는 데일리 앱.  
> Expo 앱 · Express API · 웹 · 어드민을 직접 설계·배포(`mbmo.kr`).

## 넣지 말 것

- DAU, 투표 수, 개선률 등 미공개 수치
- “출시 완료” (스토어 제출 전)
