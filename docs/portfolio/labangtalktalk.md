# 라방톡톡 (LabangTalkTalk) — 회사 프로젝트

- **한 줄**: 라이브커머스(라방) 셀러·방송 일정 알림과 커뮤니티를 묶은 모바일 서비스 + 운영 어드민.
- **유형**: Company (원본 org `kviruslab-dev`, 분석은 Cursor가 접근 가능한 `Lee-SangRyeol/labangtalktalk-*` 미러)
- **레포**
  - FE(앱): `labangtalktalk-frontend` — Expo / React Native (`@labangmoa/mobile`)
  - BE: `labangtalktalk-backend` — Fastify API + Prisma DB + collectors 모노레포
  - Admin: `labangtalktalk-admin` — Next.js (`@labangmoa/admin`)
- **역할**: FE/BE/Admin 코드베이스에 기여 (기여 범위·인원 수치는 레포만으로 미확정 → “웹·앱·어드민·API 전반 참여” 수준으로만 기술)
- **최근 커밋 예**: 2026-12-11 (frontend)

## Problem → Solution (근거만)

| | 내용 | 근거 |
|---|---|---|
| Problem | 여러 플랫폼 라이브 일정을 팔로하고 놓치지 않게 알림 받기 | 앱 알림 카피(라이브 시작·예고), collectors(플랫폼별) |
| Solution | 셀러 구독·스케줄·푸시·커뮤니티·톡톡뉴스 + 어드민(셀러/봇/크롤/신고) + Fastify API·워커·큐 | routes, admin pages, collectors |

## Tech stack

- App: Expo, Expo Router, Kakao SDK, Expo Notifications, Clarity
- API: Fastify, Zod, Expo Server SDK, jobs/workers/queues
- DB: Prisma (`packages/db`)
- Collectors: grip, clickmate, morulive, tiktok, youtube 등 플랫폼 수집 패키지
- Admin: Next.js (App Router)

## 주요 모듈 (코드 디렉터리 기준)

**앱**: 홈(라이브+배너), 셀러, 커뮤니티, 톡톡뉴스, watch, fan-rank(톡톡랭킹), 알림/설정, 판매자 오픈 신청, 모더레이션  
**API routes**: auth, sellers, schedules, community, notifications, push-inbox, fan-rank, moderation, banners, bots(admin), crawl, talktalk-news, inquiries …  
**Admin**: users, sellers, schedules/crawl, posts, reports, bots(댓글·하트·포스트), banners, audit, purchase-verify, active-users …

## 포폴 카드 초안

> 라이브커머스 셀러·방송 알림과 커뮤니티를 제공하는 라방톡톡.  
> Expo 앱, Fastify 모노레포 API·컬렉터, Next 어드민으로 구성.

## 넣지 말 것

- 사용자 수·알림 도달률 등 미확인 수치
- kviruslab 재직 기간(미확인)
