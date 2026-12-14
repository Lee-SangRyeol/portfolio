import styled from "styled-components";
import { colors } from "../constants/index";
import Section1 from "../sections/Section1";
import Section2 from "../sections/Section2";
import Section3 from "../sections/Section3";
import Section4 from "../sections/Section4";

interface LabelProps {
  $dataLabel: string;
}

export default function Home() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <ContactContainer>
        <ScrollButton
          onClick={scrollToTop}
          $dataLabel="맨 위로"
          aria-label="맨 위로"
          type="button"
        >
          ︿
        </ScrollButton>
      </ContactContainer>
    </Container>
  );
}

const Container = styled.div`
  min-height: 200vh;
  background: ${colors.theme.surface};
`;

const ContactContainer = styled.div`
  position: fixed;
  bottom: 60px;
  right: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  flex-direction: column;
  gap: 20px;
  z-index: 100;
`;

const ScrollButton = styled.button<LabelProps>`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  font-size: 26px;
  font-weight: 800;
  padding-bottom: 12px;
  background-color: ${colors.theme.accent};
  color: ${colors.secondary.white};
  border: none;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  box-shadow: 0 10px 28px rgba(62, 134, 217, 0.35);
  z-index: 100;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 14px 36px rgba(62, 134, 217, 0.45);
  }
`;
