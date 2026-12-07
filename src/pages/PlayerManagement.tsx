import styled from "styled-components"
import { UniversalNav } from "../components/UniversalNavHeader"
import { useNavigate } from "react-router"
import { MappedRoutes } from "../MainRouter"

const PlayerManagementButton = styled.button`
  width: 100%;
  padding: 0.5rem;
`

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 0.25rem;
  width: 60%;
`

export const PlayerManagement: React.FC = () => {

  const navigate = useNavigate()

  const navigateTo = (path: string) => {

    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    navigate(path)
  }

  return (
    <>
      <UniversalNav></UniversalNav>
      <ButtonContainer>
        <PlayerManagementButton onClick={() => navigateTo(MappedRoutes.SelectCurrentPlayer)}>Select current player</PlayerManagementButton>
        <PlayerManagementButton onClick={() => navigateTo(MappedRoutes.AddPlayer)}>Add player</PlayerManagementButton>
        <PlayerManagementButton onClick={() => navigateTo(MappedRoutes.RemovePlayer)}>Remove player</PlayerManagementButton>
      </ButtonContainer>
    </>
  )
}