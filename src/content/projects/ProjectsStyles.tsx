import styled from "styled-components";
import { colors } from "../../constants";

interface ImgProps {
  $imageUrl: string;
}

export const AllContainer = styled.div`
  width: 300px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  position: relative;

  &:hover {
    justify-content: center;
    align-items: center;
  }
`;

export const DefaultContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const GreyContainer = styled.div`
  width: 300px;
  height: 400px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid ${colors.theme.line};
  padding: 18px;
  border-radius: 16px;
`;

export const MainImg = styled.div<ImgProps>`
  width: 100%;
  height: 170px;
  background-image: url(${(props) => props.$imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 12px;

  ${AllContainer}:hover & {
    display: none;
  }
`;

export const TextContainer = styled.div`
  padding: 16px 6px 0;

  ${AllContainer}:hover & {
    margin-bottom: 24px;
  }
`;

export const Title = styled.div`
  color: ${colors.theme.ink};
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

export const Body = styled.div`
  padding: 0 4px;
`;

export const GrayText = styled.div`
  font-size: 13px;
  color: ${colors.grayscale.$04};
  list-style-type: disc;
  line-height: 1.7;

  ${AllContainer}:hover & {
    display: none;
  }
`;

export const ButtonContainer = styled.div`
  display: none;
  flex-direction: column;
  gap: 10px;

  ${AllContainer}:hover & {
    display: flex;
  }
`;

export const Button = styled.button`
  width: 200px;
  height: 48px;
  padding: 10px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${colors.theme.accent};
  color: ${colors.secondary.white};
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 8px 20px rgba(62, 134, 217, 0.28);

  &:hover {
    transform: translateY(-1px);
  }
`;
