import React from "react";

const Address = ({ address, setAddress }) => {
  return (
    <div className="address-container">
      <h2>Delivery Address</h2>
      <form className="address-form">
        <div className="form-group">
          <label>Full Name*</label>
          <input type="text" placeholder="Full Name" required />
        </div>

        <div className="form-group phone-group">
          <label>Phone Number*</label>
          <div className="phone-input">
            <select required>
              <option value="+91">+91</option>
            </select>
            <input type="text" placeholder="Phone Number" required />
          </div>
        </div>

        <div className="form-group">
          <label>Email (Optional)</label>
          <input type="email" placeholder="Email" />
        </div>

        <div className="form-group">
          <label>Pincode*</label>
          <input type="text" placeholder="Pincode" required />
        </div>

        <div className="form-group state-city-group">
          <div>
            <label>State*</label>
            <select required>
              <option>Karnataka</option>
            </select>
          </div>
          <div>
            <label>City*</label>
            <input type="text" placeholder="City" required />
          </div>
        </div>

        <div className="form-group">
          <label>House Number, Apartment*</label>
          <input type="text" placeholder="House Number, Apartment" required />
        </div>

        <div className="form-group">
          <label>Area, Colony, Street, Sector*</label>
          <input type="text" placeholder="Area, Colony, Street, Sector" required />
        </div>

        <div className="form-group">
          <a href="#" className="add-landmark">+ Add Landmark (Optional)</a>
        </div>

       
      </form>
    </div>
  );
};

export default Address;
