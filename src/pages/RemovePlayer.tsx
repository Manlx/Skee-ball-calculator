import { useDispatch, useSelector } from "react-redux"
import { playersSlice } from "../store/slices/playersSlice";
import { UniversalNav } from "../components/UniversalNavHeader";

const playerSelector = (state: RootState) => state.playersState.players

export const RemovePlayer: React.FC = () => {

  const players = useSelector<RootState, ReturnType<typeof playerSelector>>(playerSelector);

  const dispatch = useDispatch()

  return (
    <>
      <UniversalNav />
      {players.map(player => {

        const onRemovePlayerClick = () => {

          dispatch(playersSlice.actions.removePlayer({ playerIdToRemove: player.id }))
        }

        return (

          <button
            key={player.id}
            onClick={onRemovePlayerClick}>
            Remove {player.name}
          </button>
        )
      })}
    </>
  )
}