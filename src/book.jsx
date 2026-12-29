import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/500.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import './index.css'
import Book from './components/Book.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Book />
  </StrictMode>,
)
