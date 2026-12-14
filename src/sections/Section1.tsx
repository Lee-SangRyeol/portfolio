import { useState } from "react";
import styled, { keyframes } from "styled-components";
import { colors } from "../constants/index";

const Section1 = () => {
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
      <GlowC aria-hidden />
      <EmailBox
        onClick={() => copyToClipboard("tkdfuf7600@gmail.com")}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {emailText}
      </EmailBox>
      <TopContainer>
        <TextContainer>
          <Eyebrow>Web Developer</Eyebrow>
          <MainTitleText>
            웹 개발자 <Brand>이상렬</Brand> 입니다.
          </MainTitleText>
          <MainBodyText>
            <Bold900>개인</Bold900>보다 <Bold900>단체</Bold900>가 가진
            <Bold900> 힘</Bold900>을 믿고
          </MainBodyText>
          <MainBodyText>
            좋은 <Bold900>관계</Bold900>가 좋은 <Bold900>결과</Bold900>를 가져온다고
            믿는
          </MainBodyText>
          <MainBodyText>
            <Bold900>함께</Bold900> 일하고 싶은 개발자입니다.
          </MainBodyText>
        </TextContainer>
      </TopContainer>
      <BottomContainer>
        <Picture />
      </BottomContainer>
      <UpdateText>last update : 26.12.14</UpdateText>
    </Container>
  );
};

export default Section1;

const drift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(2%, -3%, 0) scale(1.06); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  background: ${colors.theme.surface};
  width: 100%;
  height: 100vh;
  padding: 40px 40px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 1;
  overflow: hidden;
`;

const GlowA = styled.div`
  position: absolute;
  width: min(70vw, 900px);
  height: min(70vw, 640px);
  top: -8%;
  right: -6%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${colors.theme.glowSky} 0%,
    transparent 68%
  );
  pointer-events: none;
  animation: ${drift} 18s ease-in-out infinite;
`;

const GlowB = styled.div`
  position: absolute;
  width: min(50vw, 680px);
  height: min(45vw, 520px);
  top: 28%;
  right: -4%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${colors.theme.glowGold} 0%,
    transparent 70%
  );
  pointer-events: none;
  animation: ${drift} 22s ease-in-out infinite reverse;
`;

const GlowC = styled.div`
  position: absolute;
  width: min(40vw, 560px);
  height: min(35vw, 460px);
  top: 0;
  left: 55%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    ${colors.theme.glowLilac} 0%,
    transparent 72%
  );
  pointer-events: none;
  opacity: 0.85;
`;

const TopContainer = styled.div`
  flex-grow: 1;
  position: relative;
  z-index: 2;
`;

const TextContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 110px;
  animation: ${fadeUp} 0.9s ease both;
`;

const Eyebrow = styled.div`
  font-size: clamp(0.95rem, 1.4vw, 1.15rem);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.theme.accent};
  margin-bottom: 14px;
`;

const MainTitleText = styled.div`
  position: relative;
  font-size: clamp(2rem, 4.2vw, 3.1rem);
  color: ${colors.theme.ink};
  font-weight: 400;
  z-index: 2;
  margin-bottom: 18px;
  letter-spacing: -0.02em;
`;

const Brand = styled.span`
  font-weight: 900;
  color: ${colors.theme.ink};
  background: linear-gradient(
    120deg,
    ${colors.theme.ink} 40%,
    ${colors.theme.accent} 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const MainBodyText = styled.div`
  font-size: 17px;
  color: ${colors.grayscale.$03};
  line-height: 1.7;
`;

const Bold900 = styled.span`
  font-weight: 900;
  color: ${colors.theme.ink};
`;

const BottomContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  height: calc(100vh - 280px);
  position: relative;
  z-index: 1;
`;

const Picture = styled.div`
  background-image: url("/images/pngs/배경투명흑백.png");
  background-size: contain;
  background-position: center bottom;
  background-repeat: no-repeat;
  width: 100%;
  height: 100%;
  mask-image: linear-gradient(to top, transparent 0%, black 18%);
`;

const UpdateText = styled.div`
  position: absolute;
  bottom: 28px;
  left: 40px;
  font-size: 15px;
  color: ${colors.theme.muted};
  z-index: 2;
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
