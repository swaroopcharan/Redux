import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-title">React Redux</div>
      <nav className="navbar-links">
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          Shopping Cart
        </NavLink>
        <NavLink
          to="/todo"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          To-Do List
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
