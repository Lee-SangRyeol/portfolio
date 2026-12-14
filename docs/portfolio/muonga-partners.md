# MUONGA Partners — 회사 프로젝트

- **한 줄**: Cafe24 기반 쇼핑몰(Wishprice)용 어필리에이트·파트너 콘솔. 링크 발급, 유입 추적, 수수료 실적·정산을 한곳에서 관리.
- **유형**: Company (개인 계정 레포이나 회사 프로젝트)
- **레포**: `muonga-partners-frontend` · `muonga-partners-backend`
- **역할**: FE 콘솔(Next) + BE API(Nest) 기여 (인원·지분 미기재)
- **운영 도메인(환경설정 근거)**: `partners.wishprice.co.kr`, `link.wishprice.co.kr`, `api.wishprice.co.kr`

## Problem → Solution

| | 내용 |
|---|---|
| Problem | 파트너 모집·승인, 제휴 링크, 주문 어트리뷰션, 커미션·정산을 통합 운영 |
| Solution | 파트너/관리자 콘솔 + Nest API + Cafe24 OAuth·웹훅·tracker + last-click 어트리뷰션 + 정산 원장 |

## Tech stack

- FE: Next.js 16, React 19, Tailwind 4, Recharts, qrcode
- BE: NestJS 11, Prisma 6, PostgreSQL, JWT, Swagger, schedule, exceljs, Nodemailer, Slack webhook, Cafe24

## 주요 기능

- 파트너: 대시보드, 추적 링크·QR, 리포트, 홍보소재, 정산, 문의, 판매채널·세금 프로필
- 승인 게이트 `PENDING` → 승인 후 링크 발급
- `AFFILIATE` / `EXCLUSIVE` 파트너 종류, ExclusiveCampaign
- 관리자: 승인·수수료·몰 배정, 캠페인, 지급·세금계산서, Cafe24 동기화
- Last-click 어트리뷰션, `CommissionLedger`, 월별 정산 정책 상수, 파트너 레벨(커미션 티어)

## 포폴 카드 카피

> 무온가 파트너스 어필리에이트 콘솔.  
> Next.js · NestJS(Prisma)로 링크·성과·정산·Cafe24 연동을 구현.

## 넣지 말 것

- GMV·파트너 수·정산액, “1인 개발” 단정
