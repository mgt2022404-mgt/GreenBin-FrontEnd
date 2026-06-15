
import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

function NavBar() {
  return (
    <nav className="navbar">
      <img src="/logo.png" alt="Logo" className="logo" />
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/submit">Submit Request</Link></li>
        <li><Link to="/view">View Requests</Link></li>
        <li><Link to="/admin">Admin Page</Link></li>
        <li><Link to="/about">About US</Link></li>

      </ul>
    </nav>
  );
}

export default NavBar;
