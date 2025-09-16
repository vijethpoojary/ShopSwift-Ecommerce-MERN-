import React from "react";
import "../styles/AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <h2 className="about-title">About Shopswift</h2>
      <p className="about-subtitle">One of India’s leading online marketplaces</p>

      <div className="about-content">
        <h3>Our Mission</h3>
        <p>
          At Shopswift, we aim to provide customers with the best shopping experience by offering a wide variety of products at unbeatable prices.
        </p>

        <h3>Why Choose Us?</h3>
        <ul>
          <li>Millions of products across categories</li>
          <li>Fast and reliable delivery</li>
          <li>Secure payments and easy returns</li>
          <li>24/7 customer support</li>
        </ul>

        <h3>Our Journey</h3>
        <p>
          Since our inception, Shopswift has grown into one of India’s largest e-commerce platforms, connecting buyers and sellers across the country.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
