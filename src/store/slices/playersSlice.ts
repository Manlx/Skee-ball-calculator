import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { LocalStorageToggleStateKey } from "../../components/LocalStorageToggle";
import { standardizeDateTime } from "../../helpers/date-utils";

export type Player = {
  name: string
  score: {
    value: number
    when: Date
    id: string
  }[]
  id: string
}

export type PlayersState = {
  players: Player[];
  activePlayer?: Player;
}

export const initialPlayersState: PlayersState = {
  players: [
    {
      id: crypto.randomUUID(),
      name: "Jaco",
      score: []
    }
  ],
}

const usingLocalStorage = Boolean(localStorage.getItem(LocalStorageToggleStateKey))

const PlayerSliceLocalStorageKey = "PlayerStateData"

const syncDataToStorage = (data: unknown) => {

  if (usingLocalStorage) {

    localStorage.setItem(PlayerSliceLocalStorageKey, JSON.stringify(data))
  }
}

export const playersSlice = createSlice({
  initialState: usingLocalStorage ? JSON.parse(localStorage.getItem(PlayerSliceLocalStorageKey) ?? JSON.stringify(initialPlayersState)) as PlayersState : initialPlayersState,
  name: "PlayersState",
  reducers: {
    addPlayer: (currentState, action: PayloadAction<{ newPlayerName: string }>) => {

      currentState.players.push({
        name: action.payload.newPlayerName,
        id: crypto.randomUUID(),
        score: []
      })

      syncDataToStorage(currentState)
    },
    removePlayer: (currentState, action: PayloadAction<{ playerIdToRemove: string }>) => {

      currentState.players.splice(

        currentState.players.findIndex((player) => {

          return player.id === action.payload.playerIdToRemove
        }),
        1
      )

      syncDataToStorage(currentState)
    },
    setActivePlayer: (currentState, action: PayloadAction<{ playerIdForNomination: string }>) => {

      currentState.activePlayer = currentState.players.find((player) => player.id === action.payload.playerIdForNomination)
    },
    addScore: (currentState, action: PayloadAction<{ amount: number, when?: Date, playerId?: string, scoreId?: string }>) => {

      const whenScoreWasAchieved = action.payload.when === undefined ? new Date() : action.payload.when;

      const newScoreId = action.payload.scoreId === undefined ? crypto.randomUUID() : action.payload.scoreId

      if (action.payload.playerId) {

        const targetPlayer = currentState.players.find(player => player.id === action.payload.playerId);

        if (!targetPlayer) {

          console.error(`Player was not found with id: ${action.payload.playerId} to add score ${action.payload.amount} on ${standardizeDateTime(whenScoreWasAchieved)}`)
          return;
        }

        targetPlayer.score.push({
          value: action.payload.amount,
          when: whenScoreWasAchieved,
          id: newScoreId
        })
      } else {

        if (!currentState.activePlayer) {

          console.error(`No player id was passed, and no active player is selected to add score ${action.payload.amount} on ${standardizeDateTime(whenScoreWasAchieved)}`)
          return
        }

        currentState.activePlayer.score.push({
          value: action.payload.amount,
          when: whenScoreWasAchieved,
          id: newScoreId
        })
      }
    }
  }
})