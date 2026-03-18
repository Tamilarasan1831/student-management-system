import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <h4 className="text-white">Student System</h4>
      <div>
        <Link to="/" className="btn btn-light me-2">Dashboard</Link>
        <Link to="/add" className="btn btn-light me-2">Add Student</Link>
        <Link to="/list" className="btn btn-light">Student List</Link>
      </div>
    </nav>
  )
}

export default Navbar