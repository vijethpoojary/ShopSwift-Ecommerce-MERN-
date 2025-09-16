import React from 'react';
import { BsArrowLeft } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import '../ProductStyles/BackButton.css'; 

const BackButton = ({ destination = '/productHome' }) => {
  return (
    <div className="back-button-container">
      <Link to={destination} className="back-button">
        <BsArrowLeft className="back-icon" />
      </Link>
    </div>
  );
};

export default BackButton;
