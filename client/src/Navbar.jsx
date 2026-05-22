import { Link } from "react-router-dom"

export default function Navbar() {

  return (

    <nav className="navbar">

      <h2>Crime Management System</h2>

      <div>

        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/addcrime">Add Crime</Link>

      </div>

    </nav>

  )

}