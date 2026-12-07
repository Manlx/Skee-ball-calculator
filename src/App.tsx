import "./App.css"
import { LocalStorageToggle } from "./components/LocalStorageToggle";
import { UniversalNav } from "./components/UniversalNavHeader";

function App() {

  return (
    <>
      <LocalStorageToggle></LocalStorageToggle>
      <UniversalNav></UniversalNav>
    </>
  )
}

export default App
