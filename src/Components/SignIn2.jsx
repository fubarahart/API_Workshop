import axios from 'axios'
import React, {useRef, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


function SignIn({setUser}) {
  const [username, Setusername] = useState('')
  const [password, Setpassword] = useState('')
    const inputref=useRef(null)
    const navigate=useNavigate()
   
  console.log(username)
  const handleSubmit=async(e)=>{
    e.preventDefault()
    const response=await axios.get("http://localhost:3000/users")
    console.log(response)
    const matchedUser= response.data.find(user=>inputref.current.value==user.name && user.password==password)
    console.log(matchedUser)
    if(!matchedUser){
      toast.error("you are not authorized to login")
    } 
    else{
      setUser(matchedUser)
      navigate("/")
    }
  }
  return (
      <> 
          <section className='main-login'>
              <div className='login'>
                  <form action="" className='login-form'>
                      <div className='group-form'>
                        <label htmlFor="username">Username</label>
                        <input
                        ref={inputref}
                        //  onChange={(e)=>Setusername(e.target.value)}
                           type="text" name="username" id="username" />
                      </div>
                      <div className='group-form'>
                          <label htmlFor="password">Password</label>
                          <input onChange={(e) => Setpassword(e.target.value)} value={password} type="password" name="password" id="password" />
                      </div>
                      <button onClick={handleSubmit} type="submit">Sign In</button>
                     
                  </form>
              </div>
        </section>
      </>
  )
}

export default SignIn