import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Sidebar} from './App.jsx'
import { Content } from './App.jsx'
import { Fotter as Fot } from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    <Sidebar/>
    <Content/>
    <Fot/>
  </StrictMode>,
)
