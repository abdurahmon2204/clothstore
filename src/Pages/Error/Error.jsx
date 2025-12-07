import React from "react";
import { NavLink } from "react-router-dom";
import "./Error.css"; 

function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1 className="notfound-title">404</h1>
        <p className="notfound-subtitle">Oops! Page not found</p>
        <p className="notfound-text">
          The page you are looking for might have been removed or is temporarily unavailable.
        </p>
        <NavLink to="/" className="notfound-button">
          Go Home
        </NavLink>
      </div>
    </div>
  );
}

export default NotFound;
