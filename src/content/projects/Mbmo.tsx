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
import MbmoDetail from "./MbmoDetail";

const Mbmo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <AllContainer>
        <Thumb>
          <ThumbLabel>MBMO</ThumbLabel>
          <ThumbSub>mbmo.kr</ThumbSub>
        </Thumb>
        <TextContainer>
          <Title>
            엠비모
            <br />
            (MBMO)
          </Title>
        </TextContainer>
        <Body>
          <GrayText>
            MBTI 밸런스게임 데일리 앱.
            <br />
            Expo 앱·Express API·웹·어드민을 직접 설계·배포.
          </GrayText>
        </Body>
        <ButtonContainer>
          <Button onClick={() => setIsModalOpen(true)}>자세히보기</Button>
        </ButtonContainer>
      </AllContainer>
      {isModalOpen && <MbmoDetail onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default Mbmo;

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
      420px 220px at 80% 20%,
      ${colors.theme.glowSky},
      transparent 70%
    ),
    linear-gradient(145deg, #eef5fc 0%, #ffffff 55%, #f8f1e3 100%);
  border: 1px solid ${colors.theme.line};

  ${AllContainer}:hover & {
    display: none;
  }
`;

const ThumbLabel = styled.div`
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 0.08em;
  color: ${colors.theme.accent};
`;

const ThumbSub = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${colors.theme.muted};
`;
