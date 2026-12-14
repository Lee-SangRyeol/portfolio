import styled from "styled-components";
import { colors } from "../../constants/index";

interface IconProps {
  $imageUrl: string;
}

export const AllContainer = styled.div`
  display: flex;
  align-items: flex-start;
`;

export const GreyContainer = styled.div`
  width: 400px;
  height: 250px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid ${colors.theme.line};
  padding: 20px 0 20px 20px;
  border-radius: 16px 0 0 16px;
`;

export const DateText = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${colors.theme.accent};
  margin-bottom: 12px;
`;

export const TitleBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 10px;
`;

export const Title = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: ${colors.theme.ink};
`;

export const Detail = styled.div`
  font-size: 14px;
  color: ${colors.grayscale.$03};
  margin-bottom: 10px;
`;

export const Line = styled.div`
  width: 100%;
  height: 1px;
  background-color: ${colors.theme.line};
`;

export const BodyList = styled.ul`
  font-size: 14px;
  color: ${colors.grayscale.$03};
  padding-left: 20px;
  margin: 10px 0 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const GrayText = styled.li`
  font-size: 14px;
  color: ${colors.grayscale.$03};
  list-style-type: disc;
  line-height: 1.7;
`;

export const TextUl = styled.ul`
  padding-left: 20px;
  list-style-type: circle;
`;

export const IconBackGround = styled.div`
  background: linear-gradient(
    160deg,
    ${colors.theme.accent} 0%,
    #2f6fbf 100%
  );
  width: 150px;
  height: 250px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 118px);
  border-radius: 0 16px 16px 0;
  padding-top: 20px;
`;

export const Icon = styled.div<IconProps>`
  width: 100px;
  height: 100px;
  padding: 10px;
  background-image: url(${(props) => props.$imageUrl});
  background-size: 80px 80px;
  background-position: center;
  background-repeat: no-repeat;
  background-color: ${colors.secondary.white};
  border-radius: 14px;
`;
