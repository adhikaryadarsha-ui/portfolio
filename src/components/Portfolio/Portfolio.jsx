import React from 'react'
import './Portfolio.css'
import project_1 from '../../assets/project_1.svg';
import project_2 from "../../assets/project_2.svg";
import project_3 from "../../assets/project_3.svg";
import project_4 from '../../assets/project_4.svg';
import project_5 from "../../assets/project_5.svg";
import project_6 from '../../assets/project_6.svg';

const Portfolio = () => {
  return (
    <div>
      <div className="portfolio">
        <div className="portfolio-img">
          <img src={project_1} alt="Project image" />
        </div>
        <div className="portfolio-img">
          <img src={project_2} alt="Project image" />
        </div>
        <div className="portfolio-img">
          <img src={project_3} alt="Project image" />
        </div>
        <div className="portfolio-img">
          <img src={project_4} alt="Project image" />
        </div>
        <div className="portfolio-img">
          <img src={project_5} alt="Project image" />
        </div>
        <div className="portfolio-img">
          <img src={project_6} alt="Project image" />
        </div>
      </div>
      <div className="showbutton">
        <button className="btn">Show More</button>
      </div>
    </div>
  );
}

export default Portfolio

