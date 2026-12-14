import styled, { keyframes } from "styled-components";
import { colors } from "../constants/index";

interface SkillToolsIconProps {
  $imageUrl: string;
}

const Section2 = () => {
  return (
    <Container>
      <TopTitle>About Me</TopTitle>
      <IntroduceContainer>
        <Memoticon />
        <IntroduceTextBox>
          <IntroduceText>
            ✔ <Highlight>인내심</Highlight>이 많고
            <Highlight> 통찰력</Highlight>과 <Highlight>직관력</Highlight>이
            뛰어나며,
            <Highlight> 화합</Highlight>을 추구합니다.
          </IntroduceText>
          <IntroduceText>
            ✔ 내가 <Highlight>지금</Highlight> 무엇을
            <Highlight> 해야하는지</Highlight> 알고, 맡은 일에
            <Highlight> 책임감</Highlight>을 가지고 마무리합니다.
          </IntroduceText>
          <IntroduceText>
            ✔ 수용가능한 <Highlight>일정산출</Highlight> 능력으로 협업시 장점이
            드러납니다.
          </IntroduceText>
          <IntroduceText>
            ✔ <Highlight>의사소통</Highlight>능력이 뛰어나 다른 직군과의
            <Highlight> 다리</Highlight> 역할 또한 잘 수행합니다.
          </IntroduceText>
        </IntroduceTextBox>
      </IntroduceContainer>
      <InterviewContainer>
        <SectionTitle>Interview</SectionTitle>
        <InterviewBox>
          <InterviewQuestion>
            Q. 본인을 웹 개발자라고 소개하는 이유는?
          </InterviewQuestion>
          <InterviewAnswer>
            중요한 건 &apos;직무&apos;라고 생각합니다. <br />
            이전 회사에 근무하기 전에는 &apos;백엔드 개발자&apos;라고 저를
            소개했습니다. 하지만 &apos;풀스택 개발자&apos;로 취업을 하게 되었고,
            &apos;어드민 페이지&apos;를 맡아서 개발하게 되었습니다. &apos;어드민
            페이지 개발자&apos;라고 불리면서 책임감을 갖게 되었고, 프론트엔드와
            백엔드에 얽매이지 않고 성장할 수 있었습니다. 저는 하나의 웹 서비스를
            개발하는 개발자로써 저를 &quot;--회사의 --개발자&quot;입니다.라고
            소개하고 싶습니다.
          </InterviewAnswer>
        </InterviewBox>
        <InterviewBox>
          <InterviewQuestion>
            Q. 일을하며 중요하다고 생각하는 것들은?
          </InterviewQuestion>
          <InterviewAnswer>
            &apos;시간&apos;과 &apos;책임감&apos; 그리고 &apos;존중&apos;을 기반으로
            한 &apos;오너십&apos;이라고 생각합니다.
            <br /> 일을 할 때 주체로써 책임감을 가지고 일해야한다고 생각합니다.
            정해진 기한 내에 각자 맡은 일을 소화해 내야하는 회사의 업무 특성상
            개개인에게 주어진 시간과 책임감을 가지고 일해야하며, 서로 존중하는
            태도는 다른 무엇보다 중요하다고 생각합니다.
          </InterviewAnswer>
        </InterviewBox>
      </InterviewContainer>
      <SkillToolsContainer>
        <SectionTitle>Skill {"&"} Tools</SectionTitle>
        <SkillToolsArea>
          <div>
            <SkillToolsTitle>FrontEnd</SkillToolsTitle>
            <SkillToolsBox>
              <SkillToolsBody>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/react.webp" />
                  <Dash />
                  <SkillToolsText>React</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/next.png" />
                  <Dash />
                  <SkillToolsText>next.js</SkillToolsText>
                </SkillToolsDetailBox>
              </SkillToolsBody>
            </SkillToolsBox>
          </div>

          <div>
            <SkillToolsTitle>BackEnd</SkillToolsTitle>
            <SkillToolsBox>
              <SkillToolsBody>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/nodejs.png" />
                  <Dash />
                  <SkillToolsText>node.js</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/express.png" />
                  <Dash />
                  <SkillToolsText>express</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/graphQL.png" />
                  <Dash />
                  <SkillToolsText>graphQL</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/nestjs.svg" />
                  <Dash />
                  <SkillToolsText>NestJS</SkillToolsText>
                </SkillToolsDetailBox>
              </SkillToolsBody>
            </SkillToolsBox>
          </div>

          <div>
            <SkillToolsTitle>DateBase</SkillToolsTitle>
            <SkillToolsBox>
              <SkillToolsBody>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/mysql.png" />
                  <Dash />
                  <SkillToolsText>MySql</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/mongo.webp" />
                  <Dash />
                  <SkillToolsText>MongoDB</SkillToolsText>
                </SkillToolsDetailBox>
                <SkillToolsDetailBox>
                  <SkillToolsIcon $imageUrl="/images/icon/Postgresql.svg" />
                  <Dash />
                  <SkillToolsText>Postgresql</SkillToolsText>
                </SkillToolsDetailBox>
              </SkillToolsBody>
            </SkillToolsBox>
          </div>
        </SkillToolsArea>
      </SkillToolsContainer>
    </Container>
  );
};

