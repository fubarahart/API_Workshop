import React from 'react'

const Profile = ({user}) => {
  return (
    <div className='profile'>
        <img src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740" alt="profile"  />

        <div className='profile-info'>
        <p>Name : {user.name}</p>
        <p>Age : {user.age} </p>
        <p>Address : {user.address} </p>
        </div>
    </div>
  )
}

export default Profile