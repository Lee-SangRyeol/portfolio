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

const LabangTalkTalkDetail: React.FC<Props> = ({ onClose }) => {
  useScrollLock(true);

  return ReactDOM.createPortal(
    <Background onClick={onClose}>
      <Container
        onClick={(e: { stopPropagation: () => void }) => e.stopPropagation()}
      >
        <Header>
          <Title>라방톡톡</Title>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </Header>
        <ContentArea>
          <TopContent>
            클릭메이트·그립·모루라이브·유튜브·틱톡 등 멀티 라이브커머스
            일정을 모아 주고, 구독·푸시·공식투표·하트 랭킹·커뮤니티를 제공하는
            앱입니다. (운영: 주식회사 케이바이오메디)
            <br />
            회사 프로젝트로 앱·API·어드민 레포에 참여했습니다.
          </TopContent>
          <ContentBody>
            <ContentBox>
              <ContentBoxTitle>📍 구성</ContentBoxTitle>
              <Text>App — 홈/일정/톡톡/랭킹/셀러, 카카오·Apple, 푸시</Text>
              <Text>
                API — Fastify + Prisma + collectors + cron/푸시 워커
              </Text>
              <Text>
                Admin — 셀러·수집·봇·UGC·구매인증·톡톡뉴스·감사 로그
              </Text>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🛠 Tech Stack</ContentBoxTitle>
              <GrayText>
                Expo Router · Fastify 5 · Prisma/PostgreSQL · RabbitMQ · Expo
                Push · Next.js · collectors (Clickmate, Grip, Morulive, TikTok,
                YouTube)
              </GrayText>
            </ContentBox>
          </ContentBody>
        </ContentArea>
      </Container>
    </Background>,
    document.body
  );
};

export default LabangTalkTalkDetail;
