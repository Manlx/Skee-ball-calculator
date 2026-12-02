import { useDispatch, useSelector } from "react-redux"
import "./App.css"
import { useRef } from "react"
import { playersSlice } from "./store/slices/playersSlice"
import { LocalStorageToggle } from "./components/LocalStorageToggle";

const useSelectorSelector = (state: RootState) => state.playersState.players;

function App() {

  const players = useSelector<
    RootState,
    ReturnType<typeof useSelectorSelector>
  >(useSelectorSelector)

  const dispatch = useDispatch<AppDispatch>()

  const playerInputRef = useRef<HTMLInputElement | null>(null)

  const addPlayerClick = () => {

    if (!playerInputRef.current) {

      return;
    }

    dispatch(playersSlice.actions.addPlayer({
      newPlayerName: playerInputRef.current.value
    }))

  }

  return (
    <>
      <LocalStorageToggle></LocalStorageToggle>
      {players.map(player => (

        <div
          key={player.id}>

          <p>{player.name}</p>

          <button onClick={() => {
            dispatch(playersSlice.actions.removePlayer({ playerIdToRemove: player.id }))
          }}> Delete Player</button>
        </div>
      ))}

      <button
        onClick={addPlayerClick}>
        Add user
      </button>

      <input
        ref={playerInputRef}
        type="text" />
    </>
  )
}

export default App
