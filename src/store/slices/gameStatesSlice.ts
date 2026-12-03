import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { LocalStorageToggleStateKey } from "../../components/LocalStorageToggle"

export type BoardRing = {
  scoreValue: number
  id: RingIds
  x: number,
  y: number
}


export type GameBoard = {
  [key in RingIds]: BoardRing;
}

export enum RingIds {
  TopLeft = "topLeft",
  TopRight = "topRight",
  Bottom = "bottom",
  LowerMiddle = "lowerMiddle",
  Middle = "middle",
  UpperMiddle = "upperMiddle",
  Upper = "upper",
}

export const initialBoardSState: GameBoard = {

  [RingIds.TopLeft]: {
    id: RingIds.TopLeft,
    scoreValue: 100,
    x: 75,
    y: 100,
  },
  [RingIds.TopRight]: {
    id: RingIds.TopRight,
    scoreValue: 100,
    x: 225,
    y: 100,
  },
  [RingIds.Bottom]: {
    id: RingIds.Bottom,
    scoreValue: 10,
    x: 150,
    y: 470
  },
  [RingIds.LowerMiddle]: {
    id: RingIds.LowerMiddle,
    scoreValue: 20,
    x: 150,
    y: 390
  },
  [RingIds.Middle]: {
    id: RingIds.Middle,
    scoreValue: 30,
    x: 150,
    y: 310
  },
  [RingIds.UpperMiddle]: {
    id: RingIds.UpperMiddle,
    scoreValue: 40,
    x: 150,
    y: 230,
  },
  [RingIds.Upper]: {
    id: RingIds.Upper,
    scoreValue: 50,
    x: 150,
    y: 150
  }
}

const usingLocalStorage = Boolean(localStorage.getItem(LocalStorageToggleStateKey))

const GameBoardSliceLocalStorageKey = "GameBoardStateData"

// Implement this for 
const syncDataToStorage = (data: unknown) => {

  if (usingLocalStorage) {

    localStorage.setItem(GameBoardSliceLocalStorageKey, JSON.stringify(data))
  }
}

export const gameBoardSlice = createSlice({
  initialState: usingLocalStorage ? JSON.parse(localStorage.getItem(GameBoardSliceLocalStorageKey) ?? JSON.stringify(initialBoardSState)) as GameBoard : initialBoardSState,
  name: "GameBoardState",
  reducers: {
    updateRingValue: (currentState, action: PayloadAction<{
      ringID: RingIds,
      newValue: number
    }>) => {

      currentState[action.payload.ringID].scoreValue = action.payload.newValue

      syncDataToStorage(currentState)
    }
  }
})