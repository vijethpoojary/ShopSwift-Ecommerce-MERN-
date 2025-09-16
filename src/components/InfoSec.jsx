import React from "react";
import { FaHeadset, FaLock, FaMoneyBillWave, FaShippingFast, FaTag } from "react-icons/fa";
import "../styles/infoSec.css"; 

const InfoSec = () => {
  const infoItems = [
    {
      icon: <FaShippingFast className="icon" />,
      title: "Free Shipping",
      description: "Get your orders delivered with no extra cost",
    },
    {
      icon: <FaHeadset className="icon" />,
      title: "Support 24/7",
      description: "We are here to assist you anytime",
    },
    {
      icon: <FaMoneyBillWave className="icon" />,
      title: "100% Money Back",
      description: "Full refund if you are not satisfied",
    },
    {
      icon: <FaLock className="icon" />,
      title: "Payment Secure",
      description: "Your Payment information is safe with us",
    },
    {
      icon: <FaTag className="icon" />,
      title: "Discount",
      description: "Enjoy the best prices on our products",
    },
  ];

  return (
    <div className="info-section">
      <div className="info-container">
        {infoItems.map((item, index) => (
          <div key={index} className="info-card">
            {item.icon}
            <h3 className="info-title">{item.title}</h3>
            <p className="info-description">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoSec;
