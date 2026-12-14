import React, { useState, useEffect, useCallback } from "react";
import styled from "styled-components";
import { colors } from "../constants/index";
import Career from "../content/Career";
import Project from "../content/Project";
import Education from "../content/Education";

const Section3 = () => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [sectionHeights, setSectionHeights] = useState({
    career: 0,
    project: 0,
    education: 0,
  });

  const updateSectionHeight = useCallback(
    (section: string, height: number) => {
      setSectionHeights((prev) => {
        const key = section as keyof typeof prev;
        if (prev[key] === height) return prev;
        return { ...prev, [section]: height };
      });
    },
    []
  );

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offset = section.getBoundingClientRect().top + window.scrollY;
      const headerOffset = 30;
      const offsetPosition = offset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const sections = ["career", "project", "education"];
    const options = {
      root: null,
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const totalHeight = Math.max(
    sectionHeights.career +
      sectionHeights.project +
      sectionHeights.education +
      200,
    100 * 16
  );

  return (
    <Container $height={totalHeight}>
      <Sidebar>
        <SidebarItem
          onClick={() => scrollToSection("career")}
          $active={activeSection === "career"}
        >
          Career
        </SidebarItem>
        <SidebarItem
          onClick={() => scrollToSection("project")}
          $active={activeSection === "project"}
        >
          Project
        </SidebarItem>
        <SidebarItem
          onClick={() => scrollToSection("education")}
          $active={activeSection === "education"}
        >
          Education
        </SidebarItem>
      </Sidebar>
      <Content>
        <Section id="career">
          <Career
            onHeightChange={(height) => updateSectionHeight("career", height)}
          />
        </Section>
        <Section id="project">
          <Project
            onHeightChange={(height) => updateSectionHeight("project", height)}
          />
        </Section>
        <Section id="education">
          <Education
            onHeightChange={(height) =>
              updateSectionHeight("education", height)
            }
          />
        </Section>
      </Content>
    </Container>
  );
};

export default Section3;

interface ContainerProps {
  $height: number;
}

const Container = styled.div<ContainerProps>`
  width: 100%;
  height: ${(props) => props.$height}px;
  display: flex;
  position: relative;
  background:
    radial-gradient(
      1000px 700px at 0% 0%,
      ${colors.theme.glowSky},
      transparent 55%
    ),
    ${colors.theme.surface};
  z-index: 30;
  isolation: isolate;
  transition: height 0.3s ease-in-out;
  border-top: 1px solid ${colors.theme.line};
`;

const Sidebar = styled.div`
  width: 280px;
  height: 100vh;
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 40px;
  background: transparent;
  z-index: 30;

  @media (max-width: 900px) {
    display: none;
  }
`;

const SidebarItem = styled.div<{ $active: boolean }>`
  color: ${(props) =>
    props.$active ? colors.theme.accent : colors.grayscale.$07};
  font-size: clamp(2rem, 3.2vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 22px;
  cursor: pointer;
  transition: color 0.25s ease, transform 0.25s ease;
  transform: ${(props) => (props.$active ? "translateX(6px)" : "none")};

  &:hover {
    color: ${colors.theme.accent};
  }
`;

const Content = styled.div`
  flex-grow: 1;
  width: calc(100vw - 280px);
  padding: 48px 24px 80px 0;
`;

const Section = styled.div`
  width: min(1200px, 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;
