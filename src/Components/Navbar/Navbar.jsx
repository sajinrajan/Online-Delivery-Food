
import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({ setShowLogin }) => {
    const [menu, setMenu] = useState("home");
    const [isOpen, setIsOpen] = useState(false);
    const { getTotalCartAmount } = useContext(StoreContext);
    const location = useLocation();

    return (
        <div className='navbar'>
            <Link to='/'><img src={assets.erase} alt="Logo" className='logo' /></Link>

            {/* Desktop Menu */}
            <ul className={`navbar-menu ${isOpen ? 'open' : ''}`}>
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
                <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>menu</a>
                <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>mobile-app</a>
                <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>contact us</a>
            </ul>

            {/* Right section */}
            <div className="navbar-right">
                     <img src={assets.search_icon} alt="Search" />

                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="Basket" /></Link>
                    {getTotalCartAmount() > 0 && <div className="dot"></div>}
                </div>
                <button onClick={() => { setShowLogin(true); console.log("Current Path:", location.pathname); }}>Sign In</button>
            </div>

            {/* Mobile menu toggle */}
            <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>☰</div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="navbar-menu-mobile">
                    <ul>
                        <Link to='/' onClick={() => { setMenu("home"); setIsOpen(false); }} className={menu === "home" ? "active" : ""}>home</Link>
                        <a href='#explore-menu' onClick={() => { setMenu("menu"); setIsOpen(false); }} className={menu === "menu" ? "active" : ""}>menu</a>
                        <a href='#app-download' onClick={() => { setMenu("mobile-app"); setIsOpen(false); }} className={menu === "mobile-app" ? "active" : ""}>mobile-app</a>
                        <a href='#footer' onClick={() => { setMenu("contact-us"); setIsOpen(false); }} className={menu === "contact-us" ? "active" : ""}>contact us</a>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default Navbar;
