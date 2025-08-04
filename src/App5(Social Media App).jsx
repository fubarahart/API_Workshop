//Video 073 / 074

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Components/Header'
import Layout from './Components/Layout'
import './AppSocialMediaApp.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Profile from './Components/Profile'
import SignIn from './Components/SignIn2'
import { ToastContainer } from 'react-toastify'
import ProtectedRoute from './Components/ProtectedRoute'

function App() {
  const [user,setUser]=useState(null)
  console.log(user)
  return (
    <>
    <Header user={user}/>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={
        <ProtectedRoute user={user}>
          <Layout user={user} />
        </ProtectedRoute>
        }>
        <Route index element={<Home user={user}/>}/>
        <Route path='/profile' element={<Profile  user={user} />} />
      </Route>
      <Route path='/signin2' element={<SignIn setUser={setUser} />} />      
    </Routes>
    </BrowserRouter>
     <ToastContainer position='top-right'/>
    </>
  )
}

export default App
