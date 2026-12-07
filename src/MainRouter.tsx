import { createBrowserRouter } from "react-router";
import App from "./App";
import { AddPlayer, PlayerManagement, PlayRound, RemovePlayer, SelectCurrentPlayer } from "./pages";

export enum MappedRoutes {
  Home = '/home',
  PlayerManagement = '/player-management',
  PlayRound = '/play-round',
  SelectCurrentPlayer = '/select-current-player',
  RemovePlayer = '/remove-player',
  AddPlayer = '/add-player'
}

export const MainRouter = createBrowserRouter([
  {
    path: '*',
    element: <App />
  },
  {
    path: MappedRoutes.PlayerManagement,
    element: <PlayerManagement />
  },
  {
    path: MappedRoutes.PlayRound,
    element: <PlayRound />
  },
  {
    path: MappedRoutes.SelectCurrentPlayer,
    element: <SelectCurrentPlayer />
  },
  {
    path: MappedRoutes.RemovePlayer,
    element: <RemovePlayer />
  },
  {
    path: MappedRoutes.AddPlayer,
    element: <AddPlayer />
  }
])