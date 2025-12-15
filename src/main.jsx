import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Profile from './App.jsx'
import {OrderList} from './App.jsx'
import {UnOrderList} from './App.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Profile /> */}
    <OrderList/>
    <UnOrderList/>
  </StrictMode>,
)
