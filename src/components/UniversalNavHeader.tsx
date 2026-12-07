import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import styled from "styled-components";
import { MappedRoutes } from "../MainRouter";

const NavContainer = styled.div`
  display: flex;
  justify-content: space-evenly;
  align-items: center;

  width: 90%;
  padding: 0.5rem;

  border-color: cyan;
  border-style: solid;
  border-width: 0 0 2px 0;
`

const HeaderContainer = styled.div`
  position: absolute;
  top: 1rem;
  left: 0;
  width: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
  
  flex-direction: column;
`

const playerSelector = (rootState: RootState) => rootState.playersState

export const UniversalNav: React.FC = () => {

  const playerState = useSelector<RootState, ReturnType<typeof playerSelector>>(playerSelector)

  const navigate = useNavigate()

  const navigateTo = (path: string) => {

    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    navigate(path)
  }

  return (
    <HeaderContainer>
      <NavContainer>
        <a onClick={() => navigateTo(MappedRoutes.PlayerManagement)}>Manage Players</a>
        <a onClick={() => navigateTo(MappedRoutes.PlayRound)}>Play</a>
      </NavContainer>
      <NavContainer>
        <p>Current player: {playerState.activePlayer?.name ?? 'None'}</p>
        <p>Count: {playerState.players.length}</p>
      </NavContainer>
    </HeaderContainer>
  );
}