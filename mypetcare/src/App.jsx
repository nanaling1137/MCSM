import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import ProtectedRoute from './component/login/ProtecctRoute.jsx'
import { AnimalProvider } from './component/components/AnimalContext.jsx'

import MainPage from './component/MainPage.jsx'
import UserLogin from './component/login/Login.jsx'
import UserRegister from './component/login/Register.jsx'
import Salespage from './component/page/Salespage.jsx'
import ProfilePage from './component/page/profilepage.jsx'
import CategoryPage from './component/page/categorypage.jsx'
import ProductDetail from './component/page/ProductDetail.jsx'
import './App.css'

function App() {

  return (
    <AnimalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage/>} />
          <Route path="/login" element={<UserLogin/>} />
          <Route path="/register" element={<UserRegister/>} />
          <Route path="/product" element={<ProtectedRoute><Salespage/></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetail/></ProtectedRoute>} />
          <Route path="/category" element={<CategoryPage/>} />
        </Routes>
      </BrowserRouter>
    </AnimalProvider>
  )
}

export default App
