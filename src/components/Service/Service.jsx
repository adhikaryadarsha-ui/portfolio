import React from 'react'
import Data from '../../services_data'
import {useState} from 'react'
import './Service.css'
import Arrow from '../../assets/arrow_icon.svg'

const Service = () => {

  const [serviceData, setServiceData] = useState(Data);
 

  return (
    <div>
      <div className="service">
        {serviceData.map((item) => (
          <div className="service-box" key={item.s_no}>
            <h2>{item.s_no}</h2>
            <h3>{item.s_name}</h3>
            <p>{item.s_desc}</p>
            <p className="read-more">
              Read more <img src={Arrow} alt="arrow icon"/>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Service
