import { createBrowserRouter } from "react-router";
import App from "./App";
import { PlayerManagement } from "./pages/PlayerManagement";
import { PlayRound } from "./pages/PlayRound";

export const MainRouter = createBrowserRouter([
  {
    path: '*',
    element: <App></App>
  },
  {
    path: '/player-management',
    element: <PlayerManagement></PlayerManagement>
  },
  {
    path: '/play-round',
    element: <PlayRound></PlayRound>
  }
])