import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/Navbar.css';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

const location = useLocation();

useEffect(() => {
  const status = localStorage.getItem('isLoggedIn');
  setIsLoggedIn(status === 'true');
}, [location]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/signup');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark coffee-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand coffee-brand" to="/">
          <img src="/src/assets/logo.jpg" alt="Noir Coffee Logo" height="45" className="me-2" />
          NOIR COFFEE
        </Link>

        {/* button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>

            {isLoggedIn ? (
              <li className="nav-item">
                <button className="nav-link logout-btn" onClick={handleLogout}>
                  Log Out
                </button>
              </li>
            ) : (
              <li className="nav-item">
                <Link className="nav-link signup-btn" to="/signup">Sign Up</Link>
              </li>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;