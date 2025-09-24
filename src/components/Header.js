import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <h1 className="brand">HomeStyler</h1>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/designers">Designers</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/feedback">Feedback</NavLink>
        </nav>
      </div>
    </header>
  );
}