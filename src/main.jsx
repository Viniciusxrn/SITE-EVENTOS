import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter} from 'react-router-dom'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Form from './Form.jsx'
import Home from '../Pages/Home.jsx'
import Login from '../Pages/Login.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route  path='/Evento'  element={<App />} />
        <Route path='/Login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
