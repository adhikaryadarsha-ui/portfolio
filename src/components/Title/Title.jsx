import React from 'react'
import './Title.css'

const Title = ({title}) => {
  return (
    <div>
        <div className="title">
      <h1>{title}</h1>
        </div>
    </div>
  );
}

export default Title
