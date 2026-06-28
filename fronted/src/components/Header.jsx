import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import './Header.css';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { apiUrl } from '../config/api';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, token, logout } = useAuth();
  const { count } = useCart();
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    if (token) {
      (async () => {
        try {
          const res = await fetch(apiUrl('/api/orders/my'), {
            headers: { authToken: token }
          });
          const data = await res.json();
          if (res.ok) {
            setOrderCount(data.length);
          }
        } catch (err) {
          console.error('Failed to fetch order count:', err);
        }
      })();
    }
  }, [token]);

  return (
    <header>
      <Link to="/" className="logo">
        <img src="/Images/Logo.2.png" alt="Logo" />
      </Link>

      <ul className={isMenuOpen ? 'navmenu open' : 'navmenu'}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/about">About</Link></li>
        {user?.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
        {!token ? (
          <li><Link to="/login">Login</Link></li>
        ) : (
          <li><button onClick={logout} className="btn-link">Logout</button></li>
        )}
      </ul>

      <div className="nav-icon">
        <Link to="/cart">Cart ({count}) <i className="bx bx-cart"></i></Link>
        <Link to={!token? '/login' : '/my-orders'}>
          {token && orderCount > 0 ? `Orders (${orderCount})` : 'Account'} <i className="bx bx-user"></i>
        </Link>
        
        <div 
          className="bx bx-menu" 
          id="menu-icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        ></div>
      </div>
    </header>
  );
}

export default Header;