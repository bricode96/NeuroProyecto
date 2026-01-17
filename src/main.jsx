import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Neuro } from './Neuro.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Neuro />
    </BrowserRouter>
  </StrictMode>,
)
