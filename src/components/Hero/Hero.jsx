import React from 'react'
import './Hero.css'
import user from "../../assets/about_profile.svg";

const Hero = () => {
  return (
    <div>
      <div className="hero">
        <div className="profile-content">
          <div className="profile-image">
            <img src={user} alt="User profile Image" />
          </div>
          <div className="profile-content-text">
            <h1>
              <span className="color">I'm Adarsha Adhikary,</span> frontend developer based in
              INDIA.
            </h1>
            <p>
              I am a frontend developer from California, USA with 10 years of
              experience in multiple companies like Microsoft, Tesla and Apple.
            </p>
            <div className="hero-buttons">
              <button className="btn">Connect with me</button>
              <button className="resume">My resume</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero
