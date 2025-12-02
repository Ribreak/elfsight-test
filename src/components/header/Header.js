import styled from 'styled-components';
import { Logo } from './Logo';
import { FilterBar } from '../filterBar/FilterBar';

export function Header() {
  return (
    <HeaderContainer>
      <Logo />
      <FilterBar />
    </HeaderContainer>
  );
}

const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;

  @media (max-width: 950px) {
    flex-direction: column;
    gap: 30px;
  }
`;
