import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { colors } from '../constants/index';
import Afun from './projects/Afun';
import DontStop from './projects/DontStop';
import Metagallery from './projects/Metagallery';
import Portfolio from './projects/Portfolio';
import TailorMadeTrip from './projects/TailorMadeTrip';
import GuideMe from './projects/Guide-Me';
import LabangTalkTalk from './projects/LabangTalkTalk';
import Muonga from './projects/Muonga';
import Mbmo from './projects/Mbmo';

interface ProjectProps {
  onHeightChange?: (height: number) => void;
}

const Project = ({ onHeightChange }: ProjectProps) => {
  const [filter, setFilter] = useState('All');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      if (containerRef.current && onHeightChange) {
        const height = containerRef.current.scrollHeight;
        onHeightChange(height);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [onHeightChange, filter]);

  const renderContent = () => {
    const components = [
      { component: <LabangTalkTalk />, type: 'Company' },
      { component: <Muonga />, type: 'Company' },
      { component: <Afun />, type: 'Company' },
      { component: <Metagallery />, type: 'Company' },
      { component: <GuideMe />, type: 'Company' },
      { component: <Mbmo />, type: 'Side' },
      { component: <Portfolio />, type: 'Side' },
      { component: <DontStop />, type: 'Side' },
      { component: <TailorMadeTrip />, type: 'Side' },
    ];

    return components
      .filter(item => filter === 'All' || item.type === filter)
      .map((item, index) => <ChildContainer key={index}>{item.component}</ChildContainer>);
  };

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
  };

  return (
    <AllContainer ref={containerRef}>
      <FilterContainer>
        <FilterButton onClick={() => handleFilterChange('All')} $active={filter === 'All'}>
          All
        </FilterButton>
        <FilterButton onClick={() => handleFilterChange('Company')} $active={filter === 'Company'}>
          Company
        </FilterButton>
        <FilterButton onClick={() => handleFilterChange('Side')} $active={filter === 'Side'}>
          Side
        </FilterButton>
      </FilterContainer>
      <ContainerWrapper>{renderContent()}</ContainerWrapper>
    </AllContainer>
  );
};

export default Project;

interface FilterButtonProps {
  $active: boolean;
}

const AllContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-direction: column;
  min-height: 1000px;
  height: auto;
  padding-bottom: 48px;
  position: relative;
`;

const FilterContainer = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid ${colors.theme.line};
  padding: 10px 14px;
  border-radius: 999px;
  display: flex;
  gap: 8px;
  margin-bottom: 30px;
  box-shadow: 0 8px 24px rgba(16, 18, 21, 0.05);
`;

const FilterButton = styled.button<FilterButtonProps>`
  padding: 10px 18px;
  border: none;
  border-radius: 999px;
  background-color: ${({ $active }) => ($active ? colors.theme.accent : "transparent")};
  color: ${({ $active }) => ($active ? colors.secondary.white : colors.grayscale.$03)};
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
  font-size: 14px;
  font-weight: 700;

  &:hover {
    background-color: ${({ $active }) => ($active ? colors.theme.accent : colors.theme.surfaceSoft)};
    color: ${({ $active }) => ($active ? colors.secondary.white : colors.theme.ink)};
  }
`;

const ContainerWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding-left: 24px;
`;

const ChildContainer = styled.div`
  width: 300px;
  height: 400px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${colors.theme.surface};
  border: 1px solid ${colors.theme.line};
  border-radius: 16px;
  box-shadow: 0 10px 28px rgba(16, 18, 21, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 36px rgba(62, 134, 217, 0.14);
  }
`;
