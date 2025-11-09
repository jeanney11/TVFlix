import React from 'react';
import './Navbar.css';

function Navbar({ user, onLogout, onLoginClick, onChangeCategory }) {
  return (
    <nav className="navbar">
      <div className="navbar__logo">🎬 MovieApp</div>

      <ul className="navbar__links">
        <li><button onClick={() => onChangeCategory('movie')}>Movies</button></li>
        <li><button onClick={() => onChangeCategory('tv')}>Series</button></li>
      </ul>

      <div className="navbar__user">
        {user ? (
          <>
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="user"
              className="navbar__avatar"
            />
            <span className="navbar__username">{user.name || user.email}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <button onClick={onLoginClick} className="login-btn">Login</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;