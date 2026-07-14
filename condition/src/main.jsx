import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Condition from './Condition.jsx'
import Ternary from './Ternary.jsx'
import LogicalAnd from './LogicalAnd.jsx'

import Login from './Login.jsx'
import LightDark from './LightDark.jsx'

import DateTime from './DateTime.jsx'
import Marks from './Marks.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Condition/>

    <Ternary/>

    <LogicalAnd/>

    


    <Login/>

    <LightDark/>

    <DateTime/>

    <Marks/>


    <Gallary
    imgSrc="https://static.vecteezy.com/system/resources/previews/000/497/579/original/male-student-icon-design-vector.jpg"
    name="Student logo"
    />

     <Gallary
    imgSrc="https://static.vecteezy.com/system/resources/previews/000/497/579/original/male-student-icon-design-vector.jpg"
    name="Student logo1"
    />



  </StrictMode>,
)
