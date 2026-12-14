import React, { useState } from "react";
import {
  AllContainer,
  TextContainer,
  Title,
  Body,
  GrayText,
  ButtonContainer,
  Button,
} from "./ProjectsStyles";
import styled from "styled-components";
import { colors } from "../../constants";
import LabangTalkTalkDetail from "./LabangTalkTalkDetail";

const LabangTalkTalk = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <AllContainer>
        <Thumb>
          <ThumbLabel>라방톡톡</ThumbLabel>
          <ThumbSub>Live Commerce · App / API / Admin</ThumbSub>
        </Thumb>
        <TextContainer>
          <Title>
            라방톡톡
            <br />
            LabangTalkTalk
          </Title>
        </TextContainer>
        <Body>
          <GrayText>
            멀티 플랫폼 라방 일정·셀러 알림 앱.
            <br />
            Expo · Fastify/Collectors · Next 어드민.
          </GrayText>
        </Body>
        <ButtonContainer>
          <Button onClick={() => setIsModalOpen(true)}>자세히보기</Button>
        </ButtonContainer>
      </AllContainer>
      {isModalOpen && (
        <LabangTalkTalkDetail onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};

export default LabangTalkTalk;

const Thumb = styled.div`
  width: 100%;
  height: 170px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  background:
    radial-gradient(
      420px 220px at 20% 80%,
      ${colors.theme.glowGold},
      transparent 70%
    ),
    linear-gradient(155deg, #e8f1fb 0%, #ffffff 60%, #eef6ff 100%);
  border: 1px solid ${colors.theme.line};

  ${AllContainer}:hover & {
    display: none;
  }
`;

const ThumbLabel = styled.div`
  font-size: 26px;
  font-weight: 900;
  color: ${colors.theme.ink};
`;

const ThumbSub = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${colors.theme.muted};
`;
