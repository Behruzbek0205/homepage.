import React from 'react'
import Login from './pages/log/LogIn'
import Home from './pages/home/Home'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
     </Routes>
    </div>
  )
}

export default App