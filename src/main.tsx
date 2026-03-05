import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import FrontendAssesment from './FrontendAssesment/index.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FrontendAssesment />
  </StrictMode>,
)
