import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store.ts'
import { RouterProvider } from 'react-router'
import { MainRouter } from './MainRouter.tsx'

if (document.getElementById('root')) {

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={store}>
        <RouterProvider router={MainRouter}>

        </RouterProvider>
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