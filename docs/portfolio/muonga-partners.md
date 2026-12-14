# MUONGA Partners — 회사 프로젝트

- **한 줄**: 무온가 파트너스 어필리에이트 콘솔. 파트너 링크·성과·정산·문의와 관리자 운영.
- **유형**: Company (개인 계정에 올라가 있으나 회사 프로젝트로 명시)
- **레포**
  - FE: `Lee-SangRyeol/muonga-partners-frontend` — Next.js + Tailwind (`MUONGA Partners`)
  - BE: `Lee-SangRyeol/muonga-partners-backend` — NestJS + Prisma
- **메타 설명**: “무온가 파트너스 어필리에이트 콘솔” (`layout.tsx`)
- **역할**: FE·BE 풀스택 기여 (인원/지분 미기재 → 단정 금지)
- **최근 푸시**: 2026-10-30 (frontend)

## Problem → Solution (근거만)

| | 내용 | 근거 |
|---|---|---|
| Problem | 파트너 모집·승인, 제휴 링크, 주문 어트리뷰션, 커미션·정산을 한곳에서 운영 | Prisma 모델·콘솔 IA |
| Solution | 파트너/관리자 콘솔(Next) + Nest API + Cafe24 연동·웹훅·정산 리저 | modules: cafe24, attribution, payouts, partners |

## Tech stack

- Frontend: Next.js (App Router), React, Tailwind CSS, BFF proxy(`/api/be`)
- Backend: NestJS, Prisma, JWT/Passport, Swagger, Schedule
- Integrations: Cafe24 토큰·웹훅, CDN, mail

## 주요 기능 (라우트·모델)

**파트너 콘솔**: 대시보드, 링크, 상품, 주문, 리포트, 정산(payouts), 문의, 파트너도구(materials), 계정  
**관리자**: 대시보드, 파트너관리, 몰/주문, 정산, 독점(exclusive), 소재, 문의, 변경요청  
**도메인 모델**: Partner, AffiliateLink, OrderAttribution, CommissionLedger, Payout, MonthlySettlement, ExclusiveCampaign, Cafe24Token, WebhookEvent …

## 포폴 카드 초안

> 무온가 파트너스 어필리에이트 콘솔.  
> Next.js 파트너·관리자 UI와 NestJS(Prisma) API로 링크·성과·정산·Cafe24 연동을 구현.

## 넣지 말 것

- GMV, 파트너 수, 정산액 등 미공개 수치
- “1인 개발” 단정
