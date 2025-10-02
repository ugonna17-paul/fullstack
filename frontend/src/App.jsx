import React from 'react'
import { Signup } from './pages/Signup'
// import App from ''
import { ToastContainer} from 'react-toastify'
import { Route,Routes } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Product from './pages/Product'

const App = () => {
  return (
    <div>
    <ToastContainer />
      <Routes>
          <Route path='/' element={<Signup />}/>
          <Route path='/login' element={<Login />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/product' element={<Product />} />
      </Routes>
      
    </div>
  )
}

export default App
