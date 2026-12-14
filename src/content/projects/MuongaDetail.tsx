import React from "react";
import ReactDOM from "react-dom";
import {
  Background,
  Container,
  Header,
  Title,
  CloseButton,
  ContentArea,
  TopContent,
  ContentBody,
  ContentBox,
  ContentBoxTitle,
  Text,
  GrayText,
} from "./DetailStyles";
import { useScrollLock } from "./useScrollLock";

interface Props {
  onClose: () => void;
}

const MuongaDetail: React.FC<Props> = ({ onClose }) => {
  useScrollLock(true);

  return ReactDOM.createPortal(
    <Background onClick={onClose}>
      <Container
        onClick={(e: { stopPropagation: () => void }) => e.stopPropagation()}
      >
        <Header>
          <Title>MUONGA Partners</Title>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </Header>
        <ContentArea>
          <TopContent>
            Cafe24 기반 Wishprice 쇼핑몰용 어필리에이트·파트너 콘솔입니다.
            링크 발급, last-click 유입 추적, 수수료 원장·월별 정산을 한곳에서
            운영합니다.
            <br />
            회사 프로젝트로 FE/BE 레포에 참여했습니다.
          </TopContent>
          <ContentBody>
            <ContentBox>
              <ContentBoxTitle>📍 주요 기능</ContentBoxTitle>
              <Text>파트너 — 대시보드, 추적 링크·QR, 리포트, 정산, 문의</Text>
              <Text>AFFILIATE / EXCLUSIVE 파트너 · 승인 게이트</Text>
              <Text>관리자 — 승인·몰 배정·캠페인·지급·Cafe24 동기화</Text>
              <Text>Last-click 어트리뷰션 · CommissionLedger · 정산 스케줄</Text>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🛠 Tech Stack</ContentBoxTitle>
              <GrayText>
                Next.js · Tailwind · NestJS · Prisma/PostgreSQL · JWT · Cafe24
                OAuth/웹훅
              </GrayText>
            </ContentBox>
          </ContentBody>
        </ContentArea>
      </Container>
    </Background>,
    document.body
  );
};

export default MuongaDetail;
