import React from "react";
import "../styles/ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Us</h2>
      <p className="contact-subtitle">We’re here to help. Get in touch with us!</p>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Customer Support</h3>
          <p>Email: poojaryvijeth239@gmail.com</p>
          <p>Phone: 7795113205</p>
          <p>Available: 9 AM - 9 PM (Mon-Sat)</p>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
