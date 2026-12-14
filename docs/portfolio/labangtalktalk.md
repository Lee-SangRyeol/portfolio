# 라방톡톡 (LabangTalkTalk) — 회사 프로젝트

- **한 줄**: 멀티 라이브커머스(클릭메이트·그립·모루라이브·유튜브·틱톡) 방송 일정·셀러를 모아 주고, 구독·알림·공식투표·하트 랭킹·커뮤니티를 제공하는 앱.
- **유형**: Company
- **운영 주체(약관)**: 주식회사 케이바이오메디
- **앱**: 표시명 `라방 톡톡` · 패키지 `co.kr.labangtalktalk.app` · 내부 `@labangmoa/*`
- **레포**: `labangtalktalk-frontend` · `labangtalktalk-backend` · `labangtalktalk-admin`  
  (원본 org `kviruslab-dev`, 분석은 접근 가능한 `Lee-SangRyeol/*` 미러)
- **역할**: 앱·API/컬렉터·어드민 전 구간 참여 (기여 %·팀 규모 미기재)

## Problem → Solution

| | 내용 |
|---|---|
| Problem | 여러 플랫폼 비공개·분산 라이브 일정을 놓치지 않고 팔로하고 싶다 |
| Solution | 플랫폼 collectors 크롤 + Expo 앱(구독·푸시·커뮤니티·투표) + Fastify API·워커 + Next 어드민 |

## Tech stack

- App: Expo ~58, Expo Router, RN 0.88, Kakao/Apple 로그인, Expo Notifications, Clarity
- API: Fastify 5, Zod, Prisma 6, PostgreSQL, node-cron, amqplib, expo-server-sdk
- Collectors: clickmate, grip, morulive, youtube, tiktok
- Admin: Next.js 15

## 주요 기능

- 홈·일정·톡톡·랭킹·셀러 탭, 라이브/예고 푸시, 공식투표·하트·팬 랭킹, 커뮤니티(팬톡·구매인증), 톡톡뉴스
- Admin: 셀러·방송·수집·봇·UGC 신고·배너·구매인증·감사 로그
- Push worker(RabbitMQ) + retention worker

## 포폴 카드 카피

> 라이브커머스 셀러·방송 알림과 커뮤니티를 제공하는 라방톡톡.  
> Expo 앱, Fastify 모노레포 API·컬렉터, Next 어드민으로 구성.

## 넣지 말 것

- MAU·다운로드·매출 등 미공개 수치
- 재직 기간(미확인) — Career 반영 시 사용자 확인 필요

## 연관

KBIOMEDI Admin은 동일 회사(케이바이오메디) 계열일 가능성. org 권한 확보 후 `kbiomedi-pending.md` 이어서 분석.
