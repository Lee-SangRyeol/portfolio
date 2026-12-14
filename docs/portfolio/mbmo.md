# 엠비모 (MBMO) — 개인 프로젝트

- **한 줄**: MBTI로 보는 상황형 밸런스게임 모음. 매일 00:00 KST 질문에 투표하고 MBTI별 선택 비율·댓글로 의견을 나누는 데일리 앱·웹.
- **유형**: Personal / Side
- **역할**: 솔로(기획·앱·웹·백엔드·어드민·배포). 로드맵·개인 레포·개인 Apple 계정 전제.
- **링크**: https://mbmo.kr · https://backend.mbmo.kr/health · https://admin.mbmo.kr · https://github.com/Lee-SangRyeol/mbmo (비공개)
- **스토어 표시명**: 엠비모 - MBTI로 보는 밸런스게임 모음 · 패키지 `com.mbmo.app`
- **상태** (WORKLOG 2026-12-14): MVP 앱 + 자체 백엔드 배포. 스토어 출시 전.

## Problem → Solution → Result (근거만)

| | 내용 |
|---|---|
| Problem | 단순 취향 대결이 아닌 관계·기회 충돌형 데일리 콘텐츠와 유형별 토론 수요. 북극성 = 당일 투표 유저 수(기획 가설). |
| Solution | Expo 앱 + Vite 웹 + Express/Postgres 단일 API. 투표→집계→댓글/알림→결과 카드→스트릭. 전면광고 없이 AdMob 네이티브 설계. |
| Result (증거) | `mbmo.kr` / `backend.mbmo.kr` / `admin.mbmo.kr` 운영. 세션 인증, 질문·투표·댓글·신고·MBTI API, 어드민, Actions→Vultr. 예약 질문 ~2027-05-08. |
| Result (없음) | DAU·리텐션·수익·다운로드 등 실측 지표 없음. |

## Tech stack

- Mobile: RN 0.86, Expo 57, Expo Router, Zustand, AdMob, view-shot
- Web: React 19, Vite 6, react-router-dom 7, Zustand, Pretendard
- Backend: Express 5, TypeScript, PostgreSQL, Zod, PM2
- Infra: Vultr, nginx, GitHub Actions

## 포폴 카드 카피

> 매일 MBTI 밸런스게임에 투표하고 유형별 결과·댓글을 나누는 데일리 앱.  
> Expo 앱 · Express API · 웹 · 어드민을 직접 설계·배포(`mbmo.kr`).

## 넣지 말 것

- 실측 유저·매출 지표, 스토어 출시 완료, Firebase BaaS 운영 중, 카카오/원격푸시/실AdMob 완전 상용화 단정
- AI 페르소나 봇 운영 중 (기획만 존재)
