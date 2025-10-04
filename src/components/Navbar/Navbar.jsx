import React from 'react'
import './Navbar.css'
import Logo from "../../assets/logo.svg";
import {Link} from "react-scroll"

const Navbar = () => {
  return (
    <div>
      <div className="menu">
        <div className="container">
          <nav className="navbar">
            <div className="logo">
              <img src={Logo} alt="Logo" />
            </div>
            <div className="menu-list">
              <ul>
                <li>
                  <Link to="hero" smooth={true} duration={500} offset={150}>Home</Link>
                </li>
                <li>
                  <Link to="about" smooth={true} duration={500} offset={-150}>About Me</Link>
                </li>
                <li>
                  <Link to="service" smooth={true} duration={500} offset={-150}>Services</Link>
                </li>
                <li>
                  <Link to="portfolio" smooth={true} duration={500} offset={-150}>Portfolio</Link>
                </li>
                <li>
                  <Link to="contact" smooth={true} duration={500} offset={-150}>Contact</Link>
                </li>
              </ul>
            </div>
            <div className="contact-btn">
              <button className="btn contact-btn">Connect With Me</button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar
