import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import StateCard from './components/StateCard'
function App() {
  return (
    <Routes>
      <Route path='/' element={<Signup></Signup>} />
      <Route path='/Login' element={<Login></Login>} />
      <Route path='/Dashboard' element={<Dashboard></Dashboard>}/>
      <Route path='/StateCard' element={<StateCard></StateCard>}/>
    </Routes>
  )
}

export default App

