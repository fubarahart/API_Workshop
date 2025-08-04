import React from 'react'

const Header = ({user}) => {
  return (
    <nav id="main-nav">
        <a href="http://">Logo</a>

    <div>
        <p>{user?.name}</p>
        <a href="/signin2">Login</a>
  </div>
    </nav>
  )
}

export default Header