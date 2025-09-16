import React from "react";

const Payment = ({ product, address }) => (
  <div className="checkout-step">
    <h2>Payment</h2>
    <p><strong>Product:</strong> {product.title}</p> {/* Assuming `product.title` is the correct field */}
    
    <p><strong>Address:</strong></p>
    <ul>
      <li><strong>Full Name:</strong> {address.fullName}</li>
      <li><strong>Phone:</strong> {address.phone}</li>
      <li><strong>Email:</strong> {address.email}</li>
      <li><strong>Pincode:</strong> {address.pincode}</li>
      <li><strong>State:</strong> {address.state}</li>
      <li><strong>City:</strong> {address.city}</li>
      <li><strong>House:</strong> {address.house}</li>
      <li><strong>Area:</strong> {address.area}</li>
      <li><strong>Landmark:</strong> {address.landmark}</li>
    </ul>
    
    <h3>Total Payable: ₹{product.price}</h3>
  </div>
);

export default Payment;
