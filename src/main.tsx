import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/londrina-solid/900.css'
import '@fontsource/pixelify-sans/700.css'
import '@fontsource/caveat/700.css'
import './index.css'
import App from './Routing.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
