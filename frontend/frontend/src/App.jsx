import React from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Navbar from './Layout/Navbar'
import Home from './assets/Pages/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import AddUser from './assets/User/AddUser'
import EditUser from './assets/User/EditUser'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
         <Route path='/adduser' element={<AddUser />}/>
         <Route path='/edituser/:id' element={<EditUser />}/>
      </Routes>
    
    </div>
  )
}

export default App