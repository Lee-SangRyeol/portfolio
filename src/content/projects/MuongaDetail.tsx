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
            무온가 파트너스 어필리에이트 콘솔입니다. 파트너 승인, 제휴 링크,
            주문 어트리뷰션, 커미션·정산, 문의를 한곳에서 운영합니다.
            <br />
            회사 프로젝트이며 FE/BE 레포에 참여했습니다.
          </TopContent>
          <ContentBody>
            <ContentBox>
              <ContentBoxTitle>📍 주요 기능</ContentBoxTitle>
              <Text>파트너 콘솔 — 대시보드, 링크, 상품/주문, 리포트, 정산</Text>
              <Text>관리자 — 파트너·몰·주문·독점 캠페인·정산·문의</Text>
              <Text>Cafe24 연동 · 웹훅 · 어트리뷰션 · 정산 리저</Text>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🛠 Tech Stack</ContentBoxTitle>
              <GrayText>
                Next.js · Tailwind · NestJS · Prisma · JWT · Cafe24 API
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
