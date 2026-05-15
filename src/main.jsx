import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CricketScoreProvider from './pages/CricketScoreProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CricketScoreProvider>
      <App />
    </CricketScoreProvider>
  </StrictMode>,
)
