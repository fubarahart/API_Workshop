import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Signin = () => {

    const [user, setuser] = useState({
        email: "",
        password: ""
    })

    const navigate = useNavigate()

    const [error, setError] = useState("")

    const login = async(e) => {
        e.preventDefault() // Prevent page reload on form submission
        const response = await axios.get("http://localhost:3000/users")
        const existingUser = response.data.find(el=> el.email===user.email && el.password===user.password && el.role==="admin")
        console.log(existingUser)
        if(existingUser){
            navigate("/") 
        }
        else{
            setError("you are not an admin")
        }

    }

  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center", marginTop:"50px"}}>
        <form action="" 
        style={{border:"1px solid black",
         borderRadius:"8px", 
         width:"30%",
         background:"linear-gradient(30deg,red,blue)",
         height:"400px",
         display:"flex",
         flexDirection:'column',
         justifyContent:"center",
         alignItems:"start",
         padding:"20px"}}>
            <h1>Sign In</h1>
            <span> Email</span>
            <input onChange={(e) => setuser({...user, email: e.target.value})} type="email" placeholder='Email' />
            <span>Password</span>
            <input onChange={(e) => setuser({...user, password: e.target.value})} type="password" placeholder='*******'/>
            <button onClick={login}  style={{background:"black",borderRadius:"8px",padding:"10px",color:"white",marginTop:"10px"}}>Login</button>
            <span style={{color:"red"}}>{error}</span>
        </form>

    </div>
  )
}

export default Signin