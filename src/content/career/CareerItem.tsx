import styled from "styled-components";
import { colors } from "../../constants/index";
import { CareerItem as CareerItemType } from "./CareerData";
import { useState } from "react";

interface CareerItemProps {
  career: CareerItemType;
}

const CareerItem = ({ career }: CareerItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <AllContainer>
      <ContentArea>
        <TopContent>
          <DateText>{career.date}</DateText>
          <CompanyContainer>
            <Icon $imageUrl={career.iconPath} />
            <CompanyBox>
              <CompanyName>{career.companyName}</CompanyName>
              <Position>{career.position}</Position>
            </CompanyBox>
          </CompanyContainer>
        </TopContent>

        <BottomContent $isOpen={isOpen}>
          <WorkList>
            회사 및 서비스 소개
            {career.companyIntro.map((intro, index) => (
              <GrayText key={index}>{intro}</GrayText>
            ))}
          </WorkList>

          <WorkList>
            담당업무
            {career.responsibilities.map((responsibility, index) => (
              <div key={index}>
                <GrayText>
                  {responsibility.title}
                  <TextUl>
                    {responsibility.items.map((item, itemIndex) => (
                      <GrayText key={itemIndex}>{item}</GrayText>
                    ))}
                  </TextUl>
                </GrayText>
              </div>
            ))}
          </WorkList>
        </BottomContent>
      </ContentArea>

      <DetailButton onClick={handleClick}>
        <DetailButtonText>
          {isOpen ? "간단히보기" : "자세히보기"}
        </DetailButtonText>
      </DetailButton>
    </AllContainer>
  );
};

export default CareerItem;

interface IconProps {
  $imageUrl: string;
}

const AllContainer = styled.div`
  width: min(520px, 100%);
  height: auto;
  min-height: 250px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid ${colors.theme.line};
  padding: 24px;
  border-radius: 18px;
  display: grid;
  grid-template-rows: 1fr auto;
  align-items: center;
  box-shadow: 0 10px 32px rgba(16, 18, 21, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(62, 134, 217, 0.45);
    box-shadow: 0 16px 40px rgba(62, 134, 217, 0.12);
  }
`;

const ContentArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const TopContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding-bottom: 16px;
`;

const DateText = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${colors.theme.accent};
  margin-bottom: 10px;
`;

const CompanyContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const Icon = styled.div<IconProps>`
  width: 50px;
  height: 50px;
  background-image: url(${(props) => props.$imageUrl});
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  margin-right: 12px;
`;

const CompanyBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 6px;
`;

const CompanyName = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: ${colors.theme.ink};
`;

const Position = styled.div`
  font-size: 14px;
  color: ${colors.grayscale.$04};
`;

const DetailButton = styled.div`
  align-self: center;
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 8px;
`;

const DetailButtonText = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: ${colors.theme.accent};
  cursor: pointer;
`;

const BottomContent = styled.div<{ $isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  max-height: ${(props) => (props.$isOpen ? "1000px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease;
  opacity: ${(props) => (props.$isOpen ? "1" : "0")};
  width: 100%;
`;

const WorkList = styled.ul`
  font-size: 14px;
  font-weight: 700;
  color: ${colors.theme.ink};
  padding-left: 4px;
  margin: 0 0 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const GrayText = styled.li`
  font-size: 14px;
  font-weight: 400;
  color: ${colors.grayscale.$03};
  list-style-type: disc;
  line-height: 1.55;
  margin-left: 18px;
`;

const TextUl = styled.ul`
  padding-left: 18px;
  list-style-type: circle;
`;
