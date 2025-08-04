//Video 076
import React from 'react';

import './AppShoppingCart.css';
import Productlist from './Components/ProductListshopcart';
import ShoppingCart from './Components/ShoppingCart';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './Components/DashboardShoppingCart';
import NavBar from './Components/NavbarShoppingCart';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  

  return (
    <>
    <NavBar/>
    <Routes>
      <Route path= '/' element={
        <main>
          <section>
            <Productlist />
          </section>
          <div>
            <ShoppingCart/>
          </div>
        </main>
      }/>
      <Route path= '/dashboard' element= {<Dashboard/>}/>
    </Routes>
       
    </>
  )
}

export default App
