//Video 071

import Dashboard from './Components/Dashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import CreateUser from './Components/CreateUser';
import Signin from './Components/Signin';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductList from './Components/ProductList';



function App() {

  

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "20px"}}>
              <Dashboard/>
                <div style={{display: "flex", flexDirection: "column", paddingTop: "20px"}}>
                  <CreateUser/>
                </div>
            </div>
          }/>
          <Route path="/signin" element={<Signin/>}/>
        </Routes>
      </BrowserRouter>
      
    </div>

    
    
  )
}

export default App;
