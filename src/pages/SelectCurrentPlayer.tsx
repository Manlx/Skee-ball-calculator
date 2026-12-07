import { useDispatch, useSelector } from "react-redux"
import { playersSlice } from "../store/slices/playersSlice"
import { useNavigate } from "react-router"
import { MappedRoutes } from "../MainRouter"
import { UniversalNav } from "../components/UniversalNavHeader"

const playerSelector = (state: RootState) => state.playersState.players

export const SelectCurrentPlayer: React.FC = () => {

  const players = useSelector<RootState, ReturnType<typeof playerSelector>>(playerSelector)

  const dispatch = useDispatch<AppDispatch>()

  const navigate = useNavigate()

  return (
    <>
      <UniversalNav />
      {players.map((player, index) => {

        const onPlayerSelect = () => {
          dispatch(playersSlice.actions.setActivePlayer({ playerIdForNomination: player.id }))

          // eslint-disable-next-line @typescript-eslint/no-floating-promises
          navigate(MappedRoutes.PlayerManagement)
        }

        return (

          <button
            onClick={onPlayerSelect}
            key={`${player.id}-${index}`}>
            Select {player.name}
          </button>
        )
      })}
    </>
  )
}