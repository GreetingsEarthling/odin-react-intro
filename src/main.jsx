import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Greeting from "./Greeting.jsx";
import JasonsFavFood from './Food.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Greeting />
    <JasonsFavFood />
  </StrictMode>,
)
