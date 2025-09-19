// src/components/Navbar.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: '10px', background: '#f0f0f0' }}>
      {user ? (
        <>
          <Link to="/dashboard" style={{ marginRight: '10px' }}>Dashboard</Link>
          {user.role === 'Admin' && <Link to="/admin" style={{ marginRight: '10px' }}>Admin</Link>}
          {user.role === 'Manager' && <Link to="/manager" style={{ marginRight: '10px' }}>Manager</Link>}
          {user.role === 'Recruiter' && <Link to="/recruiter" style={{ marginRight: '10px' }}>Recruiter</Link>}
          <button onClick={logout} style={{ marginLeft: '20px' }}>Logout</button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
};

export default Navbar;
