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

const MbmoDetail: React.FC<Props> = ({ onClose }) => {
  useScrollLock(true);

  return ReactDOM.createPortal(
    <Background onClick={onClose}>
      <Container
        onClick={(e: { stopPropagation: () => void }) => e.stopPropagation()}
      >
        <Header>
          <Title>엠비모 (MBMO)</Title>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </Header>
        <ContentArea>
          <TopContent>
            MBTI로 보는 상황형 밸런스게임 모음. 매일 00:00 KST에 공개되는
            질문에 투표하고, MBTI별 선택 비율과 댓글로 의견을 나누는 데일리
            앱·웹입니다.
            <br />
            개인 프로젝트로 기획부터 앱·웹·API·어드민·Vultr 배포까지 단독
            구성했습니다.
          </TopContent>
          <ContentBody>
            <ContentBox>
              <ContentBoxTitle>📍 주요 기능</ContentBoxTitle>
              <Text>오늘의 A/B 투표 · MBTI 축 필터 집계 · 재선택</Text>
              <Text>댓글·신고·알림함 · 스트릭·7/30/100 배지</Text>
              <Text>결과 카드 이미지 공유 (웹 Canvas / 앱 view-shot)</Text>
              <Text>어드민 — 질문 CRUD·가져오기·댓글 검토</Text>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🛠 Tech Stack</ContentBoxTitle>
              <GrayText>
                Expo 57 / RN · Express 5 · PostgreSQL · Vite · Zustand · Vultr
                · GitHub Actions
              </GrayText>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🔗 Links</ContentBoxTitle>
              <GrayText>https://mbmo.kr</GrayText>
              <GrayText>https://backend.mbmo.kr/health</GrayText>
              <GrayText>https://admin.mbmo.kr</GrayText>
            </ContentBox>
          </ContentBody>
        </ContentArea>
      </Container>
    </Background>,
    document.body
  );
};

export default MbmoDetail;
