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
import MuongaDetail from "./MuongaDetail";

const Muonga = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <AllContainer>
        <Thumb>
          <ThumbLabel>MUONGA</ThumbLabel>
          <ThumbSub>Partners Affiliate Console</ThumbSub>
        </Thumb>
        <TextContainer>
          <Title>
            MUONGA
            <br />
            Partners
          </Title>
        </TextContainer>
        <Body>
          <GrayText>
            Wishprice 어필리에이트·파트너 콘솔.
            <br />
            링크·추적·정산·Cafe24 연동 (Next · Nest).
          </GrayText>
        </Body>
        <ButtonContainer>
          <Button onClick={() => setIsModalOpen(true)}>자세히보기</Button>
        </ButtonContainer>
      </AllContainer>
      {isModalOpen && <MuongaDetail onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default Muonga;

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
      380px 200px at 70% 30%,
      ${colors.theme.glowLilac},
      transparent 72%
    ),
    linear-gradient(160deg, #f4f7fb 0%, #ffffff 50%, #eef3f9 100%);
  border: 1px solid ${colors.theme.line};

  ${AllContainer}:hover & {
    display: none;
  }
`;

const ThumbLabel = styled.div`
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 0.12em;
  color: ${colors.theme.ink};
`;

const ThumbSub = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${colors.theme.muted};
`;
