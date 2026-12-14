import styled from "styled-components";
import { colors } from "../../constants";

interface ImgProps {
  $imageUrl: string;
}

export const Background = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9998;
`;

export const Container = styled.div`
  width: calc(100% - 300px);
  height: calc(100% - 80px);
  padding-bottom: 60px;
  background-color: ${colors.theme.surface};
  border: 1px solid ${colors.theme.line};
  box-shadow: 0 18px 50px rgba(16, 18, 21, 0.16);
  overflow-y: auto;
  border-radius: 18px;
`;

export const Header = styled.div`
  height: 180px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  background:
    radial-gradient(700px 260px at 80% 0%, ${colors.theme.glowSky}, transparent 70%),
    ${colors.theme.surfaceSoft};
  border-bottom: 1px solid ${colors.theme.line};
  padding: 20px;
`;

export const Title = styled.div`
  font-size: 36px;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: ${colors.theme.ink};
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: ${colors.theme.ink};
  cursor: pointer;
  position: absolute;
  top: 20px;
  right: 30px;
`;

export const ContentArea = styled.div`
  padding: 20px 200px;
`;

export const TopContent = styled.div`
  font-size: 16px;
  color: ${colors.grayscale.$01};
  text-align: center;
  line-height: 30px;
  padding: 0px 30px 20px 30px;
  border-bottom: 1px solid black;
  margin-bottom: 50px;
`;

export const ContentBody = styled.div``;

export const ContentBox = styled.div`
  margin-bottom: 80px;
`;

export const ContentBoxTitle = styled.div`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 25px;
`;

export const Ul = styled.ul`
  width: 100%;
  height: 100%;
  background-color: ${colors.grayscale.$09};
  margin-bottom: 5px;
`;

export const UlText = styled.ul`
  font-size: 18px;
  font-weight: 400;
  line-height: 40px;
  padding: 5px 20px;
  cursor: pointer;
  &:hover {
    background-color: ${colors.grayscale.$08};
  }
`;

export const Li = styled.li<{ isVisible: boolean }>`
  background-color: ${colors.grayscale.$10};
  font-size: 16px;
  line-height: 25px;
  list-style-type: disc;
  display: ${({ isVisible }) => (isVisible ? "list-item" : "none")};
  list-style-position: inside;
  padding-left: 15px;
`;

export const Text = styled.li`
  font-size: 20px;
  line-height: 30px;
  list-style-type: disc;
  list-style-position: inside;
  padding-left: 15px;
`;

export const GrayText = styled.div`
  font-size: 18px;
  line-height: 30px;
  padding-left: 15px;
  color: ${colors.grayscale.$04};
`;

export const ImgText = styled.div`
  font-size: 16px;
  line-height: 30px;
  padding-left: 15px;
  color: ${colors.grayscale.$07};
`;

export const WorkImg = styled.div<ImgProps>`
  width: 220px;
  height: 150px;
  background-image: url(${(props) => props.$imageUrl});
  background-size: 200px 150px;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 5px;
  cursor: pointer;
`;

export const ImgContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;
  flex-wrap: wrap;
`;

export const ImgBox = styled.div``;

export const ImageModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

export const ImageModalContent = styled.div`
  width: calc(100% - 300px);
  height: calc(100% - 80px);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  img {
    max-width: 100%;
    max-height: 100%;
    border-radius: 10px;
    cursor: pointer;
  }
`;
