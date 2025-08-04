import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div style={{display:"flex", 
    justifyContent:"space-around", 
    backgroundColor: "Aqua", 
    alignitems: "center",
    marginBottom: "50px"}}>
        <h2>Shopping Cart</h2>
        <div style={{width: "30%", display: "flex", justifyContent: "space-around", } }>
            <Link to={"/"}>Home</Link>
            <Link to={"/dashboard"}>Dashboard</Link>
        </div>
    </div>
  )
}

export default NavBar