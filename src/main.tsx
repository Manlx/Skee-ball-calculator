import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

import { Provider } from 'react-redux'
import { store } from './store/store.ts'

if (document.getElementById('root')) {

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>,
  )
}
else {

  const errorParagraph = document.createElement("p");

  errorParagraph.innerText = "No root was found"

  document.getElementsByTagName("body").item(0)?.appendChild(
    errorParagraph
  )
}