//Video 070
import { useState } from 'react'

import NavBar from './Components/NavBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProductList from './Components/ProductList';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  

  return (
    <>
    <NavBar />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} /> 
        <Route path='/details/:id' element={<ProductDetails/>}/>       
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
