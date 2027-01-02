import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/moul/khmer-400.css'
import '@fontsource/noto-sans-khmer/khmer-400.css'
import '@fontsource/noto-sans-khmer/khmer-500.css'
import '@fontsource/noto-sans-khmer/khmer-700.css'
import './tailwind.css'
import App from './App.jsx'

// Load fonts
const link = document.createElement('link')
link.rel = 'stylesheet'
link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap'
document.head.appendChild(link)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
