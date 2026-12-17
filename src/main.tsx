import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "reend-components/styles.css";
import './index.css'
import App from './App.tsx'
// main.tsx (repeat for 500, 600, 700)
import '@fontsource/inter/400.css'
import '@fontsource/orbitron/400.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
