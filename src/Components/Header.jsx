import React from "react";
import { NavLink } from "react-router-dom";
import NavBarBurger from "./NavBarBurger"

function Header() {
    return (
        <div className="header">
            <h1>John Doe</h1>
            <nav className="nav-desktop">
                <ul>
                    <li><NavLink to ="/acceuil" className="link-pages">home</NavLink></li>
                    <li><NavLink to ="/services" className="link-pages">services</NavLink></li>
                    <li><NavLink to ="/portfolio" className="link-pages">portfolio</NavLink></li>
                    <li><NavLink to ="/contact" className="link-pages">contact</NavLink></li>
                    <li><NavLink to ="/mentionsLegales" className="link-pages">mention légales</NavLink></li>
                </ul>
            </nav>

            <nav className="nav-mobile">
                <NavBarBurger />
            </nav>
        </div>
    );
}

export default Header;
