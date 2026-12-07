import styled from "styled-components"
import { UniversalNav } from "../components/UniversalNavHeader"
import { useRef } from "react"
import { useDispatch } from "react-redux"
import { playersSlice } from "../store/slices/playersSlice"

const PlayerInputContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  gap: 1rem;
`

export const AddPlayer: React.FC = () => {

  const playerNameInputRef = useRef<HTMLInputElement | null>(null)

  const dispatch = useDispatch()

  const onPlayerAddClick = () => {

    if (!playerNameInputRef.current) {

      return;
    }

    dispatch(playersSlice.actions.addPlayer({
      newPlayerName: playerNameInputRef.current.value
    }))
  }

  return (
    <>
      <UniversalNav />

      <PlayerInputContainer>
        <label
          htmlFor="playerInput">Name: </label>
        <input
          ref={playerNameInputRef}
          type="text"
          name=""
          id="playerInput" />

      </PlayerInputContainer>
      <button
        onClick={onPlayerAddClick}>Add Player</button>
    </>
  )
}