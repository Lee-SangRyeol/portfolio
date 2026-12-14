import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { colors } from "../constants/index";

const Section4 = () => {
  const [emailText, setEmailText] = useState("Email");
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`${text}가 복사 되었습니다.`);
  };

  const handleMouseEnter = () => {
    setEmailText("tkdfuf7600@gmail.com");
  };

  const handleMouseLeave = () => {
    setEmailText("Email");
  };

  return (
    <Container>
      <GlowA aria-hidden />
      <GlowB aria-hidden />
      <EmailBox
        onClick={() => copyToClipboard("tkdfuf7600@gmail.com")}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {emailText}
      </EmailBox>
      <TopContainer>
        <TextContainer>
          <BackgroundText>Thank You</BackgroundText>
          <MainTitleText>봐주셔서 감사합니다 :)</MainTitleText>
          <MainBodyText>
            <Bold900>개인</Bold900>보다 <Bold900>단체</Bold900>가 가진
            <Bold900> 힘</Bold900>을 믿고, 좋은 <Bold900>관계</Bold900>가 좋은{" "}
            <Bold900>결과</Bold900>를 가져온다고 믿는,
          </MainBodyText>
          <MainBodyText>
            <Bold900>함께</Bold900> 일하고 <Bold900>함께</Bold900> 성장하는
            개발자가 되겠습니다.
          </MainBodyText>
        </TextContainer>
      </TopContainer>
    </Container>
  );
};

export default Section4;

const drift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(-2%, 2%, 0); }
`;

const Container = styled.div`
  background: ${colors.theme.surface};
  width: 100%;
  height: 100vh;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  z-index: 40;
  overflow: hidden;
  border-top: 1px solid ${colors.theme.line};
`;

const GlowA = styled.div`
  position: absolute;
  inset: auto -10% -20% auto;
  width: min(80vw, 900px);
  height: min(80vw, 700px);
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${colors.theme.glowSky} 0%,
    transparent 70%
  );
  pointer-events: none;
  animation: ${drift} 16s ease-in-out infinite;
`;

const GlowB = styled.div`
  position: absolute;
  inset: 10% auto auto -8%;
  width: min(55vw, 620px);
  height: min(55vw, 520px);
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${colors.theme.glowGold} 0%,
    transparent 72%
  );
  pointer-events: none;
`;

const TopContainer = styled.div`
  flex-grow: 1;
  position: relative;
  z-index: 1;
`;

const TextContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 70px;
  min-height: 70vh;
`;

const BackgroundText = styled.div`
  position: absolute;
  font-size: clamp(4rem, 12vw, 9rem);
  color: ${colors.grayscale.$09};
  font-weight: 900;
  z-index: 1;
  letter-spacing: -0.04em;
`;

const MainTitleText = styled.div`
  position: relative;
  font-size: clamp(2rem, 4vw, 3.4rem);
  color: ${colors.theme.ink};
  padding-top: 120px;
  font-weight: 800;
  letter-spacing: -0.03em;
  z-index: 2;
  margin-bottom: 18px;
`;

const MainBodyText = styled.div`
  font-size: 18px;
  color: ${colors.grayscale.$03};
  line-height: 1.7;
  z-index: 2;
  position: relative;
  text-align: center;
  max-width: 720px;
`;

const Bold900 = styled.span`
  font-weight: 900;
  color: ${colors.theme.ink};
`;

const EmailBox = styled.div`
  position: fixed;
  top: 60px;
  left: 60px;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 600;
  color: ${colors.theme.ink};
  border-left: 6px solid ${colors.theme.accent};
  cursor: pointer;
  transition: color 0.35s ease, background-color 0.35s ease;
  z-index: 3;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(8px);

  &:hover {
    color: ${colors.secondary.white};
    background: ${colors.theme.accent};
  }
`;
