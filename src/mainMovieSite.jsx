import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './indexMoviesite.css'
import App from './App6(Movie Site).jsx'
import { Provider } from 'react-redux'
import { store } from './Redux/storeMovieSite.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
    
  </StrictMode>,
)
