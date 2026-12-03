import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { LocalStorageToggleStateKey } from "../../components/LocalStorageToggle";

export type Player = {
  name: string
  score: number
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
      score: 0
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
        score: 0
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
    }
  }
})