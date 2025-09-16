import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiLogOut } from 'react-icons/fi'

export default function Navbar() {
  const navigate = useNavigate()
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand ms-2">CRUD Produtos</Link>
        <div className="d-flex align-items-center">
          <button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>
            <FiLogOut />&nbsp;Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
