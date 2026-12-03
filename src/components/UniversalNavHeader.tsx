import styled from "styled-components";

const UniversalNavContainer = styled.div`
  display: flex;
  justify-content: space-evenly;
  align-items: center;

  position: absolute;
  top: 1rem;
  left: 0;
  width: 100%;
`

export const UniversalNav: React.FC = () => {

  return (
    <UniversalNavContainer>
      <a href="/player-management">Players</a>
      <a href="/play-round">Play</a>
    </UniversalNavContainer>
  );
}