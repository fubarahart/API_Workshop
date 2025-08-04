import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Loader from './Loader'

const ProtectedRoute = ({user,children}) => {
    const [loading,setLoading]=useState(true)
    useEffect(()=>{
        setTimeout(()=>{
            setLoading(false)
        },3000)
    },[])
    if(loading){
        return <Loader/>
    }
    if(!user){
       return <Navigate to='/signin2' />
    }
  else{
    return children
  }
}

export default ProtectedRoute