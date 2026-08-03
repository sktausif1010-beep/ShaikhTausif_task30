import { Link } from "react-router-dom";
import "../styles/Navbar.css";

import logo from "../assets/images/logo.jpg";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/dashboard">
          <img src={logo} alt="logo" />
        </Link>
      </div>

      <div className="title">
        <Link to="/">Home</Link>
      </div>

      <div className="nav-btn">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/signup">
          <button>SignUp</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;