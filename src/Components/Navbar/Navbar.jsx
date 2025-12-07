import React from 'react'
import "./Navbar.css"
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
        <div className="navbar-header">
            <div className="links">
                <button className="open"><img src="./images/open.png" alt="" /></button>
                <NavLink to="/" className="link">Home</NavLink>
                <NavLink to="/collections" className="link">Collections</NavLink>
                <NavLink to="/new" className="link">New</NavLink>
            </div>
            <div className="open2"><img src="./images/open2.png" alt="" /></div>
            <div className="buttons">
                <button className="likes"><img src="./images/button1.png" alt="" /></button>
                <div className="button-cart">
                    <button className="cart">Cart</button>
                    <button className="cart2"><img src="./images/cart2.png" alt="" /></button>
                </div>
                <button className="login"><NavLink to="/login"><img src="./images/login.png" alt="" /></NavLink></button>
            </div>
        </div>
    </div>
  )
}

export default Navbar