export default Section2;

const rise = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  background:
    radial-gradient(
      900px 520px at 12% 0%,
      ${colors.theme.glowSky},
      transparent 65%
    ),
    radial-gradient(
      700px 480px at 100% 40%,
      ${colors.theme.glowGold},
      transparent 70%
    ),
    ${colors.theme.surfaceSoft};
  width: 100%;
  padding: 64px 80px 80px;
  position: relative;
  min-height: 210vh;
  z-index: 20;
  isolation: isolate;
  border-top: 1px solid ${colors.theme.line};
`;

const TopTitle = styled.div`
  color: ${colors.theme.ink};
  font-size: clamp(2.4rem, 4vw, 3.4rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  margin-bottom: 28px;
`;

const IntroduceContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 24px;
  margin-bottom: 72px;
  animation: ${rise} 0.7s ease both;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const Memoticon = styled.div`
  background-image: url("/images/pngs/미모티콘.png");
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  width: min(400px, 40vw);
  height: min(400px, 40vw);
  flex-shrink: 0;
`;

const IntroduceTextBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 28px 32px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid ${colors.theme.line};
  border-radius: 18px;
  backdrop-filter: blur(10px);
`;

const IntroduceText = styled.div`
  color: ${colors.grayscale.$02};
  font-size: 20px;
  line-height: 1.65;
  padding-bottom: 14px;

  &:last-child {
    padding-bottom: 0;
  }
`;

const Highlight = styled.span`
  font-weight: 900;
  color: ${colors.theme.accent};
`;

const SectionTitle = styled.div`
  color: ${colors.theme.ink};
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 28px;
`;

const InterviewContainer = styled.div`
  padding: 0 8vw;
  margin-bottom: 96px;
`;

const InterviewBox = styled.div`
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid ${colors.theme.line};
  padding: 28px 32px;
  border-radius: 18px;
  margin-bottom: 24px;
  box-shadow: 0 12px 40px rgba(16, 18, 21, 0.04);
  transition: transform 0.35s ease, box-shadow 0.35s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 48px rgba(62, 134, 217, 0.12);
  }
`;

const InterviewQuestion = styled.div`
  color: ${colors.theme.ink};
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 14px;
`;

const InterviewAnswer = styled.div`
  color: ${colors.grayscale.$03};
  font-size: 16px;
  line-height: 1.75;
`;

const SkillToolsContainer = styled.div`
  padding: 0 8vw;
  position: relative;
`;

const SkillToolsArea = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
`;

const SkillToolsTitle = styled.div`
  color: ${colors.theme.accent};
  margin-bottom: 16px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.02em;
  position: relative;
  z-index: 2;
  width: fit-content;
  padding: 0 6px;
  background: ${colors.theme.surfaceSoft};
`;

const SkillToolsBox = styled.div`
  border: 1.5px solid ${colors.theme.line};
  background: rgba(255, 255, 255, 0.9);
  position: relative;
  z-index: 1;
  min-height: 180px;
  margin-top: -34px;
  padding: 48px 18px 20px;
  display: flex;
  justify-content: center;
  border-radius: 16px;
`;

const SkillToolsBody = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
`;

const SkillToolsDetailBox = styled.div`
  width: 85px;
  height: 110px;
  background: ${colors.theme.surface};
  border: 1px solid ${colors.theme.line};
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${colors.theme.accent};
    transform: translateY(-2px);
  }
`;

const SkillToolsIcon = styled.div<SkillToolsIconProps>`
  width: 52px;
  height: 52px;
  background-image: url(${(props) => props.$imageUrl});
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
`;

const Dash = styled.div`
  width: 48px;
  height: 1px;
  margin: 8px 0;
  background-color: ${colors.theme.line};
`;

const SkillToolsText = styled.div`
  color: ${colors.theme.ink};
  font-size: 13px;
  font-weight: 600;
`;
