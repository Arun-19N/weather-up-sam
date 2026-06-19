import React from 'react';
import { Link } from 'react-router-dom'; // Remove HashRouter, Routes, Route from here

const Nav = () => {
  return (
    <nav>
      <div>My App</div>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;