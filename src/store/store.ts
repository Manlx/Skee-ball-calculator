import { configureStore } from '@reduxjs/toolkit';

import {
  playersSlice
} from './slices/playersSlice';
import { gameBoardSlice } from './slices/gameStatesSlice';

export const store = configureStore({
  reducer: {
    playersState: playersSlice.reducer,
    gameBoardState: gameBoardSlice.reducer
  },
});
