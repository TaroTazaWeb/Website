import React from 'react';
import logo from './logo.png';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    
    <nav className="navbar1">
      <ul className="nav-list1">
        <li><Link to="/"><img src={logo} alt="logo" className="logo1" /></Link></li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/product">Product</Link></li>
      </ul>
    </nav>

  )
}
