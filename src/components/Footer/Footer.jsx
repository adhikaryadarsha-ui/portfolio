import React from 'react'
import './Footer.css';
import logo from '../../assets/footer_logo.svg'

const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer-top">
          <div className="footer-left">
            <img src={logo} alt="footer logo" />
          </div>
          <div className="footer-right">
            <p>
              I am a frontend developer from, USA with 10 years of experience in
              companies like Microsoft, Tesla and Apple.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2023 Alex Bennett. All rights reserved.</p>
          <ul>
            <li>Term of Services</li>
            <li>Privacy Policy</li>
            <li>Connect with me</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footer
