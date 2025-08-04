import React from 'react'
import Table from 'react-bootstrap/Table';
import { useState, useEffect } from 'react';
import axios from 'axios'
import EditUser from './EditUser';



const Dashboard = () => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        const getUsers = async () => {
            const response = await axios.get("http://localhost:3000/users")
            console.log(response)
            setUsers(response.data)
        }
        getUsers()
        
      
    },[])

    const deleteUser = async (id) => {
        const response = await axios.delete("http://localhost:3000/users/"+id)
        console.log(response)
    }





  return (
    <div>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Password</th>
          <th>Edit or Delete</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user=>
        <tr>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.lastname}</td>
          <td>{user.email}</td>
          <td>{user.password}</td>
          <td>
            <EditUser user={user}/>
            <button onClick={() => deleteUser(user.id)} style={{background: "Red", borderRadius:"8px", color:"white",}}>delete</button>
          </td>
        </tr>
        )}
        
       
      </tbody>
    </Table>
    </div>
  )
}

export default Dashboard