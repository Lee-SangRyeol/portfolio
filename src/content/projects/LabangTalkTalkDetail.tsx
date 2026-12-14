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
            라이브커머스(라방) 셀러와 방송 일정을 팔로하고, 라이브 시작·예고
            알림과 커뮤니티·톡톡뉴스를 제공하는 서비스입니다.
            <br />
            회사 프로젝트로 앱·API·어드민 레포에 참여했습니다.
          </TopContent>
          <ContentBody>
            <ContentBox>
              <ContentBoxTitle>📍 구성</ContentBoxTitle>
              <Text>App — Expo (셀러 구독, 스케줄, 푸시, 커뮤니티, 시청)</Text>
              <Text>
                API — Fastify + Prisma + collectors (플랫폼별 방송 수집)
              </Text>
              <Text>
                Admin — Next.js (셀러·스케줄·크롤·봇·신고·배너 운영)
              </Text>
            </ContentBox>
            <ContentBox>
              <ContentBoxTitle>🛠 Tech Stack</ContentBoxTitle>
              <GrayText>
                Expo · Fastify · Prisma · Zod · Expo Push · Next.js · 플랫폼
                collectors (Grip, TikTok, YouTube, Morulive 등)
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
