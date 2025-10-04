import React from 'react'
import './About.css'
import user from '../../assets/about_profile.svg';

const About = () => {
  return (
    <div>
      <div className="about">
        <div className="about-content">
          <div className="about-image">
            <img src={user} alt="profile image" />
          </div>
          <div className="about-text">
            <p>
              I am an experienced Frontend Developer with over a decade of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.
            </p>
            <p>
              My passion for frontend development is not only reflected in my
              extensive experience but also in the enthusiasm and dedication I
              bring to each project.
            </p>
            <div className="skill">
              <ul>
                <li>
                  <div className="progress red">
                    <h3 className="progress-title">HTML5</h3>
                    <div className="progress-bar">
                      <div className="progress-value" style={{ width: "80%" }}>
                        80%
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="progress green">
                    <h3 class="progress-title">CSS3</h3>
                    <div class="progress-bar">
                      <div class="progress-value" style={{ width: "90%" }}>
                        90%
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="progress yellow">
                    <h3 class="progress-title">J-Query</h3>
                    <div class="progress-bar">
                      <div class="progress-value" style={{ width: "85%" }}>
                        85%
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <div class="progress blue">
                    <h3 class="progress-title">React</h3>
                    <div class="progress-bar">
                      <div class="progress-value" style={{ width: "95%" }}>
                        95%
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="experiences">
          <div className="exp">
            <h2>10+</h2>
            <p>YEARS OF EXPERIENCE</p>
          </div>
          <div className="exp">
            <h2>90+</h2>
            <p>PROJECTS COMPLETED</p>
          </div>
          <div className="exp">
            <h2>70+</h2>
            <p>HAPPY CLIENTS</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About
